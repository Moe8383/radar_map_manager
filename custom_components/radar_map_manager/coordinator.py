import logging
import re
import time
import traceback
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.helpers.storage import Store
from homeassistant.util import slugify
from .const import DOMAIN
_LOGGER = logging.getLogger(__name__)
STORAGE_VERSION = 1
STORAGE_KEY = DOMAIN
DATA_VERSION = 1
class RadarCoordinator:
    def __init__(self, hass):
        self.hass = hass
        self._store = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.data = self._get_empty_data()
        self._listeners = []
        self._radar_availability = {}
        self._radar_reconnecting_until = {}
        self._radar_last_seen = {}
        self._mqtt_ready_time = None
        self._entity_probe_cache = {}
        self.last_update_success = True 
        self.name = "RadarMapManager Coordinator"
    def mark_mqtt_ready(self) -> None:
        """Record when MQTT topic subscriptions finished during startup."""
        self._mqtt_ready_time = time.time()
    def _get_radar_conf(self, radar_name: str) -> dict:
        radars = (self.data or {}).get("radars", {})
        if radar_name in radars:
            return radars[radar_name]
        r_lower = str(radar_name).lower()
        for k, v in radars.items():
            if str(k).lower() == r_lower:
                return v
        return {}
    def _resolve_radar_ha_entities(self, radar_name: str) -> list[str]:
        """Resolve non-helper HA entity IDs linked to a radar (cached for 10s)."""
        if not self.hass or not radar_name:
            return []
        key = str(radar_name).strip().lower()
        now = time.time()
        cached = self._entity_probe_cache.get(key)
        if cached and (now - cached[0]) < 10.0:
            return cached[1]
        r_slug = slugify(str(radar_name))
        r_conf = self._get_radar_conf(radar_name)
        raw_mac = str(r_conf.get("mac") or (r_conf.get("capabilities") or {}).get("mac") or "")
        conf_mac = raw_mac.replace(":", "").replace("-", "").strip().upper()
        raw_ip = str(r_conf.get("radar_ip", "")).strip()
        conf_ip = ""
        if raw_ip and "://" not in raw_ip:
            conf_ip = raw_ip.split(":", 1)[0].strip()
        allowed_domains = ("sensor", "binary_sensor", "button", "update", "number", "select", "switch")
        resolved: list[str] = []
        seen: set[str] = set()
        def _add_eid(eid: str) -> None:
            if eid and eid not in seen:
                seen.add(eid)
                resolved.append(eid)
        try:
            dev_reg = dr.async_get(self.hass)
            ent_reg = er.async_get(self.hass)
            if dev_reg and ent_reg:
                for dev in dev_reg.devices.values():
                    dev_name = (dev.name or "").strip()
                    dev_user_name = (dev.name_by_user or "").strip()
                    match_name = (
                        (dev_name and (dev_name.lower() == key or slugify(dev_name) == r_slug))
                        or (dev_user_name and (dev_user_name.lower() == key or slugify(dev_user_name) == r_slug))
                    )
                    match_mac = False
                    if conf_mac:
                        for _, ident in (dev.identifiers or ()):
                            if conf_mac in str(ident).replace(":", "").replace("-", "").upper():
                                match_mac = True
                                break
                        if not match_mac:
                            for _, conn_val in (dev.connections or ()):
                                if conf_mac in str(conn_val).replace(":", "").replace("-", "").upper():
                                    match_mac = True
                                    break
                    match_ip = False
                    if conf_ip and dev.configuration_url:
                        m = re.search(r"https?://([^/:]+)", str(dev.configuration_url))
                        if m and m.group(1).strip() == conf_ip:
                            match_ip = True
                    if match_name or match_mac or match_ip:
                        for entry in er.async_entries_for_device(ent_reg, dev.id):
                            if entry.disabled_by:
                                continue
                            if entry.platform == DOMAIN:
                                continue
                            if entry.domain in allowed_domains:
                                _add_eid(entry.entity_id)
        except Exception as e:
            _LOGGER.debug(f"RMM: Failed to resolve registry entities for '{radar_name}': {e}")
        candidate_eids = (
            f"sensor.{r_slug}_firmware_version",
            f"sensor.{r_slug}_version",
            f"update.{r_slug}_firmware_update",
            f"update.{r_slug}_firmware",
            f"button.{r_slug}_restart_radar",
            f"sensor.{r_slug}_target_count",
            f"sensor.{r_slug}_presence_target_count",
            f"sensor.{r_slug}_total_targets",
            f"sensor.{r_slug}_target_1_x",
            f"sensor.{r_slug}_target_1_y",
            f"sensor.{r_slug}_distance",
            f"binary_sensor.{r_slug}_presence",
        )
        for eid in candidate_eids:
            if self.hass.states.get(eid) is not None:
                _add_eid(eid)
        self._entity_probe_cache[key] = (now, resolved)
        return resolved
    def set_radar_availability(self, radar_name: str, is_online: bool) -> None:
        """Record MQTT availability status for a radar and guard reboot transition."""
        if not radar_name:
            return
        key = str(radar_name).lower()
        prev = self._radar_availability.get(key)
        if is_online:
            self._radar_availability[key] = "online"
            self._radar_last_seen[key] = time.time()
            if prev == "offline":
                self._radar_reconnecting_until[key] = time.time() + 2.5
        else:
            self._radar_availability[key] = "offline"
            self._radar_reconnecting_until.pop(key, None)
    def mark_radar_data_received(self, radar_name: str) -> None:
        """Clear post-reboot reconnect grace window once live radar frames arrive."""
        if not radar_name:
            return
        key = str(radar_name).lower()
        self._radar_last_seen[key] = time.time()
        self._radar_reconnecting_until.pop(key, None)
        if self._radar_availability.get(key) == "offline":
            self._radar_availability[key] = "online"
    def is_radar_available(self, radar_name: str) -> bool:
        """Return whether a radar is online using MQTT LWT, HA entities, and live traffic."""
        if not radar_name:
            return False
        key = str(radar_name).lower()
        now = time.time()
        if self._radar_availability.get(key) == "offline":
            return False
        grace_until = self._radar_reconnecting_until.get(key)
        if grace_until is not None:
            if now < grace_until:
                return False
            self._radar_reconnecting_until.pop(key, None)
        entity_ids = self._resolve_radar_ha_entities(radar_name)
        if entity_ids and self.hass:
            states = [st for eid in entity_ids if (st := self.hass.states.get(eid)) is not None]
            if states:
                if all(st.state == "unavailable" for st in states):
                    return (now - self._radar_last_seen.get(key, 0.0)) < 10.0
                return True
        if self._radar_availability.get(key) != "online":
            r_conf = self._get_radar_conf(radar_name)
            is_exclusive = bool(
                r_conf.get("capabilities")
                or r_conf.get("device_pin")
                or r_conf.get("auth_passed")
                or r_conf.get("mac")
                or r_conf.get("radar_ip")
            )
            if (
                is_exclusive
                and self._mqtt_ready_time is not None
                and (now - self._mqtt_ready_time) > 5.0
                and (now - self._radar_last_seen.get(key, 0.0)) > 45.0
            ):
                return False
        return True
    def get_radars_availability_map(self) -> dict[str, bool]:
        """Return authoritative online status mapping for all configured radars."""
        radars = (self.data or {}).get("radars", {})
        return {r_name: self.is_radar_available(r_name) for r_name in radars.keys()}
    def is_map_available(self, map_group: str) -> bool:
        """Return False when all active (non-paused) radars in a map group are offline."""
        radars = (self.data or {}).get("radars", {})
        target_group = str(map_group or "default").lower()
        active_radars = [
            r_name for r_name, r_conf in radars.items()
            if str(r_conf.get("map_group", "default")).lower() == target_group
            and not r_conf.get("paused", False)
        ]
        if not active_radars:
            return True
        return any(self.is_radar_available(r_name) for r_name in active_radars)
    def _get_empty_data(self):
        return {
            "version": DATA_VERSION,
            "maps": {
                "default": {
                    "zones": {"include_zones": [], "exclude_zones": [], "entrance_zones": [], "stationary_zones": []},
                    "config": {
                        "update_interval": 0.1, 
                        "merge_distance": 0.8,
                        "target_height": 1.5,
                        "fused_color": "#FFD700",
                        "ema_smoothing_level": 7,
                        "verify_delay": 2.5,
                        "hibernation_ttl": 12.0,
                        "enable_verify_rule": True,
                        "enable_tracking": True,
                        "show_labels": False,
                        "show_trails": True,
                        "max_jump_base": 1.0,
                        "max_jump_speed": 2.5,
                        "stationary_max_hold": 300.0
                    }
                }
            },
            "radars": {}
        }
    def async_add_listener(self, callback, context=None):
        self._listeners.append(callback)
        def unsubscribe():
            if callback in self._listeners:
                self._listeners.remove(callback)
        return unsubscribe
    def _notify_listeners(self):
        for callback in self._listeners:
            try:
                callback()
            except Exception as e:
                _LOGGER.error(f"RMM: Error in update listener: {e}\n{traceback.format_exc()}")
    async def async_load(self):
        try:
            raw_data = await self._store.async_load()
        except Exception as e:
            _LOGGER.error(f"RMM: Storage load error: {e}. Resetting.")
            raw_data = None
        if raw_data is None or not isinstance(raw_data, dict):
            _LOGGER.info("RMM: Initializing fresh data.")
            self.data = self._get_empty_data()
            await self.async_save()
            return
        self.data = raw_data
        if "maps" not in self.data: self.data["maps"] = {}
        if "default" not in self.data["maps"]:
            self.data["maps"]["default"] = {"zones": {"include_zones": [], "exclude_zones": []}, "config": {}}
        if "radars" not in self.data: self.data["radars"] = {}
        if "global_config" in self.data:
            old_global = self.data.pop("global_config")
            for m_id, m_data in self.data["maps"].items():
                if "config" not in m_data: m_data["config"] = old_global.copy()
        default_cfg = self._get_empty_data()["maps"]["default"]["config"]
        for m_id, m_data in self.data["maps"].items():
            if "config" not in m_data: m_data["config"] = default_cfg.copy()
            if "fused_color" not in m_data["config"]: m_data["config"]["fused_color"] = "#FFD700"
        _LOGGER.info(f"RMM: Data loaded (V{self.data.get('version', 1)}).")
    async def async_save(self):
        await self._store.async_save(self.data)
        self._notify_listeners()
    async def async_add_radar(self, name, map_group="default"):
        if name in self.data["radars"]: return
        self._entity_probe_cache.pop(str(name).strip().lower(), None)
        self.data["radars"][name] = {
            "map_group": map_group,
            "paused": False,
            "auth_passed": False,
            "layout": {"origin_x": 50, "origin_y": 50, "scale_x": 5, "scale_y": 5, "rotation": 0},
            "monitor_zones": []
        }
        if map_group not in self.data["maps"]:
            self.data["maps"][map_group] = {"zones": {"include_zones": [], "exclude_zones": []}, "config": self._get_empty_data()["maps"]["default"]["config"].copy()}
        await self.async_save()
    async def async_set_radar_pause(self, radar_name, paused):
        if radar_name in self.data["radars"]:
            self.data["radars"][radar_name]["paused"] = bool(paused)
            await self.async_save()
    async def async_remove_radar(self, name):
        if name in self.data["radars"]:
            self._entity_probe_cache.pop(str(name).strip().lower(), None)
            del self.data["radars"][name]
            await self.async_save()
    async def async_update_zone(self, radar_name, zone_type, points, map_group="default"):
        if radar_name and radar_name in self.data["radars"]:
            if zone_type in ["monitor_zones", "hw_detect_zones", "hw_block_zones", "hw_stay_zones"]:
                self.data["radars"][radar_name][zone_type] = points
                await self.async_save()
                return
        target_map = map_group or "default"
        if target_map not in self.data["maps"]:
            self.data["maps"][target_map] = {"zones": {"include_zones": [], "exclude_zones": []}}
        if zone_type in ["include_zones", "exclude_zones", "entrance_zones", "stationary_zones"]:
            self.data["maps"][target_map]["zones"][zone_type] = points
            await self.async_save()
    async def async_update_layout(self, radar_name, layout, map_group=None, zones=None, layout_3d=None):
        if radar_name in self.data["radars"]:
            radar_entry = self.data["radars"][radar_name]
            current = radar_entry.get("layout", {})
            if isinstance(layout_3d, dict):
                shared_keys = ("ceiling_mount", "mirror_x", "mount_height", "radar_type", "z_min", "z_max")
                if isinstance(layout, dict):
                    for k in shared_keys:
                        if k in layout:
                            current[k] = layout[k]
                radar_entry["layout"] = current
                cur_3d = radar_entry.get("layout_3d")
                if not isinstance(cur_3d, dict):
                    cur_3d = {
                        "origin_x": float(current.get("origin_x", 50.0)),
                        "origin_y": float(current.get("origin_y", 50.0)),
                        "rotation": float(current.get("rotation", 0.0)),
                        "gain_x": 1.0,
                        "gain_y": 1.0,
                    }
                for k in ("origin_x", "origin_y", "rotation", "gain_x", "gain_y"):
                    if k in layout_3d:
                        cur_3d[k] = layout_3d[k]
                radar_entry["layout_3d"] = cur_3d
            else:
                current.update(layout)
                radar_entry["layout"] = current
            if map_group:
                radar_entry["map_group"] = map_group
                if map_group not in self.data["maps"]:
                    self.data["maps"][map_group] = {"zones": {"include_zones": [], "exclude_zones": []}}
            if zones and isinstance(zones, dict):
                for z_type, z_pts in zones.items():
                    if z_type in ["hw_detect_zones", "hw_block_zones", "hw_stay_zones", "monitor_zones"]:
                        radar_entry[z_type] = z_pts
            await self.async_save()
    async def async_update_map_config(self, map_group, config_data):
        if map_group not in self.data["maps"]:
            self.data["maps"][map_group] = {"zones": {}, "config": {}}
        if "config" not in self.data["maps"][map_group]:
            self.data["maps"][map_group]["config"] = {}
        safe_data = {k: v for k, v in config_data.items() if k != "map_group"}
        self.data["maps"][map_group]["config"].update(safe_data)
        await self.async_save()