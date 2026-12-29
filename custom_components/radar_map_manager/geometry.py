import copy
import json
import math
_HOMOGRAPHY_CACHE = {}
_SHARED_PHYS_KEYS = (
    "ceiling_mount",
    "mirror_x",
    "mount_height",
    "radar_type",
    "z_min",
    "z_max",
)
_HW_ZONE_KEYS = ("hw_detect_zones", "hw_block_zones", "hw_stay_zones")
def order_quad_clockwise(points):
    """Order 4 canvas points clockwise starting from top-left and validate convexity."""
    if not isinstance(points, (list, tuple)) or len(points) != 4:
        return None
    pts = []
    for p in points:
        if not isinstance(p, (list, tuple)) or len(p) < 2:
            return None
        try:
            u = float(p[0])
            v = float(p[1])
        except (TypeError, ValueError):
            return None
        if not (math.isfinite(u) and math.isfinite(v)):
            return None
        pts.append([u, v])
    cu = sum(p[0] for p in pts) / 4.0
    cv = sum(p[1] for p in pts) / 4.0
    pts.sort(key=lambda p: math.atan2(p[1] - cv, p[0] - cu))
    area2 = 0.0
    for i in range(4):
        p0 = pts[i]
        p1 = pts[(i + 1) % 4]
        p2 = pts[(i + 2) % 4]
        e1u, e1v = p1[0] - p0[0], p1[1] - p0[1]
        e2u, e2v = p2[0] - p1[0], p2[1] - p1[1]
        cross = e1u * e2v - e1v * e2u
        if cross <= 1e-2:
            return None
        area2 += p0[0] * p1[1] - p1[0] * p0[1]
    if abs(area2) * 0.5 <= 1.0:
        return None
    idx0 = 0
    for i in range(1, 4):
        s_i = pts[i][0] + pts[i][1]
        s_0 = pts[idx0][0] + pts[idx0][1]
        if s_i < s_0 - 1e-6 or (abs(s_i - s_0) <= 1e-6 and pts[i][1] < pts[idx0][1]):
            idx0 = i
    return [pts[(idx0 + k) % 4] for k in range(4)]
def _solve_linear_8x8(matrix_a, vec_b):
    """Gaussian elimination with partial pivoting for an 8x8 linear system."""
    n = 8
    aug = [list(matrix_a[i]) + [vec_b[i]] for i in range(n)]
    for col in range(n):
        pivot_row = max(range(col, n), key=lambda r: abs(aug[r][col]))
        if abs(aug[pivot_row][col]) < 1e-10:
            return None
        if pivot_row != col:
            aug[col], aug[pivot_row] = aug[pivot_row], aug[col]
        pivot = aug[col][col]
        for j in range(col, n + 1):
            aug[col][j] /= pivot
        for r in range(n):
            if r == col:
                continue
            factor = aug[r][col]
            if factor == 0.0:
                continue
            for j in range(col, n + 1):
                aug[r][j] -= factor * aug[col][j]
    return [aug[i][n] for i in range(n)]
def _invert_3x3(m):
    a, b, c = m[0]
    d, e, f = m[1]
    g, h, i = m[2]
    c00 = e * i - f * h
    c01 = -(d * i - f * g)
    c02 = d * h - e * g
    c10 = -(b * i - c * h)
    c11 = a * i - c * g
    c12 = -(a * h - b * g)
    c20 = b * f - c * e
    c21 = -(a * f - c * d)
    c22 = a * e - b * d
    det = a * c00 + b * c01 + c * c02
    if abs(det) < 1e-10:
        return None
    inv_det = 1.0 / det
    return [
        [c00 * inv_det, c10 * inv_det, c20 * inv_det],
        [c01 * inv_det, c11 * inv_det, c21 * inv_det],
        [c02 * inv_det, c12 * inv_det, c22 * inv_det],
    ]
def compute_homography_from_rect(quad, width_m, length_m):
    """Compute planar homography H (world meters -> canvas %) and H_inv."""
    ordered = order_quad_clockwise(quad)
    if ordered is None:
        return None
    try:
        w = float(width_m)
        l = float(length_m)
    except (TypeError, ValueError):
        return None
    if not (math.isfinite(w) and math.isfinite(l)) or w <= 0.05 or l <= 0.05:
        return None
    world_pts = [(0.0, 0.0), (w, 0.0), (w, l), (0.0, l)]
    mat_a = []
    vec_b = []
    for (xw, yw), (u, v) in zip(world_pts, ordered):
        mat_a.append([xw, yw, 1.0, 0.0, 0.0, 0.0, -xw * u, -yw * u])
        vec_b.append(u)
        mat_a.append([0.0, 0.0, 0.0, xw, yw, 1.0, -xw * v, -yw * v])
        vec_b.append(v)
    sol = _solve_linear_8x8(mat_a, vec_b)
    if sol is None:
        return None
    h_mat = [
        [sol[0], sol[1], sol[2]],
        [sol[3], sol[4], sol[5]],
        [sol[6], sol[7], 1.0],
    ]
    h_inv = _invert_3x3(h_mat)
    if h_inv is None:
        return None
    return {
        "H": h_mat,
        "H_inv": h_inv,
        "quad": ordered,
        "width_m": w,
        "length_m": l,
    }
def apply_homography(mat, x, y, require_positive_w=False):
    """Apply a 3x3 homography matrix with horizon safety guard."""
    if not mat:
        return None
    w = mat[2][0] * x + mat[2][1] * y + mat[2][2]
    if require_positive_w:
        if w <= 1e-5:
            return None
    elif abs(w) < 1e-5:
        return None
    u = (mat[0][0] * x + mat[0][1] * y + mat[0][2]) / w
    v = (mat[1][0] * x + mat[1][1] * y + mat[1][2]) / w
    if not (math.isfinite(u) and math.isfinite(v)):
        return None
    return (u, v)
def get_map_homography(map_config):
    """Return cached homography status dict for a map_config."""
    cfg = map_config or {}
    is_3d_selected = cfg.get("projection_mode") == "perspective_3d"
    if not is_3d_selected:
        return {"active": False, "is_3d_selected": False, "H": None, "H_inv": None, "quad": None, "width_m": 0.0, "length_m": 0.0}
    calib = cfg.get("calib_3d")
    if not isinstance(calib, dict):
        return {"active": False, "is_3d_selected": True, "H": None, "H_inv": None, "quad": None, "width_m": 0.0, "length_m": 0.0}
    quad = calib.get("quad")
    width_m = calib.get("width_m")
    length_m = calib.get("length_m")
    try:
        cache_key = json.dumps({"q": quad, "w": width_m, "l": length_m}, sort_keys=True)
    except (TypeError, ValueError):
        return {"active": False, "is_3d_selected": True, "H": None, "H_inv": None, "quad": None, "width_m": 0.0, "length_m": 0.0}
    cached = _HOMOGRAPHY_CACHE.get(cache_key)
    if cached is not None:
        return cached
    solved = compute_homography_from_rect(quad, width_m, length_m)
    if solved is None:
        res = {"active": False, "is_3d_selected": True, "H": None, "H_inv": None, "quad": None, "width_m": 0.0, "length_m": 0.0}
    else:
        res = {
            "active": True,
            "is_3d_selected": True,
            **solved,
        }
    if len(_HOMOGRAPHY_CACHE) > 64:
        _HOMOGRAPHY_CACHE.clear()
    _HOMOGRAPHY_CACHE[cache_key] = res
    return res
def get_effective_pose(r_conf, is_3d):
    """Return effective pose tuple (ox, oy, rot, sx, sy, mirror_x, gain_x, gain_y)."""
    layout = (r_conf or {}).get("layout") or {}
    mirror_x = bool(layout.get("mirror_x", False))
    sx = float(layout.get("scale_x", 5.0)) or 1.0
    sy = float(layout.get("scale_y", 5.0)) or 1.0
    if is_3d:
        layout_3d = (r_conf or {}).get("layout_3d") or {}
        ox = float(layout_3d.get("origin_x", layout.get("origin_x", 50.0)))
        oy = float(layout_3d.get("origin_y", layout.get("origin_y", 50.0)))
        rot = float(layout_3d.get("rotation", layout.get("rotation", 0.0)))
        gain_x = float(layout_3d.get("gain_x", 1.0)) or 1.0
        gain_y = float(layout_3d.get("gain_y", 1.0)) or 1.0
        return ox, oy, rot, sx, sy, mirror_x, gain_x, gain_y
    ox = float(layout.get("origin_x", 50.0))
    oy = float(layout.get("origin_y", 50.0))
    rot = float(layout.get("rotation", 0.0))
    return ox, oy, rot, sx, sy, mirror_x, 1.0, 1.0
def radar_local_to_canvas(r_conf, map_config, xm, ym):
    """Convert radar local ground coords (meters, un-mirrored) to (u, v, world_x, world_y) or None."""
    hom = get_map_homography(map_config)
    ox, oy, rot, sx, sy, mirror_x, gain_x, gain_y = get_effective_pose(r_conf, hom["active"])
    base_rad = (rot - 90.0) * math.pi / 180.0
    y_vec_x = math.cos(base_rad)
    y_vec_y = math.sin(base_rad)
    x_vec_x = math.cos(base_rad + (math.pi / 2.0))
    x_vec_y = math.sin(base_rad + (math.pi / 2.0))
    cur_xm = -xm if mirror_x else xm
    if hom["active"]:
        origin_world = apply_homography(hom["H_inv"], ox, oy)
        if origin_world is not None:
            x0, y0 = origin_world
            wx = x0 + (cur_xm * gain_x * x_vec_x) + (ym * gain_y * y_vec_x)
            wy = y0 + (cur_xm * gain_x * x_vec_y) + (ym * gain_y * y_vec_y)
            canvas_pt = apply_homography(hom["H"], wx, wy, require_positive_w=True)
            if canvas_pt is None:
                return None
            return canvas_pt[0], canvas_pt[1], wx, wy
    final_x = ox + (cur_xm * sx * x_vec_x) + (ym * sy * y_vec_x)
    final_y = oy + (cur_xm * sx * x_vec_y) + (ym * sy * y_vec_y)
    return final_x, final_y, None, None
def canvas_to_radar_local(r_conf, map_config, px, py):
    """Convert canvas % point (px, py) to radar local ground coords (xm, ym, un-mirrored) or None."""
    hom = get_map_homography(map_config)
    ox, oy, rot, sx, sy, mirror_x, gain_x, gain_y = get_effective_pose(r_conf, hom["active"])
    base_rad = (rot - 90.0) * math.pi / 180.0
    y_vec_x = math.cos(base_rad)
    y_vec_y = math.sin(base_rad)
    x_vec_x = math.cos(base_rad + (math.pi / 2.0))
    x_vec_y = math.sin(base_rad + (math.pi / 2.0))
    if hom["active"]:
        origin_world = apply_homography(hom["H_inv"], ox, oy)
        pt_world = apply_homography(hom["H_inv"], px, py)
        if origin_world is not None and pt_world is not None:
            dx = pt_world[0] - origin_world[0]
            dy = pt_world[1] - origin_world[1]
            xm = (dx * x_vec_x + dy * x_vec_y) / gain_x
            ym = (dx * y_vec_x + dy * y_vec_y) / gain_y
            if mirror_x:
                xm = -xm
            return xm, ym
        return None
    dx = px - ox
    dy = py - oy
    xm = (dx * x_vec_x + dy * x_vec_y) / sx
    ym = (dx * y_vec_x + dy * y_vec_y) / sy
    if mirror_x:
        xm = -xm
    return xm, ym
def _reproject_hw_zones(r_conf, old_map_cfg, new_map_cfg):
    for z_key in _HW_ZONE_KEYS:
        zones = r_conf.get(z_key)
        if not isinstance(zones, list):
            continue
        for zone in zones:
            pts = zone.get("points") if isinstance(zone, dict) else zone
            if not isinstance(pts, list):
                continue
            new_pts = []
            for p in pts:
                if not isinstance(p, (list, tuple)) or len(p) < 2:
                    continue
                local = canvas_to_radar_local(r_conf, old_map_cfg, float(p[0]), float(p[1]))
                if local is None:
                    new_pts.append([round(float(p[0]), 2), round(float(p[1]), 2)])
                    continue
                projected = radar_local_to_canvas(r_conf, new_map_cfg, local[0], local[1])
                if projected is None:
                    new_pts.append([round(float(p[0]), 2), round(float(p[1]), 2)])
                    continue
                new_pts.append([round(projected[0], 2), round(projected[1], 2)])
            if isinstance(zone, dict):
                zone["points"] = new_pts
            else:
                zone[:] = new_pts
def sync_map_projection_transition(radars_dict, map_group, old_map_cfg, new_map_cfg):
    """Initialize layout_3d and losslessly transition hardware zone projections on mode/calib change."""
    if not isinstance(radars_dict, dict):
        return False
    old_cfg = old_map_cfg or {}
    new_cfg = new_map_cfg or {}
    old_hom = get_map_homography(old_cfg)
    new_hom = get_map_homography(new_cfg)
    old_active = old_hom["active"]
    new_active = new_hom["active"]
    entering_3d_mode = new_cfg.get("projection_mode") == "perspective_3d"
    calib_changed = False
    if old_active and new_active:
        try:
            calib_changed = json.dumps(old_cfg.get("calib_3d"), sort_keys=True) != json.dumps(
                new_cfg.get("calib_3d"), sort_keys=True
            )
        except (TypeError, ValueError):
            calib_changed = old_cfg.get("calib_3d") != new_cfg.get("calib_3d")
    target_group = str(map_group or "default")
    changed = False
    for r_conf in radars_dict.values():
        if not isinstance(r_conf, dict):
            continue
        if str(r_conf.get("map_group", "default")) != target_group:
            continue
        layout = r_conf.get("layout") or {}
        if entering_3d_mode and not isinstance(r_conf.get("layout_3d"), dict):
            r_conf["layout_3d"] = {
                "origin_x": float(layout.get("origin_x", 50.0)),
                "origin_y": float(layout.get("origin_y", 50.0)),
                "rotation": float(layout.get("rotation", 0.0)),
                "gain_x": 1.0,
                "gain_y": 1.0,
            }
            changed = True
        if not old_active and new_active:
            backup = {}
            for z_key in _HW_ZONE_KEYS:
                backup[z_key] = copy.deepcopy(r_conf.get(z_key, []))
            r_conf["hw_zones_2d_backup"] = backup
            _reproject_hw_zones(r_conf, old_cfg, new_cfg)
            changed = True
        elif old_active and not new_active:
            backup = r_conf.pop("hw_zones_2d_backup", None)
            if isinstance(backup, dict):
                for z_key in _HW_ZONE_KEYS:
                    if z_key in backup:
                        r_conf[z_key] = copy.deepcopy(backup[z_key])
            else:
                _reproject_hw_zones(r_conf, old_cfg, new_cfg)
            changed = True
        elif old_active and new_active and calib_changed:
            _reproject_hw_zones(r_conf, old_cfg, new_cfg)
            changed = True
    return changed
