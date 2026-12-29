import { RadarMath } from './radar-math.js?v=1.4.0';
import { RadarUI } from './radar-ui.js?v=1.4.0';
import { RadarRenderer } from './radar-renderer.js?v=1.4.0'; 
import { RadarEditor } from './radar-editor.js?v=1.4.0';
const CARD_I18N = {
    "proxy_ok": { "zh": "[RMM VIP] 雷达 {0} 代理认证成功！专属高频点云已通过 HA 隧道激活。", "en": "[RMM VIP] Radar {0} proxy auth successful! Exclusive high-frequency point cloud activated via HA tunnel." },
    "proxy_fail": { "zh": "[RMM VIP] 代理中继连接失败 ({0})，已静默降级为 MQTT 模式。", "en": "[RMM VIP] Proxy relay connection failed ({0}), silently downgraded to MQTT mode." }
};
class RadarMapCardNative extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.math = new RadarMath();
        this.ui = new RadarUI(this.shadowRoot);
        this.renderer = new RadarRenderer(this.math, this.shadowRoot);
        this.editor = new RadarEditor(this, this.shadowRoot, this.math, this.ui, this.renderer);
        this.state = {
            editMode: 'zone',
            editing: false,
            radar: null,
            type: 'include_zones',
            fov_edit_mode: false,
            points: [],
            data: {},
            ts: 0,
            selectedIndex: null,
            selectedPointIndex: null,
            hasUnsavedChanges: false,
            historyStack: [],
            dragState: { isDragging: false },
            layoutChanges: {},
            calibration: { active: false, raw: null, map: null },
            isConnected: true,
            hass: null,
            aspectRatio: 1.0,
            mapGroup: "default",
            isAddingNew: false,
            mousePos: null,
            followZonesEnabled: false,
            followZoneTypes: { hw_detect_zones: true, hw_block_zones: false, hw_stay_zones: false },
            hasHwZoneChanges: false,
            origFollowZonesSnapshot: null,
            radarOnlineMap: {}
        };
        this.ignoreUpdatesUntil = 0;
        this.isCreated = false;
        this.retryTimer = null;
        this.isRendering = false;
        this.resizeObserver = new ResizeObserver(entries => {
            for (let entry of entries) {
                const { width, height } = entry.contentRect;
                if (width > 0 && height > 0) {
                    this.state.aspectRatio = width / height;
                    if (!this.isRendering && this.state.hass) {
                        requestAnimationFrame(() => this.renderer.draw(this.state, this.config, this.state.hass));
                    }
                }
            }
        });
    }
    t(key, arg0 = "") {
        const stored = localStorage.getItem('rmm_panel_lang');
        let isZh;
        if (stored === 'zh' || stored === 'en') {
            isZh = (stored === 'zh');
        } else {
            const lang = (this.state.hass && this.state.hass.language) || 'en';
            isZh = lang.startsWith('zh');
        }
        if (CARD_I18N[key]) {
            let txt = isZh ? CARD_I18N[key].zh : CARD_I18N[key].en;
            return txt.replace("{0}", arg0);
        }
        return key;
    }
    set layout(val) {
        this._ha_layout = val;
    }
    get layout() {
        return this._ha_layout;
    }
    getGridOptions() {
        return { columns: 12, rows: "auto" };
    }
    disconnectedCallback() {
        this.resizeObserver.disconnect();
        if (this.retryTimer) clearInterval(this.retryTimer);
        if (this.wsConnections) {
            Object.values(this.wsConnections).forEach(ws => { if (ws.unsubscribe) ws.unsubscribe(); });
        }
        if (this._authUnsubscribe) {
            this._authUnsubscribe();
            this._authUnsubscribe = null;
        }
        if (this._streamUnsubscribe) {
            this._streamUnsubscribe();
            this._streamUnsubscribe = null;
        }
    }
    static getStubConfig() {
        return { type: "custom:radar-map-card", map_group: "default" };
    }
    getCardSize() {
        return 5;
    }
    setConfig(config) {
        this.config = config;
        this.state.mapGroup = config.map_group || "default";
        if (this.isCreated) return;
        this.ui.render(this.state, this.config);
        this.isCreated = true;
        const root = this.shadowRoot.getElementById('root');
        if (root) this.resizeObserver.observe(root);
        this.initLogic();
        this.startHeartbeat();
    }
    set hass(h) {
        if (this.state.rawHass && this.state.rawHass.connection && h && h.connection && this.state.rawHass.connection !== h.connection) {
            console.log("[RMM] HA Connection changed (Wake up from sleep). Resubscribing...");
            if (this._authUnsubscribe) { this._authUnsubscribe(); this._authUnsubscribe = null; }
            if (this._streamUnsubscribe) { this._streamUnsubscribe(); this._streamUnsubscribe = null; }
            this._streamSubscribing = false;
            this._authListenerAdded = false;
            if (this.wsConnections) {
                Object.values(this.wsConnections).forEach(ws => {
                    if (ws.unsubscribe) { try { ws.unsubscribe(); } catch(e) {} }
                    ws.unsubscribe = null;
                    ws.isConnecting = false;
                });
            }
        }
        this._hass = h;
        this.state.rawHass = h;
        this.state.hass = this.getMockHass(h); 
        if (!this._authListenerAdded && h && h.connection) {
            this._authListenerAdded = true;
            h.connection.subscribeEvents((event) => {
                if (event && event.data && event.data.message) {
                    if (window._rmm_is_alerting) return;
                    window._rmm_is_alerting = true;
                    setTimeout(() => {
                        alert(event.data.message);
                        setTimeout(() => { 
                            window._rmm_is_alerting = false; 
                        }, 500);
                    }, 100);
                }
            }, "rmm_auth_result").then(unsub => {
                this._authUnsubscribe = unsub;
            }).catch(() => {
                this._authListenerAdded = false;
            }); 
        }
        if (!this._streamUnsubscribe && !this._streamSubscribing && h && h.connection) {
            this._streamSubscribing = true;
            h.connection.subscribeMessage(
                (message) => { this.handleNewData(message.data); },
                { type: 'rmm/stream' }
            ).then(unsub => {
                this._streamUnsubscribe = unsub;
                this._streamSubscribing = false;
            }).catch(() => {
                this._streamSubscribing = false;
            });
        }
        if (this.isCreated) {
            if (this.state.editMode === 'layout' && !this.state.dragState.isDragging) {
                this.ui.updateLayoutInputs(this.state, h);
            }
            if (this.state.editMode === 'settings') {
                this.ui.updateSettingsInputs(this.state);
            }
            if (!this.isRendering) {
                this.isRendering = true;
                requestAnimationFrame(() => {
                    this.renderer.draw(this.state, this.config, this.state.hass);
                    this.isRendering = false;
                });
            }
            if (!this.isRendering && !this.state.dragState.isDragging) {
                this.ui.updateStatus(this.state, this.config);
            }
        }
    }
    showAutoBlockProgress(totalSec) {
        let hud = this.shadowRoot.getElementById('autoblock-hud');
        if (!hud) {
            hud = document.createElement('div');
            hud.id = 'autoblock-hud';
            hud.style.cssText = `
                position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
                background: rgba(20, 20, 20, 0.94); border: 1px solid #1976D2; border-radius: 6px;
                padding: 6px 14px; color: #fff; z-index: 100; box-shadow: 0 4px 14px rgba(0,0,0,0.7);
                display: flex; flex-direction: column; align-items: center; gap: 5px; font-size: 11px;
                font-family: sans-serif; pointer-events: none; transition: opacity 0.4s ease;
            `;
            hud.innerHTML = `
                <div id="autoblock-hud-text" style="font-weight: bold; color: #64B5F6; white-space: nowrap;"></div>
                <div style="width: 160px; height: 5px; background: #333; border-radius: 3px; overflow: hidden;">
                    <div id="autoblock-hud-bar" style="width: 0%; height: 100%; background: #1976D2; transition: width 0.3s linear;"></div>
                </div>
            `;
            const rootEl = this.shadowRoot.getElementById('root');
            if (rootEl) rootEl.appendChild(hud);
        }
        hud.style.opacity = '1';
        hud.style.display = 'flex';
        const txtEl = hud.querySelector('#autoblock-hud-text');
        const barEl = hud.querySelector('#autoblock-hud-bar');
        const stored = localStorage.getItem('rmm_panel_lang');
        const isZh = (stored === 'zh' || (!stored && this.state.hass?.language?.startsWith('zh')));
        let remaining = totalSec;
        const updateHUD = () => {
            if (txtEl) {
                txtEl.innerText = isZh 
                    ? `⏳ 正在识别环境噪点... ${remaining}s (请保持静止)`
                    : `⏳ Scanning noise... ${remaining}s (Stay clear)`;
            }
            if (barEl) {
                const percent = Math.min(100, Math.round(((totalSec - remaining) / totalSec) * 100));
                barEl.style.width = `${percent}%`;
                barEl.style.background = '#1976D2';
            }
        };
        updateHUD();
        if (this._autoBlockTimer) clearInterval(this._autoBlockTimer);
        this._autoBlockTimer = setInterval(() => {
            remaining--;
            if (remaining > 0) {
                updateHUD();
            } else {
                clearInterval(this._autoBlockTimer);
                this._autoBlockTimer = null;
                if (txtEl) {
                    txtEl.innerText = isZh ? "✅ 自动识别完成！正在同步生成排除区..." : "✅ Auto Learn completed! Syncing...";
                    txtEl.style.color = "#4CAF50";
                }
                if (barEl) {
                    barEl.style.width = '100%';
                    barEl.style.background = '#4CAF50';
                }
                setTimeout(() => {
                    if (hud) hud.style.opacity = '0';
                    setTimeout(() => { if (hud) hud.style.display = 'none'; }, 400);
                }, 2500);
            }
        }, 1000);
    }
    fetchData(force = false) {
        if (force) {
            this.state.hasUnsavedChanges = false;
            this.ignoreUpdatesUntil = 0;
        }
    }
    saveFollowZonesPrefs(radarName, enabled, types) {
        if (!radarName || radarName === 'rd_default') return;
        if (!this.radarFollowZonesPrefs) this.radarFollowZonesPrefs = {};
        this.radarFollowZonesPrefs[radarName] = {
            enabled: !!enabled,
            types: types ? { ...types } : { hw_detect_zones: true, hw_block_zones: false, hw_stay_zones: false }
        };
        try {
            localStorage.setItem('rmm_follow_zones_prefs', JSON.stringify(this.radarFollowZonesPrefs));
        } catch(e) {}
    }
    getFollowZonesPrefs(radarName) {
        if (!this.radarFollowZonesPrefs) {
            try {
                const raw = localStorage.getItem('rmm_follow_zones_prefs');
                this.radarFollowZonesPrefs = raw ? JSON.parse(raw) : {};
            } catch(e) {
                this.radarFollowZonesPrefs = {};
            }
        }
        return this.radarFollowZonesPrefs[radarName] || null;
    }
    applyFollowZonesPrefsForRadar(radarName) {
        if (!radarName || radarName === 'rd_default') {
            this.state.followZonesEnabled = false;
            return;
        }
        const savedPrefs = this.getFollowZonesPrefs(radarName);
        if (savedPrefs) {
            this.state.followZonesEnabled = !!savedPrefs.enabled;
            this.state.followZoneTypes = savedPrefs.types ? { ...savedPrefs.types } : { hw_detect_zones: true, hw_block_zones: false, hw_stay_zones: false };
        } else {
            const rData = this.state.data && this.state.data[radarName];
            const caps = (rData && rData.capabilities) || {};
            let isExclusive = !!(rData && (rData.capabilities || rData.device_pin || rData.radar_ip || rData.auth_passed));
            if (!isExclusive && this._hass && this._hass.states) {
                const safeName = radarName.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
                if (this._hass.states[`update.${safeName}_firmware`] || Object.keys(this._hass.states).some(k => k.startsWith(`update.${safeName}`) && k.includes('firmware'))) {
                    isExclusive = true;
                }
            }
            const hasHwZones = !!(caps.max_hw_zones > 0 || caps.hw_blind_zone);
            if (isExclusive && hasHwZones) {
                this.state.followZonesEnabled = true;
                this.state.followZoneTypes = { hw_detect_zones: true, hw_block_zones: false, hw_stay_zones: false };
            } else {
                this.state.followZonesEnabled = false;
                this.state.followZoneTypes = { hw_detect_zones: true, hw_block_zones: false, hw_stay_zones: false };
            }
        }
    }
    isRadarOffline(rName) {
        if (!rName || rName === 'rd_default') return false;
        if (this.state.wsTargets && this.state.wsTargets[rName] && this.state.wsTargets[rName].connected === true) {
            return false;
        }
        const onlineMap = this.state.radarOnlineMap;
        if (onlineMap && typeof onlineMap === 'object') {
            if (typeof onlineMap[rName] === 'boolean') return !onlineMap[rName];
            const lowerTarget = rName.toLowerCase();
            for (const [k, v] of Object.entries(onlineMap)) {
                if (k.toLowerCase() === lowerTarget && typeof v === 'boolean') {
                    return !v;
                }
            }
        }
        const rawHass = this.state.rawHass || this._hass;
        if (!rawHass || !rawHass.states) return false;
        const states = rawHass.states;
        const safeName = rName.toLowerCase().trim().replace(/[\s-]+/g, '_');
        const candidates = [
            `sensor.${safeName}_firmware_version`,
            `sensor.${safeName}_version`,
            `update.${safeName}_firmware_update`,
            `update.${safeName}_firmware`,
            `button.${safeName}_restart_radar`,
            `sensor.${safeName}_target_count`,
            `sensor.${safeName}_presence_target_count`,
            `sensor.${safeName}_total_targets`,
            `binary_sensor.${safeName}_presence`,
            `sensor.${safeName}_target_1_x`,
            `sensor.${safeName}_distance`
        ];
        const foundStates = [];
        const seen = new Set();
        candidates.forEach(eid => {
            if (states[eid]) {
                foundStates.push(states[eid]);
                seen.add(eid);
            }
        });
        const extraRe = new RegExp(`^(sensor|update|button)\\.${safeName}_(firmware|version|restart_radar|target_count)`);
        Object.keys(states).forEach(eid => {
            if (!seen.has(eid) && extraRe.test(eid)) {
                foundStates.push(states[eid]);
                seen.add(eid);
            }
        });
        if (foundStates.length > 0 && foundStates.every(s => s && s.state === 'unavailable')) {
            return true;
        }
        return false;
    }
    handleNewData(rawData) {
        if (this.ignoreUpdatesUntil > 0 && Date.now() < this.ignoreUpdatesUntil) return;
        const isFrozen = this.state.calibration && this.state.calibration.active;
        if (!this.state.hasUnsavedChanges && !isFrozen) {
            const prevOnlineJson = JSON.stringify(this.state.radarOnlineMap || {});
            this.fullRawData = JSON.parse(JSON.stringify(rawData));
            this.state.data = this._adaptV2ToV1(rawData);
            const onlineChanged = (JSON.stringify(this.state.radarOnlineMap || {}) !== prevOnlineJson);
            this.state.historyStack = [];
            this.state.layoutChanges = {}; 
            this.initWebSockets();
            this.state.directFusedTargets = this.state.fused_targets || [];
            const renderMode = this.state.data?.global_config?.target_render_mode || this.config.target_render_mode || 'css';
            if (renderMode === 'canvas' && (this.state.editMode === 'zone' || this.state.editMode === 'settings' || !this.state.editing)) {
                this.renderer.updateFusedTargets(this.state.directFusedTargets);
            }
            this.state.hass = this.getMockHass(this.state.rawHass);
            this.renderer.draw(this.state, this.config, this.state.hass);
            this.ui.updateStatus(this.state, this.config);
            if (onlineChanged && this.state.editing) {
                this.ui.updateRadarList(this.state, this.config);
            }
            if (this.state.editMode === 'layout' && (!this.state.dragState || !this.state.dragState.isDragging)) {
                this.ui.updateLayoutInputs(this.state, this.state.hass);
            }
        }
    }
    _adaptV2ToV1(v2Data) {
        const mapGroup = this.state.mapGroup;
        const v1Data = {};
        const mapData = (v2Data.maps && v2Data.maps[mapGroup]) || {};
        v1Data.global_zones = mapData.zones || { include_zones: [], exclude_zones: [] };
        v1Data.global_config = mapData.config || { update_interval: 0.1, merge_distance: 0.8 };
        this.state.fused_targets = mapData.targets || []; 
        this.state.radarOnlineMap = (v2Data && v2Data.radar_online && typeof v2Data.radar_online === 'object') ? v2Data.radar_online : {};
        const allRadars = v2Data.radars || {};
        Object.keys(allRadars).forEach(rName => {
            if (rName === 'fused_targets') return; 
            const rData = allRadars[rName];
            const rGroup = rData.map_group || "default";
            if (rGroup === mapGroup) v1Data[rName] = rData;
        });
        return v1Data;
    }
    initWebSockets() {
        if (!this.wsConnections) this.wsConnections = {};
        if (!this.state.wsTargets) this.state.wsTargets = {};
        if (!this.state.smoothedTargets) this.state.smoothedTargets = {};
        const radars = this.state.data || {};
        for (const [rName, rConf] of Object.entries(radars)) {
            if (['global_zones', 'global_config', 'fused_targets'].includes(rName)) continue;
            const pin = rConf.device_pin;
            if (!pin) continue;
            if (!this.wsConnections[rName]) {
                this.wsConnections[rName] = {};
            }
            const isOff = this.isRadarOffline(rName);
            if (rConf.paused === true || isOff) {
                if (this.wsConnections[rName].unsubscribe) {
                    try { this.wsConnections[rName].unsubscribe(); } catch(e) {}
                    this.wsConnections[rName].unsubscribe = null;
                }
                this.wsConnections[rName].isConnecting = false;
                if (isOff) this.wsConnections[rName].wasOffline = true;
                this.state.wsTargets[rName] = { connected: false, targets: [] };
                if (this.renderer.activePointCloud && this.renderer.activePointCloud.rName === rName) {
                    this.renderer.activePointCloud = null;
                }
                continue;
            }
            if (this.wsConnections[rName].wasOffline) {
                this.wsConnections[rName].wasOffline = false;
                this.wsConnections[rName].nextRetry = 0;
                this.wsConnections[rName].retryCount = 0;
            }
            const curIp = (rConf.radar_ip || rConf.ip || '').trim();
            if (this.wsConnections[rName]?.lastIp && curIp && this.wsConnections[rName].lastIp !== curIp) {
                console.log(`RMM: 雷达 ${rName} IP 已变更为 ${curIp}，重新建立隧道`);
                if (this.wsConnections[rName].unsubscribe) {
                    try { this.wsConnections[rName].unsubscribe(); } catch(e) {}
                    this.wsConnections[rName].unsubscribe = null;
                }
                this.wsConnections[rName].isConnecting = false;
                this.wsConnections[rName].nextRetry = 0;
            }
            this.wsConnections[rName].lastIp = curIp;
            if (!this.wsConnections[rName].unsubscribe && !this.wsConnections[rName].isConnecting) {
                if (this.wsConnections[rName].nextRetry && Date.now() < this.wsConnections[rName].nextRetry) {
                    continue;
                }
                this.connectWS(rName);
            }
        }
    }
    connectWS(rName) {
        if (!this.wsConnections[rName]) {
            this.wsConnections[rName] = {};
        }
        const conn = this.wsConnections[rName];
        conn.isConnecting = true;
        this.state.wsTargets[rName] = { connected: false, targets: [] };
        this._hass.connection.subscribeMessage(
            (data) => {
                if (data.event === 'closed') {
                    if (conn.unsubscribe) conn.unsubscribe();
                    conn.unsubscribe = null;
                    this.state.wsTargets[rName].connected = false;
                    this.state.hass = this.getMockHass(this.state.rawHass);
                    requestAnimationFrame(() => this.renderer.draw(this.state, this.config, this.state.hass));
                    conn.retryCount = (conn.retryCount || 0) + 1;
                    const backoff = Math.min(30000, 5000 * Math.pow(2, Math.min(conn.retryCount - 1, 3)));
                    conn.nextRetry = Date.now() + backoff;
                } else if (data.raw) {
                    try {
                        const isPaused = (this.state.data && this.state.data[rName] && this.state.data[rName].paused === true);
                        if (isPaused) {
                            this.state.wsTargets[rName].targets = [];
                            this.state.wsTargets[rName].connected = true;
                            if (this.renderer.activePointCloud && this.renderer.activePointCloud.rName === rName) {
                                this.renderer.activePointCloud = null;
                            }
                            this.state.hass = this.getMockHass(this.state.rawHass);
                            requestAnimationFrame(() => this.renderer.draw(this.state, this.config, this.state.hass));
                            return;
                        }
                        const parsed = JSON.parse(data.raw);
                        if (Array.isArray(parsed)) {
                            this.state.wsTargets[rName].targets = parsed;
                            this.state.wsTargets[rName].connected = true;
                            if (!this.state.directTargets) this.state.directTargets = {};
                            this.state.directTargets[rName] = parsed;
                            if (this.state.editing && this.state.editMode === 'layout') {
                                const renderMode = this.state.data?.global_config?.target_render_mode || this.config.target_render_mode || 'css';
                                if (renderMode === 'canvas') {
                                    this.renderer.updateRawTargets(rName, parsed);
                                } else {
                                    this.renderer.draw(this.state, this.config, this.state.hass);
                                }
                            }
                        }
                        else if (parsed.pc !== undefined || parsed.point_cloud !== undefined || parsed.points !== undefined || (parsed.type === 'point_cloud' && parsed.data !== undefined)) {
                            let pcData = parsed.pc || parsed.point_cloud || parsed.points || parsed.data;
                            if (typeof pcData === 'string') {
                                try { pcData = JSON.parse(pcData); } catch(e) {}
                            }
                            if (pcData) {
                                if (!Array.isArray(pcData)) {
                                    if (pcData.points) pcData = pcData.points;
                                    else if (pcData.data) pcData = pcData.data;
                                    else pcData = [pcData];
                                }
                                let showPc = true;
                                if (this.state.data && this.state.data.global_config && this.state.data.global_config.show_pointcloud === false) {
                                    showPc = false;
                                }
                                if (showPc) {
                                    this.renderer.activePointCloud = { rName: rName, points: parsed.pc };
                                    if (this.pcWatchdog) clearTimeout(this.pcWatchdog);
                                    this.pcWatchdog = setTimeout(() => {
                                        this.renderer.activePointCloud = null;
                                    }, 500);
                                } else {
                                    this.renderer.activePointCloud = null; 
                                }
                            }
                        }
                    } catch(e) {}
                }
            },
            { type: 'rmm/subscribe_stream', radar_name: rName }
        ).then((unsub) => {
            console.log(this.t("proxy_ok", rName));
            conn.isConnecting = false;
            conn.unsubscribe = unsub;
            conn.retryCount = 0;
            conn.lastError = null;
        }).catch((err) => {
            const errStr = (err && err.message) ? err.message : String(err);
            if (conn.lastError !== errStr) {
                console.warn(this.t("proxy_fail", errStr));
                conn.lastError = errStr;
            } else {
                console.debug(this.t("proxy_fail", errStr));
            }
            conn.retryCount = (conn.retryCount || 0) + 1;
            const backoff = Math.min(30000, 5000 * Math.pow(2, Math.min(conn.retryCount - 1, 3)));
            conn.nextRetry = Date.now() + backoff;
            conn.isConnecting = false;
            this.state.wsTargets[rName].connected = false;
            this.state.hass = this.getMockHass(this.state.rawHass);
            requestAnimationFrame(() => this.renderer.draw(this.state, this.config, this.state.hass));
        });
    }
    getMockHass(h) {
        if (!h) return null;
        let mockHass = { ...h, states: { ...h.states } };
        const radars = this.state.data || {};
        let anyWsConnected = false;
        let currentIds = [];
        for (const [rName, rConf] of Object.entries(radars)) {
            if (['global_zones', 'global_config', 'fused_targets'].includes(rName)) continue;
            let wsData = this.state.wsTargets && this.state.wsTargets[rName];
            let sourceTargets = [];
            if (rConf.paused === true) {
                sourceTargets = [];
            } else if (wsData && wsData.connected) {
                sourceTargets = wsData.targets || [];
                anyWsConnected = true;
            } else {
                sourceTargets = rConf.targets || []; 
            }
            for (let i = 1; i <= 5; i++) {
                const prefix = `sensor.${rName.toLowerCase()}_target_${i}`;
                mockHass.states[`${prefix}_x`] = { state: 'unavailable', attributes: { unit_of_measurement: 'mm' } };
                mockHass.states[`${prefix}_y`] = { state: 'unavailable', attributes: { unit_of_measurement: 'mm' } };
            }
            if (!this.state.smoothedTargets) this.state.smoothedTargets = {};
            sourceTargets.forEach(t => {
                const prefix = `sensor.${rName.toLowerCase()}_target_${t.i}`;
                const tid = `ws_${rName}_${t.i}`;
                currentIds.push(tid);
                let smooth_x = t.x;
                let smooth_y = t.y;
                let alpha = 0.4;
                if (this.state.data && this.state.data.global_config && this.state.data.global_config.ema_smoothing_level !== undefined) {
                    alpha = Math.max(0.1, Math.min(1.0, (11 - parseInt(this.state.data.global_config.ema_smoothing_level)) / 10.0));
                }
                if (wsData && wsData.connected) {
                    if (this.state.smoothedTargets[tid]) {
                        smooth_x = this.state.smoothedTargets[tid].x * (1 - alpha) + t.x * alpha;
                        smooth_y = this.state.smoothedTargets[tid].y * (1 - alpha) + t.y * alpha;
                    }
                    this.state.smoothedTargets[tid] = { x: smooth_x, y: smooth_y };
                } else {
                    delete this.state.smoothedTargets[tid];
                }
                mockHass.states[`${prefix}_x`] = { state: smooth_x.toString(), attributes: { unit_of_measurement: 'mm' } };
                mockHass.states[`${prefix}_y`] = { state: smooth_y.toString(), attributes: { unit_of_measurement: 'mm' } };
            });
        }
        if (this.state.fused_targets) {
            let smoothed_fused = [];
            let alpha = 0.4;
            if (this.state.data && this.state.data.global_config && this.state.data.global_config.ema_smoothing_level !== undefined) {
                alpha = Math.max(0.1, Math.min(1.0, (11 - parseInt(this.state.data.global_config.ema_smoothing_level)) / 10.0));
            }
            this.state.fused_targets.forEach(t => {
                const tid = `fused_${t.id}`;
                currentIds.push(tid);
                let smooth_x = t.x;
                let smooth_y = t.y;
                if (this.state.smoothedTargets[tid]) {
                    smooth_x = this.state.smoothedTargets[tid].x * (1 - alpha) + t.x * alpha;
                    smooth_y = this.state.smoothedTargets[tid].y * (1 - alpha) + t.y * alpha;
                }
                this.state.smoothedTargets[tid] = { x: smooth_x, y: smooth_y };
                smoothed_fused.push({ ...t, x: smooth_x, y: smooth_y });
            });
            const mapGroup = this.state.mapGroup || "default";
            const safeMap = mapGroup.toLowerCase().replace(/\s+/g, '_');
            const masterId = `sensor.rmm_${safeMap}_master`;
            let masterEnt = mockHass.states[masterId] || { state: '0', attributes: {} };
            mockHass.states[masterId] = {
                ...masterEnt,
                state: smoothed_fused.length.toString(),
                attributes: {
                    ...masterEnt.attributes,
                    targets: smoothed_fused
                }
            };
        }
        if (this.state.smoothedTargets) {
            Object.keys(this.state.smoothedTargets).forEach(id => { 
                if (!currentIds.includes(id)) delete this.state.smoothedTargets[id]; 
            });
        }
        this.state.using_ws_targets = anyWsConnected;
        return mockHass;
    }
    initLogic() {
        const that = this;
        const callbacks = {
            onModeChange: (mode) => {
                that.state.editMode = mode;
                that.state.points = [];
                that.state.fov_edit_mode = false; 
                that.state.calibration = { active: false, raw: null, map: null }; 
                that.resetSelection(); 
                setTimeout(() => {
                    that.ui.updateStatus(that.state, that.config);
                    if(mode === 'layout') {
                        that.ui.updateRadarList(that.state, that.config);
                        setTimeout(() => {
                            that.ui.updateLayoutInputs(that.state, that._hass);
                            that.renderer.draw(that.state, that.config, that._hass);
                        }, 20); 
                    }
                }, 50);
            },
            onToggleEditMode: () => {
                if (that.state.editing) that.exitEditMode(); 
                else that.enterEditMode(that._hass);
            },
            selectZone: (i, j, z) => {
                that.state.selectedIndex = i;
                that.state.selectedPointIndex = j;
                that.ui.updateStatus(that.state, that.config);
                that.renderer.draw(that.state, that.config, that._hass);
            },
            resetSelection: () => that.resetSelection(),
            deletePoint: (polyIdx, ptIdx) => {
                const list = that._getTargetList(that.state);
                if (list[polyIdx]) {
                    const z = list[polyIdx];
                    const pts = Array.isArray(z) ? z : z.points;
                    if (pts) {
                        pts.splice(ptIdx, 1);
                        that.state.hasUnsavedChanges = true;
                        that.renderer.draw(that.state, that.config, that._hass);
                        that.ui.updateStatus(that.state, that.config);
                    }
                }
            },
            onSaveZoneConfig: async () => {
                that.state.isAddingNew = false;
                that.state.hasUnsavedChanges = false;
                that.state.selectedPointIndex = null;
                const isHwZone = (that.state.editMode === 'layout' && ['hw_detect_zones', 'hw_block_zones', 'hw_stay_zones'].includes(that.state.radar_zone_type));
                const currentRadar = that.state.radar;
                const radarData = (that.state.data && that.state.data[currentRadar]) || {};
                const isExclusiveHw = isHwZone && !!(radarData.capabilities && radarData.auth_passed === true);
                try {
                    if (isExclusiveHw && that._hass && that._hass.connection) {
                        let unsub = null;
                        let timer = null;
                        let resolved = false;
                        let resolveConfirm = null;
                        const confirmPromise = new Promise((resolve) => {
                            resolveConfirm = resolve;
                            timer = setTimeout(() => {
                                if (!resolved) {
                                    resolved = true;
                                    resolve(false);
                                }
                            }, 5000); 
                        });
                        try {
                            unsub = await that._hass.connection.subscribeEvents((event) => {
                                const evRadar = (event.data && (event.data.radar || event.data.radar_name || '')) + '';
                                if (evRadar.toLowerCase() === (currentRadar || '').toLowerCase()) {
                                    if (!resolved) {
                                        resolved = true;
                                        if (timer) clearTimeout(timer);
                                        resolveConfirm(true);
                                    }
                                }
                            }, "rmm_hw_zone_confirmed");
                        } catch (subErr) {
                            console.warn("RMM: subscribeEvents rmm_hw_zone_confirmed failed:", subErr);
                        }
                        await that.saveToBackend(true, currentRadar);
                        that.ui.updateStatus(that.state, that.config);
                        that.renderer.draw(that.state, that.config, that._hass);
                        const ok = await confirmPromise;
                        if (unsub) {
                            try { unsub(); } catch(e) {}
                        }
                        if (ok) {
                            alert(that.editor.t("hw_zone_saved_confirmed"));
                        } else {
                            alert(that.editor.t("hw_zone_saved_unconfirmed"));
                        }
                    } else {
                        await that.saveToBackend();
                        that.ui.updateStatus(that.state, that.config);
                        that.renderer.draw(that.state, that.config, that._hass);
                        alert(that.editor.t("zone_saved"));
                    }
                } catch (err) {
                    console.error("RMM: onSaveZoneConfig failed:", err);
                    alert(that.editor.t("ha_reject") + (err.message || err));
                }
            },
            onToggleFOV: () => { 
                if (that.state.fov_edit_mode && that.state.editMode === 'layout' && (that.state.radar_zone_type === 'hw_detect_zones' || that.state.radar_zone_type === 'hw_block_zones' || that.state.radar_zone_type === 'hw_stay_zones' || that.state.radar_zone_type === 'monitor_zones')) {
                    setTimeout(() => that.saveToBackend(), 100);
                }
                that.state.fov_edit_mode = !that.state.fov_edit_mode; 
                that.ui.updateStatus(that.state, that.config); 
            },
            onDiscardConfig: () => { 
                that.fetchData(true); 
            },
            onTypeChange: (val) => { that.state.type = val; that.resetSelection(); },
            onRadarChange: (val) => { 
                that.state.radar = val; 
                that.resetSelection(); 
                that.state.hasHwZoneChanges = false; 
                that.state.origFollowZonesSnapshot = null; 
                that.applyFollowZonesPrefsForRadar(val);
                that.ui.updateRadarList(that.state, that.config); 
            },
            onFollowZonesChange: (enabled, types) => {
                that.saveFollowZonesPrefs(that.state.radar, enabled, types);
            },
            onLayoutParamChange: (k, v) => { 
                if(!that.state.layoutChanges) that.state.layoutChanges = {};
                that.state.layoutChanges[k] = v; 
                that.state.hasUnsavedChanges = true;
                that.renderer.draw(that.state, that.config, that._hass); 
            },
            onSaveLayout: async () => {
                if(!that.state.radar) return;
                const r = that.state.data[that.state.radar];
                const globalCfg = (that.state.data && that.state.data.global_config) || {};
                const is3dActive = !!(that.math && that.math.getMapHomography && that.math.getMapHomography(globalCfg).active);
                const baseLayout = { ...(r.layout || {}) };
                const changes = that.state.layoutChanges || {};
                const newLayout = is3dActive ? { ...baseLayout } : { ...baseLayout, ...changes };
                let newLayout3d = null;
                if (is3dActive) {
                    const sharedKeys = ['ceiling_mount', 'mirror_x', 'mount_height', 'radar_type', 'z_min', 'z_max'];
                    sharedKeys.forEach(k => {
                        if (changes[k] !== undefined) newLayout[k] = changes[k];
                    });
                    const base3d = (r.layout_3d && typeof r.layout_3d === 'object') ? r.layout_3d : {
                        origin_x: baseLayout.origin_x !== undefined ? baseLayout.origin_x : 50,
                        origin_y: baseLayout.origin_y !== undefined ? baseLayout.origin_y : 50,
                        rotation: baseLayout.rotation !== undefined ? baseLayout.rotation : 0,
                        gain_x: 1.0,
                        gain_y: 1.0
                    };
                    newLayout3d = { ...base3d };
                    ['origin_x', 'origin_y', 'rotation', 'gain_x', 'gain_y'].forEach(k => {
                        if (changes[k] !== undefined) newLayout3d[k] = changes[k];
                    });
                }
                if (that.state.layoutChanges.ceiling_mount !== undefined) {
                    const isCeiling = that.state.layoutChanges.ceiling_mount;
                    let safeName = that.state.radar.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
                    let entId = `select.${safeName}_install_mode`;
                    if (that._hass && !that._hass.states[entId]) {
                        const found = Object.keys(that._hass.states).find(k => k.startsWith(`select.${safeName}`) && k.includes('install_mode'));
                        if (found) entId = found;
                    }
                    if (that._hass && that._hass.states[entId]) {
                        that._hass.callService('select', 'select_option', {
                            entity_id: entId,
                            option: isCeiling ? 'Ceiling' : 'Wall'
                        });
                    }
                }
                if (that.state.layoutChanges.mount_height !== undefined || newLayout.mount_height !== undefined) {
                    const targetHeight = that.state.layoutChanges.mount_height !== undefined 
                        ? that.state.layoutChanges.mount_height 
                        : newLayout.mount_height;
                    const hVal = parseFloat(targetHeight);
                    if (!isNaN(hVal)) {
                        let safeName = that.state.radar.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
                        let hEntId = null;
                        const candidatesH = [
                            `number.${safeName}_install_height`,
                            `number.${safeName}_radar_height`,
                            `number.${safeName}_mount_height`
                        ];
                        if (that._hass) {
                            for (const c of candidatesH) {
                                if (that._hass.states[c]) { hEntId = c; break; }
                            }
                            if (!hEntId) {
                                const found = Object.keys(that._hass.states).find(k => 
                                    k.startsWith(`number.${safeName}`) && 
                                    !k.includes('fall') && 
                                    (k.includes('install_height') || k.includes('radar_height') || k.includes('mount_height'))
                                );
                                if (found) hEntId = found;
                            }
                        }
                        if (that._hass && that._hass.states[hEntId] && that._hass.states[hEntId].state !== 'unavailable' && that._hass.states[hEntId].state !== 'unknown') {
                            if (Math.abs(parseFloat(that._hass.states[hEntId].state) - hVal) > 0.01) {
                                that._hass.callService('number', 'set_value', {
                                    entity_id: hEntId,
                                    value: String(hVal)
                                });
                            }
                        }
                    }
                }
                if (that.state.layoutChanges.z_min !== undefined || that.state.layoutChanges.z_max !== undefined ||
                    newLayout.z_min !== undefined || newLayout.z_max !== undefined) {
                    const zMin = newLayout.z_min !== undefined ? parseFloat(newLayout.z_min) : (that.state.layoutChanges.z_min !== undefined ? parseFloat(that.state.layoutChanges.z_min) : -6.0);
                    const zMax = newLayout.z_max !== undefined ? parseFloat(newLayout.z_max) : (that.state.layoutChanges.z_max !== undefined ? parseFloat(that.state.layoutChanges.z_max) : 6.0);
                    if (!isNaN(zMin) && !isNaN(zMax)) {
                        newLayout.z_min = zMin;
                        newLayout.z_max = zMax;
                    }
                }
                try {
                    const svcPayload = {
                        radar_name: that.state.radar,
                        layout: newLayout,
                        map_group: that.state.mapGroup
                    };
                    if (newLayout3d) {
                        svcPayload.layout_3d = newLayout3d;
                    }
                    if (that.state.followZonesEnabled && that.state.hasHwZoneChanges) {
                        const zonesToSave = {};
                        ['hw_detect_zones', 'hw_block_zones', 'hw_stay_zones'].forEach(zType => {
                            if (r[zType] !== undefined) {
                                zonesToSave[zType] = JSON.parse(JSON.stringify(r[zType]));
                            }
                        });
                        svcPayload.zones = zonesToSave;
                        if (that.fullRawData && that.fullRawData.radars && that.fullRawData.radars[that.state.radar]) {
                            Object.assign(that.fullRawData.radars[that.state.radar], zonesToSave);
                        }
                    }
                    let saveSuccess = false;
                    try {
                        await that._hass.callService('radar_map_manager', 'update_radar_layout', svcPayload);
                        saveSuccess = true;
                    } catch (callErr) {
                        if (callErr && (callErr.code === 3 || (callErr.message && callErr.message.includes('Connection lost')))) {
                            console.warn("RMM: onSaveLayout encountered Connection lost, retrying after 1.5s...", callErr);
                            await new Promise(res => setTimeout(res, 1500));
                            if (that._hass && that._hass.callService) {
                                await that._hass.callService('radar_map_manager', 'update_radar_layout', svcPayload);
                                saveSuccess = true;
                            }
                        } else {
                            throw callErr;
                        }
                    }
                    if (saveSuccess) {
                        that.state.layoutChanges = {};
                        that.state.hasUnsavedChanges = false;
                        that.state.hasHwZoneChanges = false;
                        that.state.origFollowZonesSnapshot = null;
                        that.fetchData(true);
                        alert(that.editor.t("layout_saved"));
                    }
                } catch (err) {
                    console.error("RMM: onSaveLayout failed:", err);
                    alert(that.editor.t("ha_reject") + (err.message || err));
                }
            },
            onCalibrationToggle: () => {
                if (that.state.calibration.active) {
                    that.state.calibration = { active: false, raw: null, map: null };
                } else {
                    if (!that.state.radar) return alert(that.editor.t("sel_radar"));
                    const rName = that.state.radar.toLowerCase();
                    const xEnt = that.state.hass.states[`sensor.${rName}_target_1_x`]; 
                    const yEnt = that.state.hass.states[`sensor.${rName}_target_1_y`]; 
                    let rx = 0, ry = 0;
                    if (xEnt && yEnt && xEnt.state !== 'unavailable' && yEnt.state !== 'unavailable') {
                        rx = parseFloat(xEnt.state); ry = parseFloat(yEnt.state);
                        const unit = xEnt.attributes.unit_of_measurement;
                        if (unit === 'm') { rx *= 1000; ry *= 1000; }
                        else if (unit === 'cm') { rx *= 10; ry *= 10; }
                    } 
                    else {
                        const dEnt = that.state.hass.states[`sensor.${rName}_distance`]; 
                        if (dEnt && dEnt.state !== 'unavailable' && dEnt.state !== 'unknown') {
                            rx = 0; ry = parseFloat(dEnt.state);
                            const unit = dEnt.attributes.unit_of_measurement;
                            if (unit === 'm') ry *= 1000; else if (unit === 'cm') ry *= 10;
                        } else {
                            return alert(that.editor.t("no_t1"));
                        }
                    }
                    const layoutCfg = that.renderer.getRadarConfig(that.state, that.state.radar, that.state.hass); 
                    const currentMapPos = that.math.calculate(layoutCfg, { x: rx, y: ry, z: 0 });
                    that.state.calibration = {
                        active: true, raw: { x: rx, y: ry }, map: { x: currentMapPos.left, y: currentMapPos.top } 
                    };
                }
                that.ui.updateStatus(that.state, that.config);
                that.renderer.draw(that.state, that.config, that._hass);
            }
        };
        this.editor.bindEvents(this.state, this.config, callbacks);
    }
    resetSelection() {
        this.state.selectedIndex = null;
        this.state.selectedPointIndex = null;
        this.state.isAddingNew = false;
        this.ui.updateStatus(this.state, this.config);
            this.renderer.draw(this.state, this.config, this.state.hass);
    }
    _getTargetList(state) {
        if (state.editMode === 'layout') {
            if (!state.radar) return [];
            if (!state.data[state.radar]) state.data[state.radar] = {};
            const type = state.radar_zone_type || 'monitor_zones';
            if (!Array.isArray(state.data[state.radar][type])) {
                state.data[state.radar][type] = [];
            }
            return state.data[state.radar][type];
        } else {
            const type = state.type || 'include_zones';
            if (!state.data.global_zones) state.data.global_zones = { include_zones: [], exclude_zones: [] };
            if (!Array.isArray(state.data.global_zones[type])) {
                state.data.global_zones[type] = [];
            }
            return state.data.global_zones[type];
        }
    }
    async saveToBackend(allowEmpty = false, targetRadar = null) {
        this.ignoreUpdatesUntil = Date.now() + 3000;
        if (!this.fullRawData) {
            console.error("RMM: Cannot save! fullRawData is missing.");
            alert("⚠️ 安全拦截：尚未接收到雷达后端数据流！\n为防止配置被意外清空，已阻止本次保存。\n\n请刷新页面并等待地图加载后再试！");
            return;
        }
        let fullData = JSON.parse(JSON.stringify(this.fullRawData));
        const currentMapGroup = this.state.mapGroup;
        if (!fullData.maps) fullData.maps = {};
        if (!fullData.maps[currentMapGroup]) fullData.maps[currentMapGroup] = {};
        fullData.maps[currentMapGroup].zones = JSON.parse(JSON.stringify(this.state.data.global_zones));
        if (!fullData.radars) fullData.radars = {};
        Object.keys(this.state.data).forEach(key => {
            if (key === 'global_zones' || key === 'global_config' || key === 'fused_targets') return;
            if (!fullData.radars[key]) fullData.radars[key] = { map_group: currentMapGroup };
            if (this.state.data[key].monitor_zones !== undefined) {
                fullData.radars[key].monitor_zones = JSON.parse(JSON.stringify(this.state.data[key].monitor_zones));
            }
            if (this.state.data[key].hw_detect_zones !== undefined) fullData.radars[key].hw_detect_zones = JSON.parse(JSON.stringify(this.state.data[key].hw_detect_zones));
            if (this.state.data[key].hw_block_zones !== undefined)  fullData.radars[key].hw_block_zones  = JSON.parse(JSON.stringify(this.state.data[key].hw_block_zones));
            if (this.state.data[key].hw_stay_zones !== undefined)   fullData.radars[key].hw_stay_zones   = JSON.parse(JSON.stringify(this.state.data[key].hw_stay_zones));
        });
        this.fullRawData = JSON.parse(JSON.stringify(fullData));
        this.state.hasUnsavedChanges = false;
        try {
            const svcData = {
                config_json: JSON.stringify(fullData)
            };
            if (allowEmpty) svcData.allow_empty = true;
            if (targetRadar) svcData.target_radar = targetRadar;
            await this._hass.callService('radar_map_manager', 'import_config', svcData);
            setTimeout(() => {
                this.ignoreUpdatesUntil = 0;
            }, 300);
        } catch (err) {
            console.error("RMM: saveToBackend failed:", err);
            this.ignoreUpdatesUntil = 0;
            throw err;
        }
    }
    enterEditMode(h) {
        this.state.editing = true;
        this.ui.updateRadarList(this.state, this.config);
        this.state.points = [];
        this.state.dragState = { isDragging: false };
        this.ui.updateStatus(this.state, this.config);
        setTimeout(() => this.ui.updateLayoutInputs(this.state, h), 50);
        this.renderer.draw(this.state, this.config, h);
    }
    exitEditMode() {
        this.state.editing = false;
        this.state.points = [];
        this.resetSelection();
        this.ui.updateStatus(this.state, this.config);
        this.renderer.draw(this.state, this.config, this.state.hass);
    }
    startHeartbeat() { 
        if (this.retryTimer) clearInterval(this.retryTimer);
        this.retryTimer = setInterval(() => this.checkConnection(), 5000); 
    }
    checkConnection() {
        if (!this._hass) return;
        const isOk = this._hass.connection && this._hass.connection.connected;
        if (this.state.isConnected !== isOk) {
            this.state.isConnected = isOk;
            this.ui.updateStatus(this.state, this.config);
        }
    }
}
function registerCard() {
    if (!customElements.get('radar-map-card')) {
        customElements.define('radar-map-card', RadarMapCardNative);
        console.info(
            '%c RADAR-MAP-CARD %c Loaded ',
            'color: white; background: #03a9f4; font-weight: 700; padding: 2px 4px; border-radius: 3px 0 0 3px;',
            'color: #03a9f4; background: #e1f5fe; font-weight: 700; padding: 2px 4px; border-radius: 0 3px 3px 0;'
        );
    }
    window.customCards = window.customCards || [];
    const cardDef = {
        type: "radar-map-card",
        name: "Radar Map Card (Radar Map Manager)",
        preview: false, 
        description: "Advanced visual editor and radar map card for millimeter-wave radars, target tracking, and zone management."
    };
    const cardIndex = window.customCards.findIndex(c => c.type === 'radar-map-card');
    if (cardIndex >= 0) {
        window.customCards[cardIndex] = cardDef;
    } else {
        window.customCards.push(cardDef);
    }
}
registerCard();