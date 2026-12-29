
const UI_I18N = {
    "panel_title": { zh: "::: RMM", en: "::: RMM" },
    "win_min": { zh: "最小化/展开", en: "Minimize" },
    "win_close": { zh: "关闭", en: "Close" },
    "win_lang": { zh: "语言: 中文 (点击切换至 English)", en: "Language: English (Click to switch to 中文)" },
    "title_enter_edit": { zh: "进入编辑模式", en: "Enter Edit Mode" },
    "title_exit_edit": { zh: "退出编辑模式", en: "Exit Edit Mode" },
    "tab_layout": { zh: "布局", en: "Layout" },
    "tab_zones": { zh: "防区", en: "Zones" },
    "tab_settings": { zh: "设置", en: "Set" },
    "btn_add_radar": { zh: "添加雷达", en: "Add Radar" },
    "btn_edit_radar": { zh: "编辑雷达参数", en: "Edit Radar Params" },
    "btn_pause_radar": { zh: "暂停雷达数据接收", en: "Pause Radar" },
    "btn_del_radar": { zh: "删除雷达", en: "Del Radar" },
    "btn_auto": { zh: "自动", en: "Auto" },
    "title_auto_block": { zh: "自动识别环境噪点并生成排除区", en: "Auto Learn Block Zones" },
    "title_edit_fov": { zh: "绘制/编辑区域", en: "Draw Region" },
    "title_radar_web": { zh: "访问雷达 Web 控制台", en: "Visit Radar Web Console" },
    "title_radar_ota": { zh: "升级雷达硬件固件", en: "Upgrade Firmware" },
    "tip_zone_view_focus": { zh: "防区视图：🎯 聚焦当前类型", en: "Zone View: 🎯 Focus Active Type" },
    "tip_zone_view_all": { zh: "防区视图：🌐 全景微缩模式", en: "Zone View: 🌐 All Subtle Mode" },
    "tip_zone_view_hidden": { zh: "防区视图：👁️‍🗨️ 隐藏防区几何", en: "Zone View: 👁️‍🗨️ Hide Zones" },
    "zone_monitor": { zh: "监控区", en: "Monitor" },
    "zone_hw_detect": { zh: "硬件探测区", en: "HW Detect" },
    "zone_hw_block": { zh: "硬件屏蔽区", en: "HW Block" },
    "zone_hw_stay": { zh: "硬件驻留区", en: "HW Stay" },
    "lbl_follow_zones": { zh: "区域随动", en: "Zone Follow" },
    "chip_follow_detect": { zh: "🟩 探测", en: "🟩 Det" },
    "chip_follow_block": { zh: "🟥 屏蔽", en: "🟥 Blk" },
    "chip_follow_stay": { zh: "🟪 驻留", en: "🟪 Stay" },
    "tip_follow_zones": { zh: "移动或旋转雷达时，选中的硬件区域随本体同步变换", en: "Sync selected hardware zones with radar position & rotation" },
    "tip_follow_detect": { zh: "硬件探测区", en: "HW Detect Zone" },
    "tip_follow_block": { zh: "硬件屏蔽区", en: "HW Block Zone" },
    "tip_follow_stay": { zh: "硬件驻留区", en: "HW Stay Zone" },
    "lbl_x": { zh: "X", en: "X" },
    "lbl_y": { zh: "Y", en: "Y" },
    "lbl_rot": { zh: "角度", en: "Rot" },
    "title_rot": { zh: "安装偏航角旋转 (度)", en: "Yaw Rotation (deg)" },
    "lbl_scx": { zh: "X比例", en: "ScX" },
    "lbl_scy": { zh: "Y比例", en: "ScY" },
    "title_calc_ax": { zh: "根据 Y 比例自动推算 X 比例", en: "Calc X from Y" },
    "title_calc_ay": { zh: "根据 X 比例自动推算 Y 比例", en: "Calc Y from X" },
    "lbl_ceiling": { zh: "吸顶", en: "Ceiling" },
    "lbl_mirror": { zh: "镜像", en: "Mirror" },
    "title_dim_type": { zh: "雷达维度类型 (2D / 2.5D / 3D)", en: "Radar Dimension Type" },
    "lbl_h": { zh: "高度", en: "H" },
    "title_h": { zh: "雷达离地安装高度 (米)", en: "Radar Height (m)" },
    "lbl_z_range": { zh: "Z轴范围", en: "Z-Range" },
    "title_z_range": { zh: "感知高度范围 (Z Min ~ Z Max)", en: "Z-Axis Perception Range" },
    "title_z_min": { zh: "Z 轴下限 (米)", en: "Z Min (m)" },
    "title_z_max": { zh: "Z 轴上限 (米)", en: "Z Max (m)" },
    "lbl_zone_follow_global": { zh: "跟随全局", en: "Global" },
    "title_zone_follow_global": { zh: "跟随雷达全局感知高度范围", en: "Follow radar global Z-axis range" },
    "lbl_zone_custom_z": { zh: "跟随全局", en: "Global" },
    "title_zone_custom_z": { zh: "是否为该防区单独设置感知高度范围", en: "Set dedicated Z-Axis range for this zone" },
    "lbl_point_cloud": { zh: "3D 点云", en: "3D Point Cloud" },
    "lbl_high_cpu": { zh: "(高能耗)", en: "(High CPU)" },
    "title_point_cloud": { zh: "开启硬件点云与 WebSocket 直连通道", en: "Enable Hardware Point Cloud & WS Stream" },
    "btn_save_layout": { zh: "保存", en: "SAVE" },
    "btn_undo_layout": { zh: "撤销", en: "Undo" },
    "btn_freeze": { zh: "冻结", en: "Freeze" },
    "zone_include": { zh: "触发防区", en: "Detect Trigger" },
    "zone_exclude": { zh: "排除防区", en: "Detect Exclude" },
    "zone_entrance": { zh: "入口防区", en: "Entrance Zone" },
    "zone_stationary": { zh: "静止保持区", en: "Stationary Hold" },
    "ph_zone_name": { zh: "防区名称", en: "Name" },
    "lbl_delay": { zh: "延迟", en: "Dly" },
    "title_delay": { zh: "离开防区后延迟关闭传感器 (秒)", en: "Delay before turning off sensor (seconds)" },
    "lbl_pt": { zh: "点", en: "Pt" },
    "btn_add_new": { zh: "添加防区", en: "ADD NEW" },
    "btn_finish": { zh: "完成绘制", en: "FINISH" },
    "btn_update": { zh: "更新修改", en: "UPDATE" },
    "btn_undo_pt": { zh: "撤销点", en: "UNDO" },
    "btn_cancel_edit": { zh: "取消", en: "CANCEL" },
    "btn_del_zone": { zh: "删除", en: "DEL" },
    "btn_clear_all": { zh: "清空全部", en: "CLR ALL" },
    "lbl_map_scale": { zh: "全局地图比例尺", en: "Global Map Scale" },
    "btn_proj_ortho": { zh: "2D 正交", en: "2D Ortho" },
    "btn_proj_3d": { zh: "3D 透视", en: "3D Persp" },
    "title_proj_ortho": { zh: "使用原有 2D 正交比例尺布局（保留所有 ScX/ScY 与位置）", en: "Use classic 2D orthogonal scale layout (preserves all ScX/ScY & positions)" },
    "title_proj_3d": { zh: "启用 3D 地面四点透视布局（独立保存 3D 位姿，无损保留 2D 配置）", en: "Enable 3D 4-point floor perspective layout (separate 3D pose, preserves 2D config)" },
    "btn_calib_x": { zh: "标定 X 轴", en: "Calibrate X" },
    "btn_calib_y": { zh: "标定 Y 轴", en: "Calibrate Y" },
    "btn_cancel_x": { zh: "取消 X", en: "Cancel X" },
    "btn_cancel_y": { zh: "取消 Y", en: "Cancel Y" },
    "btn_calib_3d": { zh: "标定 3D 地面 (4点)", en: "Calib 3D Floor (4-Pt)" },
    "btn_cancel_3d": { zh: "取消标定", en: "Cancel Calib" },
    "lbl_show_3d_grid": { zh: "编辑时显示 1m 地面网格", en: "Show 1m floor grid in edit" },
    "scale_3d_uncalib": { zh: "未标定(暂用2D)", en: "Uncalib (2D Fallback)" },
    "hint_layout_3d": { zh: "📐 3D 布局已激活：请将雷达锚点置于地板墙根处（2D 比例与位置已无损保留）", en: "📐 3D Layout Active: Place radar at wall-floor base (2D layout preserved)" },
    "scale_uncalib": { zh: "未标定", en: "Uncalib" },
    "lbl_opacity": { zh: "不透明度", en: "Opacity" },
    "title_opacity": { zh: "面板磨玻璃背景不透明度 (数值越低越透明，文本保持清晰)", en: "Panel Glass Background Opacity (lower = more transparent, text stays sharp)" },
    "lbl_stroke": { zh: "线宽", en: "Stroke" },
    "title_stroke": { zh: "防区线条基准粗细 (等比例联动缩放)", en: "Zone Stroke Width (Proportional Scaling)" },
    "lbl_interval": { zh: "间隔", en: "Interval" },
    "title_interval": { zh: "后端轮询与多目标融合计算间隔 (秒)", en: "Backend polling & calculation interval (seconds)" },
    "lbl_merge": { zh: "合并", en: "Merge" },
    "title_merge": { zh: "多目标合并聚合距离阈值 (米)", en: "Distance threshold to merge targets (meters)" },
    "lbl_arrow": { zh: "箭头", en: "Arrow" },
    "title_arrow": { zh: "显示目标航向角运动箭头", en: "Show Movement Direction Arrow" },
    "lbl_trails": { zh: "轨迹", en: "Trails" },
    "title_trails": { zh: "显示目标移动拖尾轨迹", en: "Show Movement Trails" },
    "lbl_color": { zh: "颜色", en: "Color" },
    "title_color": { zh: "融合目标显示颜色", en: "Fused Target Color" },
    "lbl_tgt_h": { zh: "身高", en: "Tgt H" },
    "title_tgt_h": { zh: "参考人体身高，用于3D投影校正 (米)", en: "Reference height for 3D correction (meters)" },
    "lbl_track": { zh: "追踪", en: "Track" },
    "title_track": { zh: "连续目标追踪与幽灵目标抑制算法", en: "Continuous Tracking vs Simple Mode" },
    "desc_track": { zh: "目标连续追踪与抗幽灵噪点", en: "Target Tracking & Anti-Ghost" },
    "lbl_labels": { zh: "编号", en: "Labels" },
    "title_labels": { zh: "在目标上方显示数字编号 ID", en: "Show Target ID Labels" },
    "desc_labels": { zh: "显示目标编号 ID", en: "Show Target IDs" },
    "lbl_smooth": { zh: "平滑", en: "Smooth" },
    "title_smooth": { zh: "目标轨迹指数平滑滤波等级 (1-10)", en: "EMA Smoothing Level (1-10)" },
    "lbl_verify": { zh: "确认", en: "Verify" },
    "title_verify": { zh: "勾选: 任意位置生成目标需防抖确认; 取消勾选: 严格仅允许从入口区生成目标", en: "Check: Allow spawning anywhere with delay. Uncheck: Strict Entrance only." },
    "lbl_hbm": { zh: "休眠", en: "Hbm_TTL" },
    "title_hbm": { zh: "静止目标休眠保持存活时间 (小时)", en: "Stationary Hibernation TTL (hours)" },
    "lbl_hold": { zh: "保持", en: "S_Hold" },
    "title_hold": { zh: "在静止区内维持目标存活的最大超时时间 (秒)", en: "Time to keep target alive in Stationary Zone (seconds)" },
    "lbl_j_base": { zh: "容差", en: "J_Base" },
    "title_j_base": { zh: "空间漂移容差 (雷达噪点抖动上限，米)", en: "Base spatial tolerance (Radar drift limit, meters)" },
    "lbl_j_speed": { zh: "移速", en: "J_Speed" },
    "title_j_speed": { zh: "人体最大移动速度上限 (米/秒)", en: "Max human movement speed (m/s)" },
    "lbl_ab_time": { zh: "学习", en: "AB_Time" },
    "title_ab_time": { zh: "自动识别排除区环境噪点扫描时长 (秒)", en: "Auto-Block Scan Duration (5-50s)" },
    "btn_backup": { zh: "导出备份", en: "Backup" },
    "title_backup": { zh: "导出雷达与防区配置为本地 JSON 文件", en: "Export configuration to JSON" },
    "btn_restore": { zh: "导入还原", en: "Restore" },
    "title_restore": { zh: "从本地 JSON 文件恢复雷达与防区配置", en: "Import configuration from JSON" },
    "btn_reset": { zh: "重置目标", en: "Clear Tracks" },
    "title_reset": { zh: "清空目标追踪历史并重新编号", en: "Clear Tracking History" },
    "lbl_fall_alert": { zh: "跌倒预警", en: "Fall Alert" },
    "title_fall_alert": { zh: "3D雷达跌倒智能检测与预警 (低于高度阈值并持续特定时间触发)", en: "3D Radar Fall Detection & Alert" },
    "lbl_fall_guard": { zh: "3D空间守护", en: "3D Guard" },
    "lbl_fall_h": { zh: "高度", en: "H" },
    "title_fall_h": { zh: "跌倒离地质心高度判断阈值 (米)", en: "Fall Height Threshold (m)" },
    "lbl_fall_dur": { zh: "延迟", en: "Dly" },
    "title_fall_dur": { zh: "跌倒持续确认时间 (秒)", en: "Fall Confirmation Delay (seconds)" },
    "lbl_render_mode": { zh: "引擎", en: "Engine" },
    "title_render_mode": { zh: "目标平滑与渲染引擎：极速硬件加速 (CSS, 推荐) / 动效预测引擎 (Canvas)", en: "Target Rendering Engine: Native Hardware (CSS, Rec.) / Kinematic Engine (Canvas)" },
    "opt_render_css": { zh: "极速硬件加速（推荐）", en: "Native Hardware (CSS, Rec.)" },
    "opt_render_canvas": { zh: "动效预测引擎", en: "Kinematic Engine (Canvas)" },
    "no_radars": { zh: "暂无雷达", en: "No radars" },
    "tag_offline": { zh: "离线", en: "Off" },
    "tag_paused": { zh: "已暂停", en: "Paused" },
    "status_radar_offline_pause": { zh: "雷达 {0} 已离线 (点击暂停)", en: "Radar {0} Offline (Click to Pause)" },
    "hint_radar_offline": { zh: "⚠️ 当前雷达已离线{0}，请检查设备供电或网络连接", en: "⚠️ Radar is offline{0} — check power or network connection" },
    "tip_offline_suffix": { zh: " [当前离线]", en: " [Offline]" }
};
export class RadarUI {
    constructor(root) {
        this.root = root;
        this.lastRenderedIndex = -1;
        this.lastPointIdx = -1;
    }
    getLang(state) {
        const stored = localStorage.getItem('rmm_panel_lang');
        if (stored === 'zh' || stored === 'en') return stored;
        const hassLang = (state && state.hass && state.hass.language) || '';
        return hassLang.startsWith('zh') ? 'zh' : 'en';
    }
    isZh(state) {
        return this.getLang(state) === 'zh';
    }
    isRadarOffline(state, rName) {
        if (!rName || rName === 'rd_default') return false;
        if (this.root && this.root.host && typeof this.root.host.isRadarOffline === 'function') {
            return this.root.host.isRadarOffline(rName);
        }
        if (state && state.wsTargets && state.wsTargets[rName] && state.wsTargets[rName].connected === true) {
            return false;
        }
        const onlineMap = state && state.radarOnlineMap;
        if (onlineMap && typeof onlineMap === 'object') {
            if (typeof onlineMap[rName] === 'boolean') return !onlineMap[rName];
            const lowerTarget = rName.toLowerCase();
            for (const [k, v] of Object.entries(onlineMap)) {
                if (k.toLowerCase() === lowerTarget && typeof v === 'boolean') {
                    return !v;
                }
            }
        }
        const rawHass = state && (state.rawHass || state.hass);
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
    _resolveRadarHostForDisplay(state, rName, hass) {
        const rData = state && state.data && state.data[rName];
        const discIp = (this.root?.host?.fullRawData?.discovered_radars?.[rName]?.ip || '').trim();
        let ip = (rData && (rData.radar_ip || rData.ip)) ? (rData.radar_ip || rData.ip).trim() : '';
        if (discIp && (!ip || !ip.includes('://'))) {
            ip = discIp;
        }
        const h = (state && state.rawHass) || hass;
        if (!ip && h && h.devices) {
            const rLower = rName.toLowerCase();
            for (const dev of Object.values(h.devices)) {
                const matchName = (dev.name && dev.name.toLowerCase() === rLower) ||
                                  (dev.name_by_user && dev.name_by_user.toLowerCase() === rLower);
                const matchId = dev.identifiers && dev.identifiers.some(ids => Array.isArray(ids) && ids.some(id => String(id).toLowerCase().includes(rLower)));
                if ((matchName || matchId) && dev.configuration_url) {
                    const m = dev.configuration_url.match(/https?:\/\/([^/:]+)/);
                    if (m) { ip = m[1]; break; }
                }
            }
        }
        return ip;
    }
    updateOfflineHintUI(state, hass) {
        const rowOffline = this.root.getElementById('row-radar-offline-hint');
        const txtOffline = this.root.getElementById('hint-radar-offline-text');
        if (!rowOffline || !txtOffline) return;
        const sel = this.root.getElementById('sel-radar');
        const rName = (state && state.radar) || (sel && sel.value) || '';
        const isOffline = this.isRadarOffline(state, rName);
        if (!rName || rName === 'rd_default' || !isOffline) {
            rowOffline.style.display = 'none';
            return;
        }
        const ip = this._resolveRadarHostForDisplay(state, rName, hass);
        const ipPart = ip ? ` (${ip})` : '';
        txtOffline.innerText = this.t('hint_radar_offline', state, ipPart);
        rowOffline.style.display = 'block';
    }
    t(key, state, arg0 = '') {
        const isZh = this.isZh(state);
        const entry = UI_I18N[key];
        if (!entry) return key;
        let text = isZh ? entry.zh : entry.en;
        if (arg0 !== undefined && arg0 !== '') {
            text = text.replace('{0}', arg0);
        }
        return text;
    }
    toggleLang(state, config) {
        const newLang = this.isZh(state) ? 'en' : 'zh';
        localStorage.setItem('rmm_panel_lang', newLang);
        this.applyTranslations(state, config);
        this.updateStatus(state, config);
        if (state.editMode === 'settings') {
            this.updateSettingsInputs(state);
        }
        if (this.updateRadarList) {
            this.updateRadarList(state, config);
        }
    }
    updateZoneViewModeBtn(state) {
        const btnZoneView = this.root.getElementById('btn-zone-view-mode');
        if (!btnZoneView) return;
        const viewMode = state?.zone_view_mode || 'focus';
        if (viewMode === 'all') {
            btnZoneView.innerText = '🌐';
            btnZoneView.title = this.t('tip_zone_view_all', state);
        } else if (viewMode === 'hidden') {
            btnZoneView.innerText = '👁️‍🗨️';
            btnZoneView.title = this.t('tip_zone_view_hidden', state);
        } else {
            btnZoneView.innerText = '🎯';
            btnZoneView.title = this.t('tip_zone_view_focus', state);
        }
    }
    updateTexts(state) {
        this.updateZoneViewModeBtn(state);
    }
    applyTranslations(state, config) {
        const isZh = this.isZh(state);
        const t = (k, a) => this.t(k, state, a);
        const btnLang = this.root.getElementById('btn-toggle-lang');
        if (btnLang) {
            btnLang.innerText = isZh ? "中" : "EN";
            btnLang.title = t('win_lang');
        }
        const elTitle = this.root.querySelector('.panel-header .title-text');
        if (elTitle) elTitle.innerText = '::: RMM';
        this.updateHeaderMapGroup(state, config);
        const btnMin = this.root.getElementById('btn-min-panel');
        if (btnMin) btnMin.title = t('win_min');
        const btnClose = this.root.getElementById('btn-close-panel');
        if (btnClose) btnClose.title = t('win_close');
        const bLayout = this.root.getElementById('btn-mode-layout');
        if (bLayout) bLayout.innerText = t('tab_layout');
        const bZone = this.root.getElementById('btn-mode-zone');
        if (bZone) bZone.innerText = t('tab_zones');
        const bSet = this.root.getElementById('btn-mode-settings');
        if (bSet) bSet.innerText = t('tab_settings');
        const btnAdd = this.root.getElementById('btn-add-radar');
        if (btnAdd) btnAdd.title = t('btn_add_radar');
        const btnEdit = this.root.getElementById('btn-edit-radar');
        if (btnEdit) btnEdit.title = t('btn_edit_radar');
        const btnPause = this.root.getElementById('btn-pause-radar');
        if (btnPause) {
            const isPaused = (state && state.radar && state.data && state.data[state.radar] && state.data[state.radar].paused === true);
            btnPause.title = isPaused ? t('btn_resume_radar') : t('btn_pause_radar');
        }
        const btnDel = this.root.getElementById('btn-del-radar');
        if (btnDel) btnDel.title = t('btn_del_radar');
        const selRadarZoneType = this.root.getElementById('sel-radar-zone-type');
        if (selRadarZoneType) {
            const curVal = selRadarZoneType.value;
            selRadarZoneType.innerHTML = `
                <option value="monitor_zones">🟨 ${t('zone_monitor')}</option>
                <option value="hw_detect_zones">🟩 ${t('zone_hw_detect')}</option>
                <option value="hw_block_zones">🟥 ${t('zone_hw_block')}</option>
                <option value="hw_stay_zones">🟪 ${t('zone_hw_stay')}</option>
            `;
            if (curVal) selRadarZoneType.value = curVal;
        }
        const btnAuto = this.root.getElementById('btn-auto-block');
        if (btnAuto) { btnAuto.innerText = `🪄 ${t('btn_auto')}`; btnAuto.title = t('title_auto_block'); }
        const btnFov = this.root.getElementById('btn-edit-fov');
        if (btnFov && (!state || !state.fov_edit_mode)) btnFov.title = t('title_edit_fov');
        const btnWeb = this.root.getElementById('btn-radar-web');
        if (btnWeb) btnWeb.title = t('title_radar_web');
        const btnOta = this.root.getElementById('btn-radar-ota');
        if (btnOta) btnOta.title = t('title_radar_ota');
        const innerParams = this.root.getElementById('layout-inner-params');
        if (innerParams) {
            const firstRowLabels = innerParams.querySelectorAll('.row:first-child label');
            if (firstRowLabels[0]) firstRowLabels[0].innerText = t('lbl_x');
            if (firstRowLabels[1]) firstRowLabels[1].innerText = t('lbl_y');
            if (firstRowLabels[2]) { firstRowLabels[2].innerText = t('lbl_rot'); firstRowLabels[2].title = t('title_rot'); }
            const scXRow = innerParams.querySelector('.row:nth-child(2) label');
            if (scXRow) scXRow.innerText = t('lbl_scx');
            const btnAx = this.root.getElementById('btn-calc-ax');
            if (btnAx) btnAx.title = t('title_calc_ax');
            const scYRow = innerParams.querySelector('.row:nth-child(3) label');
            if (scYRow) scYRow.innerText = t('lbl_scy');
            const btnAy = this.root.getElementById('btn-calc-ay');
            if (btnAy) btnAy.title = t('title_calc_ay');
            const chkCeilingSpan = this.root.querySelector('#layout-ceiling + span') || this.root.querySelector('#layout-ceiling ~ span');
            if (chkCeilingSpan) chkCeilingSpan.innerText = t('lbl_ceiling');
            const chkMirrorSpan = this.root.querySelector('#layout-mirror + span') || this.root.querySelector('#layout-mirror ~ span');
            if (chkMirrorSpan) chkMirrorSpan.innerText = t('lbl_mirror');
            const selRadarType = this.root.getElementById('layout-radar-type');
            if (selRadarType) selRadarType.title = t('title_dim_type');
            const lblH = this.root.querySelector('#group-height label');
            if (lblH) { lblH.innerText = t('lbl_h'); lblH.title = t('title_h'); }
            const inH = this.root.getElementById('layout-h');
            if (inH) inH.title = t('title_h');
            const rowZR = this.root.getElementById('row-z-range');
            if (rowZR) {
                const lbl = rowZR.querySelector('label');
                if (lbl) { lbl.innerText = t('lbl_z_range'); lbl.title = t('title_z_range'); }
                const inMin = this.root.getElementById('layout-z-min');
                if (inMin) inMin.title = t('title_z_min');
                const inMax = this.root.getElementById('layout-z-max');
                if (inMax) inMax.title = t('title_z_max');
            }
            const rowPC = this.root.getElementById('row-point-cloud');
            if (rowPC) {
                const lbl = rowPC.querySelector('label');
                if (lbl) lbl.innerText = t('lbl_point_cloud');
                const span = rowPC.querySelector('span');
                if (span) span.innerText = t('lbl_high_cpu');
                const chk = this.root.getElementById('chk-eng-mode');
                if (chk) chk.title = t('title_point_cloud');
            }
            const rowFollow = this.root.getElementById('row-follow-zones');
            if (rowFollow) {
                const lbl = rowFollow.querySelector('label span');
                if (lbl) lbl.innerText = t('lbl_follow_zones');
                const chk = this.root.getElementById('layout-follow-zones');
                if (chk) chk.title = t('tip_follow_zones');
                const chipDet = this.root.getElementById('chip-follow-detect');
                if (chipDet) { chipDet.innerText = t('chip_follow_detect'); chipDet.title = t('tip_follow_detect'); }
                const chipBlk = this.root.getElementById('chip-follow-block');
                if (chipBlk) { chipBlk.innerText = t('chip_follow_block'); chipBlk.title = t('tip_follow_block'); }
                const chipSty = this.root.getElementById('chip-follow-stay');
                if (chipSty) { chipSty.innerText = t('chip_follow_stay'); chipSty.title = t('tip_follow_stay'); }
            }
            const btnSaveLayout = this.root.getElementById('btn-save-layout');
            if (btnSaveLayout) btnSaveLayout.innerText = t('btn_save_layout');
            const btnCancelLayout = this.root.getElementById('btn-cancel-layout');
            if (btnCancelLayout) btnCancelLayout.innerText = t('btn_undo_layout');
            const btnFreeze = this.root.getElementById('btn-freeze');
            if (btnFreeze) btnFreeze.innerText = t('btn_freeze');
        }
        const inName = this.root.getElementById('in-name');
        if (inName) inName.placeholder = t('ph_zone_name');
        const lblDelay = this.root.getElementById('lbl-delay');
        if (lblDelay) { lblDelay.innerText = t('lbl_delay'); lblDelay.title = t('title_delay'); }
        const inDelay = this.root.getElementById('in-delay');
        if (inDelay) inDelay.title = t('title_delay');
        const lblPt = this.root.querySelector('#pt-editor label');
        if (lblPt) lblPt.innerText = t('lbl_pt');
        const lblCustomZ = this.root.getElementById('lbl-zone-custom-z');
        if (lblCustomZ) {
            lblCustomZ.innerText = t('lbl_zone_follow_global');
            lblCustomZ.title = t('title_zone_follow_global');
        }
        const chkCustomZ = this.root.getElementById('chk-zone-custom-z');
        if (chkCustomZ) chkCustomZ.title = t('title_zone_follow_global');
        const btnSaveZone = this.root.getElementById('btn-save');
        if (btnSaveZone && (!state || (!state.points?.length && !state.isAddingNew && !state.hasUnsavedChanges))) {
            btnSaveZone.innerText = t('btn_add_new');
        }
        const btnUndoZone = this.root.getElementById('btn-undo');
        if (btnUndoZone) btnUndoZone.innerText = t('btn_undo_pt');
        const btnCancelEdit = this.root.getElementById('btn-cancel-edit');
        if (btnCancelEdit) btnCancelEdit.innerText = t('btn_cancel_edit');
        const btnDelZone = this.root.getElementById('btn-del-zone');
        if (btnDelZone) btnDelZone.innerText = t('btn_del_zone');
        const btnClear = this.root.getElementById('btn-clear');
        if (btnClear) btnClear.innerText = t('btn_clear_all');
        const lblScale = this.root.getElementById('lbl-global-map-scale');
        if (lblScale) lblScale.innerText = t('lbl_map_scale');
        const btnProjOrtho = this.root.getElementById('btn-proj-ortho');
        if (btnProjOrtho) { btnProjOrtho.innerText = t('btn_proj_ortho'); btnProjOrtho.title = t('title_proj_ortho'); }
        const btnProj3d = this.root.getElementById('btn-proj-3d');
        if (btnProj3d) { btnProj3d.innerText = t('btn_proj_3d'); btnProj3d.title = t('title_proj_3d'); }
        const btnCalibX = this.root.getElementById('btn-calib-map-x');
        if (btnCalibX && (!state || state.isCalibratingMap !== 'X')) btnCalibX.innerText = `📏 ${t('btn_calib_x')}`;
        const btnCalibY = this.root.getElementById('btn-calib-map-y');
        if (btnCalibY && (!state || state.isCalibratingMap !== 'Y')) btnCalibY.innerText = `📏 ${t('btn_calib_y')}`;
        const btnCalib3d = this.root.getElementById('btn-calib-map-3d');
        if (btnCalib3d && (!state || state.isCalibratingMap !== '3D')) btnCalib3d.innerText = `📐 ${t('btn_calib_3d')}`;
        const lbl3dGrid = this.root.getElementById('lbl-show-3d-grid');
        if (lbl3dGrid) lbl3dGrid.innerText = t('lbl_show_3d_grid');
        const hint3d = this.root.getElementById('hint-layout-3d-text');
        if (hint3d) hint3d.innerText = t('hint_layout_3d');
        const rowOpac = this.root.querySelector('#set-opacity-range')?.closest('.row');
        if (rowOpac) {
            rowOpac.title = t('title_opacity');
            const lbl = rowOpac.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_opacity');
        }
        const rowStroke = this.root.querySelector('#set-stroke-range')?.closest('.row');
        if (rowStroke) {
            rowStroke.title = t('title_stroke');
            const lbl = rowStroke.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_stroke');
        }
        this.updateZoneViewModeBtn(state);
        const rowInt = this.root.querySelector('#set-interval-range')?.closest('.row');
        if (rowInt) {
            rowInt.title = t('title_interval');
            const lbl = rowInt.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_interval');
        }
        const rowMrg = this.root.querySelector('#set-merge-range')?.closest('.row');
        if (rowMrg) {
            rowMrg.title = t('title_merge');
            const lbl = rowMrg.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_merge');
        }
        const rowHeading = this.root.getElementById('row-heading');
        if (rowHeading) {
            const labels = rowHeading.querySelectorAll('label');
            if (labels[0]) labels[0].innerText = t('lbl_arrow');
            if (labels[1]) labels[1].innerText = t('lbl_trails');
            const chkArrow = this.root.getElementById('chk-show-heading');
            if (chkArrow) chkArrow.title = t('title_arrow');
            const chkTrails = this.root.getElementById('chk-show-trails');
            if (chkTrails) chkTrails.title = t('title_trails');
        }
        const setFusedColor = this.root.getElementById('set-fused-color');
        if (setFusedColor) {
            const rowColor = setFusedColor.closest('.row');
            if (rowColor) {
                const labels = rowColor.querySelectorAll('label');
                if (labels[0]) { labels[0].innerText = t('lbl_color'); labels[0].title = t('title_color'); }
                if (labels[1]) { labels[1].innerText = t('lbl_tgt_h'); labels[1].title = t('title_tgt_h'); }
            }
        }
        const chkTrack = this.root.getElementById('chk-enable-tracking');
        if (chkTrack) {
            chkTrack.title = t('title_track');
            const row = chkTrack.closest('.row');
            if (row) {
                const lbl = row.querySelector('label');
                if (lbl) lbl.innerText = t('lbl_track');
                const span = row.querySelector('span');
                if (span) span.innerText = t('desc_track');
            }
        }
        const chkLabels = this.root.getElementById('chk-show-labels');
        if (chkLabels) {
            chkLabels.title = t('title_labels');
            const row = chkLabels.closest('.row');
            if (row) {
                const lbl = row.querySelector('label');
                if (lbl) lbl.innerText = t('lbl_labels');
                const span = row.querySelector('span');
                if (span) span.innerText = t('desc_labels');
            }
        }
        const rowRenderMode = this.root.getElementById('row-render-mode');
        if (rowRenderMode) {
            rowRenderMode.title = t('title_render_mode');
            const lbl = rowRenderMode.querySelector('label');
            if (lbl) { lbl.innerText = t('lbl_render_mode'); lbl.title = t('title_render_mode'); }
            const sel = this.root.getElementById('sel-render-mode');
            if (sel && sel.options.length >= 2) {
                sel.options[0].text = t('opt_render_css');
                sel.options[1].text = t('opt_render_canvas');
            }
        }
        const rowFall = this.root.getElementById('row-fall-alert');
        if (rowFall) {
            rowFall.title = t('title_fall_alert');
            const chkFall = this.root.getElementById('chk-fall-alert');
            if (chkFall) chkFall.title = t('title_fall_alert');
            const lblTitle = this.root.getElementById('lbl-fall-alert-title');
            if (lblTitle) {
                lblTitle.innerText = `🚨 ${t('lbl_fall_alert')}`;
                lblTitle.title = t('title_fall_alert');
            }
            const lblDesc = this.root.getElementById('lbl-fall-desc');
            if (lblDesc) lblDesc.innerText = t('lbl_fall_guard');
            const lblH = this.root.getElementById('lbl-fall-h');
            if (lblH) { lblH.innerText = t('lbl_fall_h'); lblH.title = t('title_fall_h'); }
            const lblDur = this.root.getElementById('lbl-fall-dur');
            if (lblDur) { lblDur.innerText = t('lbl_fall_dur'); lblDur.title = t('title_fall_dur'); }
        }
        const rowEma = this.root.getElementById('row-ema');
        if (rowEma) {
            rowEma.title = t('title_smooth');
            const lbl = rowEma.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_smooth');
        }
        const rowVerify = this.root.getElementById('row-verify');
        if (rowVerify) {
            const lbl = rowVerify.querySelector('label');
            if (lbl) {
                lbl.title = t('title_verify');
                const chk = lbl.querySelector('input');
                lbl.innerHTML = '';
                if (chk) lbl.appendChild(chk);
                lbl.appendChild(document.createTextNode(' ' + t('lbl_verify')));
            }
        }
        const rowHbm = this.root.getElementById('row-hbm');
        if (rowHbm) {
            rowHbm.title = t('title_hbm');
            const lbl = rowHbm.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_hbm');
        }
        const rowSh = this.root.getElementById('row-sh');
        if (rowSh) {
            rowSh.title = t('title_hold');
            const lbl = rowSh.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_hold');
        }
        const rowMjb = this.root.getElementById('row-mjb');
        if (rowMjb) {
            rowMjb.title = t('title_j_base');
            const lbl = rowMjb.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_j_base');
        }
        const rowMjs = this.root.getElementById('row-mjs');
        if (rowMjs) {
            rowMjs.title = t('title_j_speed');
            const lbl = rowMjs.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_j_speed');
        }
        const rowAb = this.root.getElementById('row-ab-dur');
        if (rowAb) {
            rowAb.title = t('title_ab_time');
            const lbl = rowAb.querySelector('label');
            if (lbl) lbl.innerText = t('lbl_ab_time');
        }
        const btnBackup = this.root.getElementById('btn-backup');
        if (btnBackup) { btnBackup.innerText = t('btn_backup'); btnBackup.title = t('title_backup'); }
        const btnRestore = this.root.getElementById('btn-restore');
        if (btnRestore) { btnRestore.innerText = t('btn_restore'); btnRestore.title = t('title_restore'); }
        const btnReset = this.root.getElementById('btn-reset');
        if (btnReset) { btnReset.innerText = t('btn_reset'); btnReset.title = t('title_reset'); }
        this.updateOfflineHintUI(state, state && (state.rawHass || state.hass));
    }
    render(state, config) {
        this.injectStyles();
        if (this.root.getElementById('edit-ui')) return;
        let rootEl = this.root.getElementById('root');
        if (!rootEl) {
            const container = document.createElement('div');
            container.id = 'root';
            container.style.width = '100%';
            container.style.height = '100%';
            container.style.position = 'relative';
            container.style.touchAction = "none";
            container.innerHTML = `
                <div id="map-container"></div>
                <svg id="svg-canvas" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
                <canvas id="rmm-canvas" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none;"></canvas>
                <div id="dots-layer"></div>
                <div id="click-layer"></div>
                <div id="fall-alert-banner" style="display: none; position: absolute; top: 12px; left: 50%; transform: translateX(-50%); z-index: 10; background: linear-gradient(135deg, rgba(230, 20, 50, 0.95), rgba(180, 0, 30, 0.95)); color: #fff; padding: 5px 14px; border-radius: 20px; font-size: 11px; font-weight: bold; box-shadow: 0 4px 15px rgba(255, 0, 50, 0.5); border: 1px solid rgba(255, 255, 255, 0.5); pointer-events: none; align-items: center; gap: 6px; animation: rmmFallPulse 1.2s infinite ease-in-out; backdrop-filter: blur(8px);">
                    <span id="fall-banner-icon">🚨</span>
                    <span id="fall-banner-text">跌倒警报！</span>
                </div>
                <div id="ws-status-dot" title="Connecting..." style="position: absolute; top: 12px; right: 40px; width: 10px; height: 10px; border-radius: 50%; background: #ffc107; box-shadow: 0 0 5px #ffc107; z-index: 5; transition: background 0.3s;"></div>
                <button id="btn-toggle-mode" title="Toggle Edit Mode">⚙️</button>
            `;
            this.root.appendChild(container);
            rootEl = container;
        }
        if (config.bg_image) {
            rootEl.style.backgroundImage = `url('${config.bg_image}')`;
            rootEl.style.backgroundSize = 'contain';
            rootEl.style.backgroundPosition = 'center';
            rootEl.style.backgroundRepeat = 'no-repeat';
            if (!rootEl.dataset.hasRatio) {
                const img = new Image();
                img.src = config.bg_image;
                img.onload = () => {
                    const ratio = img.naturalWidth / img.naturalHeight;
                    rootEl.style.aspectRatio = `${ratio}`;
                    rootEl.style.height = 'auto'; 
                    rootEl.dataset.hasRatio = "true";
                };
            }
        } else {
            rootEl.style.background = 'transparent';
            rootEl.style.width = '100%';
            rootEl.style.height = '100%';
        }
        if (config && config.style && rootEl) {
            try {
                Object.keys(config.style).forEach(key => {
                    rootEl.style.setProperty(key, config.style[key]);
                });
            } catch (e) {
                console.warn("RMM: Failed to apply custom styles", e);
            }
        }
        this.renderPanel(state, config);
        if (config) this.updateRadarList(state, config);
        const btnToggle = this.root.getElementById('btn-toggle-mode');
        if (config && config.read_only && btnToggle) {
            btnToggle.style.display = 'none';
        }
    }
    injectStyles() {
        let style = this.root.getElementById('radar-styles');
        if (!style) {
            style = document.createElement('style');
            style.id = 'radar-styles';
            this.root.appendChild(style);
        }
        style.textContent = `
            :host { display: block; position: relative; overflow: hidden; width: 100%; height: 100%; isolation: isolate; }
            #root { position: relative; width: 100%; height: 100%; user-select: none; overflow: hidden; box-sizing: border-box; }
            @keyframes rmmFallPulse {
                0% { transform: translateX(-50%) scale(1); }
                50% { transform: translateX(-50%) scale(1.04); }
                100% { transform: translateX(-50%) scale(1); }
            }
            #svg-canvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; }
            .zone-poly { cursor: pointer; transition: fill-opacity 0.2s; }
            .zone-handle { cursor: move; }
            .radar-handle-body { cursor: move; }
            .radar-handle-rot { cursor: alias; }
            #rmm-canvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; }
            #dots-layer { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; }
            #click-layer { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 3; touch-action: none; }
            #edit-ui { display: none; position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 4; pointer-events: none; }
            #edit-ui.show { display: block; }
            .radar-panel {
                --rmm-glass-alpha: 0.56;
                --rmm-header-alpha: 0.66;
                --rmm-surface-alpha: 0.42;
                position: absolute; right: 5px; top: 35px; width: 230px; 
                background: rgba(18, 22, 30, var(--rmm-glass-alpha));
                -webkit-backdrop-filter: blur(18px) saturate(165%);
                backdrop-filter: blur(18px) saturate(165%);
                border: 1px solid rgba(255, 255, 255, 0.20);
                box-shadow: 0 8px 30px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.16); 
                border-radius: 8px; color: #e8edf5; display: flex; flex-direction: column;
                pointer-events: auto; font-family: sans-serif; font-size: 10px;
                overscroll-behavior: contain; transition: background 0.15s ease-out, height 0.3s;
            }
            .radar-panel.collapsed .panel-body { display: none; }
            .radar-panel.collapsed { width: 180px; }
            .panel-header {
                padding: 6px 8px;
                background: linear-gradient(to bottom, rgba(58, 64, 78, var(--rmm-header-alpha)), rgba(32, 36, 46, var(--rmm-header-alpha)));
                border-bottom: 1px solid rgba(255, 255, 255, 0.14); border-radius: 7px 7px 0 0;
                font-weight: bold; color: #dce4f0; display: flex; justify-content: space-between; align-items: center;
                cursor: move; gap: 4px;
            }
            .panel-header .title-wrap {
                pointer-events: none; flex: 1; min-width: 0;
                display: flex; align-items: center; gap: 5px; overflow: hidden;
            }
            .panel-header .title-text { pointer-events: none; flex-shrink: 0; white-space: nowrap; font-weight: 700; letter-spacing: 0.2px; }
            .map-group-badge {
                pointer-events: none; flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap;
                display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 9999px;
                background: rgba(255, 255, 255, 0.10); border: 1px solid rgba(255, 255, 255, 0.18);
                color: #8fd3ff; font-size: 9.5px; font-weight: 600; line-height: 14px;
            }
            .map-group-track { pointer-events: none; display: inline-block; white-space: nowrap; will-change: transform; }
            .map-group-track.is-scrolling { animation: rmmMapGroupMarquee var(--rmm-marquee-dur, 7s) ease-in-out infinite; }
            @keyframes rmmMapGroupMarquee {
                0%, 18% { transform: translateX(0); }
                45%, 65% { transform: translateX(var(--rmm-scroll-x, 0px)); }
                92%, 100% { transform: translateX(0); }
            }
            .panel-header .win-controls { display: flex; gap: 6px; align-items: center; pointer-events: auto; flex-shrink: 0; }
            .panel-header .win-btn { cursor: pointer; font-size: 14px; font-weight: bold; color: #aaa; }
            .panel-header .win-btn:hover { color: white; }
            #btn-toggle-lang { font-size: 9px; font-weight: bold; padding: 0 6px; height: 16px; line-height: 14px; border: 1px solid rgba(255,255,255,0.25); border-radius: 9999px; background: rgba(16, 20, 28, var(--rmm-surface-alpha)); color: #fff; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; user-select: none; transition: all 0.2s; }
            #btn-toggle-lang:hover { background: #1976D2; border-color: #1976D2; color: white; }
            .panel-body { padding: 5px; display: flex; flex-direction: column; gap: 4px; }
            .tabs { display: flex; gap: 2px; margin-bottom: 4px; background: rgba(12, 15, 22, var(--rmm-surface-alpha)); padding: 2px; border-radius: 9999px; border: 1px solid rgba(255, 255, 255, 0.12); }
            .tabs button { background: transparent; border: none; color: #9aa4b4; padding: 3px 0; border-radius: 9999px; font-size: 10px; flex: 1; font-weight: bold; cursor: pointer; transition: all 0.2s; }
            .tabs button:hover { background: rgba(255, 255, 255, 0.10); color: #e2e8f0; }
            .tabs button.active { background: #1976D2; color: white; border-radius: 9999px; }
            .rmm-seg-toggle { display:inline-flex; align-items:center; gap:1px; padding:1px; border-radius:9999px; background:rgba(12, 15, 22, var(--rmm-surface-alpha)); border:1px solid rgba(255,255,255,0.16); flex-shrink:0; }
            .rmm-seg-btn { height:17px !important; padding:0 6px !important; border:none !important; border-radius:9999px !important; background:transparent !important; color:#9aa4b4 !important; font-size:8.5px !important; font-weight:700 !important; cursor:pointer; line-height:17px; transition:all 0.2s; }
            .rmm-seg-btn.active { background:#03A9F4 !important; color:#fff !important; }
            .rmm-3d-hint { font-size:9px; line-height:1.3; padding:3px 6px; margin:2px 0; border-radius:4px; background:rgba(3, 169, 244, 0.14); border:1px solid rgba(3, 169, 244, 0.35); color:#8fd3ff; }
            .rmm-offline-hint { font-size:9.5px; line-height:1.35; padding:4px 6px; margin:2px 0; border-radius:4px; background:rgba(220, 53, 69, 0.22); border:1px solid rgba(255, 82, 82, 0.55); color:#ffb4bc; font-weight:600; }
            .content { display: flex; flex-direction: column; gap: 3px; }
            .hidden { display: none !important; }
            .row { display: flex; align-items: center; gap: 3px; margin-bottom: 2px; width: 100%; box-sizing: border-box; }
            .row label { color: #b8c2d0; width: auto; text-align: right; margin-right: 1px; font-size: 9px; flex-shrink: 0; white-space: nowrap; }
            .chk-label { display: flex; align-items: center; padding: 1px 6px; border: 1px solid rgba(255,255,255,0.14); border-radius: 9999px; background: rgba(16, 20, 28, var(--rmm-surface-alpha)); cursor: pointer; white-space: nowrap; transition: all 0.2s; }
            .chk-label:hover { background: rgba(255,255,255,0.14); }
            .chk-label input { margin: 0 2px 0 0; }
            .chk-label span { font-size: 9px; color: #dbe2ec; }
            input[type="number"], input[type="text"], select { background: rgba(10, 13, 18, var(--rmm-surface-alpha)); border: 1px solid rgba(255,255,255,0.16); color: #f0f4fa; padding: 1px 3px; border-radius: 3px; flex: 1; min-width: 0; font-size: 10px; height: 18px; }
            select option { background: #1c1f28; color: #f0f4fa; }
            input[type="number"]::-webkit-inner-spin-button, input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
            input[type="number"] { -moz-appearance: textfield; }
            input[type="color"] { padding: 0; border: none; height: 20px; background: none; }
            select { height: 22px; padding: 0px 2px; cursor: pointer; }
            #sel-radar { min-width: 0; text-overflow: ellipsis; }
            .slider-row { display: flex; align-items: center; gap: 1px; flex: 1; min-width: 0; }
            .slider { flex: 1; accent-color: #1976D2; height: 2px; margin: 0 2px; cursor: pointer; min-width: 20px; }
            .stepper { width: 20px; height: 18px; padding: 0; background: #333; border: 1px solid #555; color: white; border-radius: 9999px; cursor: pointer; font-size: 12px; line-height: 16px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.2s; }
            .stepper:hover { background: #444; border-color: #777; }
            .stepper:active { background: #1976D2; }
            .calc-btn { width: 22px; height: 18px; padding: 0; background: #333; border: 1px solid #FF9800; color: #FF9800; border-radius: 9999px; cursor: pointer; font-size: 9px; font-weight:bold; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-left: 1px; transition: all 0.2s; }
            .calc-btn:hover { background: #FF9800; color: black; }
            .actions { display: flex; gap: 3px; margin-top: 5px; }
            .actions button, .row button { flex: 1; padding: 4px 4px; border: 1px solid #333; border-radius: 9999px; cursor: pointer; font-weight: bold; background: #333; color: #ccc; font-size: 9px; display: inline-flex; align-items: center; justify-content: center; transition: all 0.2s; }
            .row button { flex: none; padding: 0 4px; height: 22px; border-radius: 9999px; } 
            .actions button:hover, .row button:hover { filter: brightness(1.2); color: white; border-color: #666; }
            button.primary { background: #1565C0 !important; border-color: #0D47A1 !important; color: white !important; }
            button.success { background: #2E7D32 !important; border-color: #1B5E20 !important; color: white !important; }
            button.warning { background: #F57F17 !important; border-color: #E65100 !important; color: black !important; }
            button.danger { background: #C62828 !important; border-color: #B71C1c !important; color: white !important; }
            button.info { background: #00838F !important; border-color: #006064 !important; color: white !important; }
            .point-editor { background: rgba(16, 20, 28, var(--rmm-surface-alpha)); padding: 2px; border-radius: 3px; opacity: 0.5; pointer-events: none; border: 1px solid rgba(255,255,255,0.12); }
            .scroll-area { max-height: 115px; overflow-y: auto; overflow-x: hidden; padding-right: 2px; margin-right: -2px; }
            .scroll-area > * { flex-shrink: 0; } 
            .scroll-area::-webkit-scrollbar { width: 3px; }
            .scroll-area::-webkit-scrollbar-track { background: transparent; }
            .scroll-area::-webkit-scrollbar-thumb { background: #666; border-radius: 2px; }
            .scroll-area::-webkit-scrollbar-thumb:hover { background: #888; }
            #btn-toggle-mode { position: absolute; top: 8px; right: 8px; width: 24px; height: 24px; background: rgba(0, 0, 0, 0.4); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 9999px; color: rgba(255, 255, 255, 0.7); font-size: 14px; cursor: pointer; z-index: 5; display: flex; align-items: center; justify-content: center; pointer-events: auto; transition: all 0.2s; }
            #btn-toggle-mode:hover { background: rgba(33, 150, 243, 0.8); color: white; border-color: #2196F3; }
            #btn-toggle-mode.active { background: #b71c1c; color: white; border-color: #ff5252; }
            .separator { height: 1px; background: #333; margin: 4px 0; }
            .dot { position: absolute; transform: translate(-50%, -50%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: bold; color: white; text-shadow: 0 0 2px black; box-shadow: 0 0 3px white; pointer-events: none; }
            .trail-dot { position: absolute; transform: translate(-50%, -50%) scale(1); border-radius: 50%; pointer-events: none; opacity: 0.6; transition: opacity 1.5s ease-in, transform 1.5s linear; z-index: 1; }
            .base-shadow { position: absolute; transform: translate(-50%, -50%); border-radius: 50%; background: rgba(0,0,0,0.5); filter: blur(1px); pointer-events: none; }
            .zone-label { font-size: 3.5px; fill: white; text-anchor: middle; pointer-events: none; text-shadow: 1px 1px 2px black; }
            .radar-exclusive-halo {
                animation: rmmHaloPulse 2.4s infinite ease-in-out;
                transform-origin: center;
            }
            @keyframes rmmHaloPulse {
                0%, 100% { opacity: 0.85; stroke-width: 0.35; stroke: #FF9100; }
                50% { opacity: 0.25; stroke-width: 0.65; stroke: #FFD54F; }
            }
        `;
    }
    renderPanel(state, config) {
        if (this.root.getElementById('edit-ui')) return;
        const t = (k, a) => this.t(k, state, a);
        const div = document.createElement('div');
        div.id = 'edit-ui'; div.className = 'edit-ui';
        div.innerHTML = `
            <div id="panel" class="radar-panel">
                <div id="panel-header" class="panel-header">
                    <div class="title-wrap">
                        <span class="title-text">::: RMM</span>
                        <span id="panel-map-group" class="map-group-badge"><span id="panel-map-group-track" class="map-group-track">default</span></span>
                    </div>
                    <div class="win-controls">
                        <span id="btn-toggle-lang" title="Toggle Language / 切换中英文">中</span>
                        <span id="btn-min-panel" class="win-btn" title="Minimize">_</span>
                        <span id="btn-close-panel" class="win-btn" title="Close">×</span>
                    </div>
                </div>
                <div id="panel-body" class="panel-body">
                    <div class="tabs">
                        <button id="btn-mode-layout" class="active">Layout</button>
                        <button id="btn-mode-zone">Zones</button>
                        <button id="btn-mode-settings">Set</button>
                    </div>
                    <div id="layout-tools" class="content">
						<div id="layout-header-row" class="row" style="margin-bottom: 3px;">
                            <select id="sel-radar" style="flex:1; min-width:0; height:22px;"></select>
                            <div style="display:flex; align-items:center; gap:2px; margin-left:auto; flex-shrink:0;">
                                <button id="btn-add-radar" class="success" title="Add Radar" style="width:22px; height:22px; padding:0; font-size:11px;">+</button>
                                <button id="btn-edit-radar" class="primary" title="Edit Radar Params" style="width:22px; height:22px; padding:0; font-size:11px;">✎</button>
                                <button id="btn-pause-radar" title="Pause Radar" style="width:22px; height:22px; padding:0; background:#4CAF50; color:white; border:none; border-radius:9999px; cursor:pointer; font-size:10px;">⏸</button>
                                <button id="btn-del-radar" class="danger" title="Del Radar" style="width:22px; height:22px; padding:0; font-size:11px;">-</button>
                            </div>
                        </div>
                        <div class="row" style="margin-bottom: 4px;">
                            <select id="sel-radar-zone-type" style="flex:1; min-width:0; height:22px;">
                                <option value="monitor_zones">🟨 Monitor</option>
                                <option value="hw_detect_zones">🟩 HW Detect</option>
                                <option value="hw_block_zones">🟥 HW Block</option>
                                <option value="hw_stay_zones">🟪 HW Stay</option>
                            </select>
                            <div style="display:flex; align-items:center; gap:2px; margin-left:auto; flex-shrink:0;">
                                <button id="btn-auto-block" class="primary" style="display:none; width:auto; padding:0 8px; height:22px; font-size:10px; font-weight:bold; background:#1976D2; color:white; border:none; border-radius:9999px; cursor:pointer;" title="Auto Learn Block Zones">🪄 Auto</button>
                                <button id="btn-zone-view-mode" type="button" class="view-chip" title="Zone View" style="width:22px; height:22px; padding:0; font-size:11px; border-radius:3px; cursor:pointer; background:rgba(128,128,128,0.15); border:1px solid rgba(128,128,128,0.3); color:var(--primary-text-color, #fff); display:inline-flex; align-items:center; justify-content:center;">🎯</button>
                                <button id="btn-edit-fov" class="warning" style="width:22px; height:22px; padding:0; font-size:11px;" title="Draw Region">✏️</button>
                                <button id="btn-radar-web" class="info" style="display:none; width:22px; height:22px; padding:0; font-size:11px;" title="访问雷达 Web 控制台">🔗</button>
                                <button id="btn-radar-ota" class="primary" style="display:none; position:relative; width:22px; height:22px; padding:0; font-size:11px;" title="尝试升级 RMM 硬件固件">☁️</button>
                            </div>
                        </div>
                        <div id="layout-scroll-area" class="scroll-area" style="display:flex; flex-direction:column; gap:3px;">
                            <div id="row-radar-offline-hint" class="rmm-offline-hint" style="display:none;">
                                <span id="hint-radar-offline-text"></span>
                            </div>
                            <div id="row-follow-zones" class="row" style="display:none; justify-content:space-between; align-items:center; margin-bottom:4px; padding:2px 4px; background:var(--card-background-color, rgba(128,128,128,0.06)); border:1px solid var(--divider-color, rgba(128,128,128,0.15)); border-radius:4px; box-sizing:border-box;">
                                <label class="chk-label" style="height:22px; padding:0 2px; font-size:11px; cursor:pointer;" title="${t('tip_follow_zones')}">
                                    <input type="checkbox" id="layout-follow-zones" style="margin-right:4px;">
                                    <span data-i18n="lbl_follow_zones">${t('lbl_follow_zones')}</span>
                                </label>
                                <div id="group-follow-chips" style="display:flex; align-items:center; gap:3px; opacity:0.35; pointer-events:none; transition:opacity 0.2s;">
                                    <button type="button" class="follow-chip active" id="chip-follow-detect" data-type="hw_detect_zones" title="${t('tip_follow_detect')}" style="height:19px; padding:0 5px; font-size:10px; border-radius:3px; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; border:1px solid #00e676; background:rgba(0,230,118,0.2); color:#00e676; font-weight:bold; box-sizing:border-box;">${t('chip_follow_detect')}</button>
                                    <button type="button" class="follow-chip" id="chip-follow-block" data-type="hw_block_zones" title="${t('tip_follow_block')}" style="height:19px; padding:0 5px; font-size:10px; border-radius:3px; cursor:pointer; display:none; align-items:center; justify-content:center; border:1px solid var(--divider-color, rgba(128,128,128,0.3)); background:rgba(128,128,128,0.08); color:var(--secondary-text-color, #888); box-sizing:border-box;">${t('chip_follow_block')}</button>
                                    <button type="button" class="follow-chip" id="chip-follow-stay" data-type="hw_stay_zones" title="${t('tip_follow_stay')}" style="height:19px; padding:0 5px; font-size:10px; border-radius:3px; cursor:pointer; display:none; align-items:center; justify-content:center; border:1px solid var(--divider-color, rgba(128,128,128,0.3)); background:rgba(128,128,128,0.08); color:var(--secondary-text-color, #888); box-sizing:border-box;">${t('chip_follow_stay')}</button>
                                </div>
                            </div>
                            <div id="layout-inner-params">
                                <div class="row">
                                    <label style="width:10px">X</label><input type="number" id="layout-x" step="1">
                                    <label style="width:10px">Y</label><input type="number" id="layout-y" step="1">
                                    <label style="width:20px">Rot</label><input type="number" id="layout-rot" step="1">
                                </div>
                                <div class="row" id="row-layout-sx">
                                    <label style="width:28px; white-space:nowrap;">ScX</label>
                                    <div class="slider-row">
                                        <button class="stepper" id="btn-sx-minus">-</button>
                                        <input type="range" id="layout-sx" min="1" max="20" step="0.1" class="slider">
                                        <button class="stepper" id="btn-sx-plus">+</button>
                                        <button class="calc-btn" id="btn-calc-ax" title="Calc X from Y">Ax</button>
                                    </div>
                                </div>
                                <div class="row" id="row-layout-sy">
                                    <label style="width:28px; white-space:nowrap;">ScY</label>
                                    <div class="slider-row">
                                        <button class="stepper" id="btn-sy-minus">-</button>
                                        <input type="range" id="layout-sy" min="1" max="20" step="0.1" class="slider">
                                        <button class="stepper" id="btn-sy-plus">+</button>
                                        <button class="calc-btn" id="btn-calc-ay" title="Calc Y from X">Ay</button>
                                    </div>
                                </div>
                                <div id="row-layout-3d-hint" class="rmm-3d-hint" style="display:none;">
                                    <span id="hint-layout-3d-text">${t('hint_layout_3d')}</span>
                                </div>
                                <div class="row" style="justify-content: space-between; align-items: center; gap: 3px;">
                                    <div style="display:flex; align-items: center; gap:3px; flex-shrink: 0;">
                                        <label class="chk-label" style="height:22px; box-sizing:border-box; padding:0 6px;"><input type="checkbox" id="layout-ceiling"><span>Ceiling</span></label>
                                        <label class="chk-label" style="height:22px; box-sizing:border-box; padding:0 6px;"><input type="checkbox" id="layout-mirror"><span>Mirror</span></label>
                                        <select id="layout-radar-type" style="width:38px; height:22px; box-sizing:border-box; border-radius:3px; padding:0 1px; font-size:10px; cursor:pointer;" title="Radar Dimension Type">
                                            <option value="1">2D</option>
                                            <option value="2">2.5D</option>
                                            <option value="3">3D</option>
                                        </select>
                                    </div>
                                    <div id="group-height" style="display:flex; align-items:center; height:22px; flex-shrink: 0; gap:2px;">
                                        <label style="width:auto; font-size:9px; color:#aaa; margin:0;" title="雷达安装高度 (米) / Radar Height (m)">H</label>
                                        <input type="number" id="layout-h" step="0.05" min="0.5" max="6.0" style="width:36px; height:22px; box-sizing:border-box; padding:0 1px; text-align:center; font-size:10px;" title="雷达安装高度 (米) / Radar Height (m)">
                                        <span style="font-size:9px; color:#777; margin-left:1px;">m</span>
                                    </div>
                                </div>
                                <div class="row" id="row-z-range" style="justify-content: space-between; align-items: center; gap: 3px; margin-top: 3px;">
                                    <div style="display:flex; align-items:center; gap:2px; flex-shrink:0;">
                                        <label style="width:auto; font-size:9px; color:#1976D2; font-weight:bold; margin:0;" title="感知高度范围 (Z-Axis Range)" data-i18n="lbl_z_range">Z-Range</label>
                                    </div>
                                    <div style="display:flex; align-items:center; gap:2px; flex-shrink:0;">
                                        <span style="font-size:9px; color:#888;">Min</span>
                                        <input type="number" id="layout-z-min" step="0.1" min="-6.0" max="6.0" value="-6.0" style="width:34px; height:22px; box-sizing:border-box; padding:0 1px; text-align:center; font-size:10px;" title="Z Min (m)">
                                        <span style="font-size:9px; color:#666;">~</span>
                                        <span style="font-size:9px; color:#888;">Max</span>
                                        <input type="number" id="layout-z-max" step="0.1" min="-6.0" max="6.0" value="6.0" style="width:34px; height:22px; box-sizing:border-box; padding:0 1px; text-align:center; font-size:10px;" title="Z Max (m)">
                                        <span style="font-size:9px; color:#777; margin-left:1px;">m</span>
                                    </div>
                                </div>
                                <div class="row" id="row-point-cloud" style="display:none; justify-content: flex-end; margin-top: 4px;">
                                    <label style="width:auto; text-align:right; color:#00e5ff; font-weight:bold; margin-right:4px;">3D Point Cloud</label>
                                    <input type="checkbox" id="chk-eng-mode" style="margin:0 2px 0 0; width:13px; height:13px; cursor:pointer;" title="Enable Hardware Point Cloud & WS Stream">
                                    <span style="font-size:9px; color:#888; margin-left:2px;">(High CPU)</span>
                                </div>
                                <div class="actions">
                                    <button id="btn-save-layout" class="primary">SAVE</button>
                                    <button id="btn-cancel-layout">Undo</button>
                                    <button id="btn-freeze" class="warning">Freeze</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="zone-tools" class="content hidden">
                        <div class="row" id="row-select-type">
                            <select id="sel-type" style="width:100%"></select>
                        </div>
                        <div class="row" id="row-zone-name">
                            <input type="text" id="in-name" placeholder="Name" style="flex:2;">
                            <label id="lbl-delay" style="width:auto; margin:0 2px; color:#aaa;">Dly</label>
                            <input type="number" id="in-delay" placeholder="0" style="width:30px; text-align:center;" title="Delay">
                        </div>
                        <div id="row-zone-z-range" class="row point-editor" style="display:none; align-items:center; gap:2px; flex-wrap:nowrap;">
                            <label style="width:auto; margin:0 1px; color:#1976D2; font-weight:bold; font-size:9.5px; flex-shrink:0;" title="Per-zone Height Range">Z</label>
                            <label class="chk-label" style="height:18px; padding:0 2px; font-size:9px; margin:0; flex-shrink:0; display:inline-flex; align-items:center; gap:2px;" title="Follow Global">
                                <input type="checkbox" id="chk-zone-custom-z" style="width:11px; height:11px; margin:0; cursor:pointer;">
                                <span id="lbl-zone-custom-z" style="font-size:9px; white-space:nowrap;">Global</span>
                            </label>
                            <div id="box-zone-z-inputs" style="display:none; flex:1; align-items:center; gap:2px; min-width:0;">
                                <input type="number" id="in-zone-z-min" step="0.1" min="-6.0" max="6.0" placeholder="Min" style="flex:1; width:30px; min-width:0; height:18px; text-align:center; font-size:9.5px; padding:0 1px;" title="Z Min (m)">
                                <span style="font-size:9px; color:#666; flex-shrink:0;">~</span>
                                <input type="number" id="in-zone-z-max" step="0.1" min="-6.0" max="6.0" placeholder="Max" style="flex:1; width:30px; min-width:0; height:18px; text-align:center; font-size:9.5px; padding:0 1px;" title="Z Max (m)">
                            </div>
                            <div id="box-zone-z-global" style="display:flex; flex:1; align-items:center; justify-content:center; font-size:9px; color:#888; font-family:monospace; background:rgba(255,255,255,0.05); border-radius:2px; height:18px; min-width:0;">
                                <span id="val-zone-z-global" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">🌐 Global</span>
                            </div>
                        </div>
                        <div id="pt-editor" class="row point-editor">
                            <label>Pt</label>
                            <input type="number" id="pt-x" step="0.1" placeholder="X">
                            <input type="number" id="pt-y" step="0.1" placeholder="Y">
                        </div>
                        <div class="actions">
                            <button id="btn-save" class="success">ADD NEW</button>
                            <button id="btn-undo">UNDO</button>
                            <button id="btn-cancel-edit">CANCEL</button>
                        </div>
                        <div class="actions">
                            <button id="btn-del-zone" class="danger" disabled>DEL</button>
                            <button id="btn-clear" class="danger">CLR ALL</button>
                        </div>
                    </div>
                    <div id="settings-tools" class="content hidden">
                        <div class="scroll-area" style="display:flex; flex-direction:column; gap:3px; margin-top:5px;">
                        <!-- ✨ [新增/修改]: 双轨全局标尺 + 3D 地面四点透视无损切换 UI -->
                        <div class="row" style="flex-direction: column; align-items: stretch; gap: 3px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
                                <label id="lbl-global-map-scale" style="text-align:left; color:#1976D2; font-weight:bold;">Global Map Scale</label>
                                <div class="rmm-seg-toggle">
                                    <button type="button" id="btn-proj-ortho" class="rmm-seg-btn active" title="${t('title_proj_ortho')}">${t('btn_proj_ortho')}</button>
                                    <button type="button" id="btn-proj-3d" class="rmm-seg-btn" title="${t('title_proj_3d')}">${t('btn_proj_3d')}</button>
                                </div>
                            </div>
                            <div id="box-calib-2d" style="display:flex; flex-direction:column; gap:2px;">
                                <div style="display:flex; gap: 4px; align-items:center;">
                                    <button id="btn-calib-map-x" style="flex:1; padding: 2px 6px; height:20px; font-size:9px; border-radius:9999px;">📏 Calibrate X</button>
                                    <span id="val-scale-x" style="width:70px; text-align:right; font-size:9px; color:#aaa;">X: Uncalib</span>
                                </div>
                                <div style="display:flex; gap: 4px; align-items:center;">
                                    <button id="btn-calib-map-y" style="flex:1; padding: 2px 6px; height:20px; font-size:9px; border-radius:9999px;">📏 Calibrate Y</button>
                                    <span id="val-scale-y" style="width:70px; text-align:right; font-size:9px; color:#aaa;">Y: Uncalib</span>
                                </div>
                            </div>
                            <div id="box-calib-3d" style="display:none; flex-direction:column; gap:3px;">
                                <div style="display:flex; gap: 4px; align-items:center;">
                                    <button type="button" id="btn-calib-map-3d" style="flex:1; padding: 2px 6px; height:20px; font-size:9px; border-radius:9999px;">📐 ${t('btn_calib_3d')}</button>
                                    <span id="val-scale-3d" style="width:78px; text-align:right; font-size:9px; color:#aaa; white-space:nowrap;">${t('scale_3d_uncalib')}</span>
                                </div>
                                <label class="chk-label" style="height:18px; justify-content:flex-start; padding:0 6px; gap:4px; align-self:flex-start;">
                                    <input type="checkbox" id="chk-show-3d-grid" style="width:11px; height:11px; margin:0; cursor:pointer;" checked>
                                    <span id="lbl-show-3d-grid" style="font-size:9px;">${t('lbl_show_3d_grid')}</span>
                                </label>
                            </div>
                        </div>
                        <div class="separator" style="margin: 2px 0;"></div>
                        <!-- ✨ [新增]: 全局面版透明度 (Panel Opacity) -->
                        <div class="row" title="Panel Opacity / 整个面板透明度 (Layout/Zones/Set)">
                            <label style="width:40px">Opacity</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-opac-minus">-</button>
                                <input type="range" id="set-opacity-range" min="0.2" max="1.0" step="0.05" class="slider">
                                <button class="stepper" id="btn-opac-plus">+</button>
                            </div>
                            <span id="val-opacity" style="width:30px; text-align:right">100%</span>
                        </div>
                        <!-- ✨ [新增]: 防区基准线宽调节 (Zone Stroke) -->
                        <div class="row" title="Zone Stroke / 防区线条基准粗细 (等比例联动缩放)">
                            <label style="width:40px">Stroke</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-stroke-minus">-</button>
                                <input type="range" id="set-stroke-range" min="0.2" max="2.0" step="0.1" class="slider">
                                <button class="stepper" id="btn-stroke-plus">+</button>
                            </div>
                            <span id="val-stroke" style="width:30px; text-align:right">0.8px</span>
                        </div>
                        <div class="row" title="Backend polling & calculation interval (seconds)">
                            <label style="width:40px">Interval</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-int-minus">-</button>
                                <input type="range" id="set-interval-range" min="0.1" max="2.0" step="0.1" class="slider">
                                <button class="stepper" id="btn-int-plus">+</button>
                            </div>
                            <span id="val-interval" style="width:30px; text-align:right">0.1s</span>
                        </div>
                        <div class="row">
                            <label style="width:40px">Merge</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-mrg-minus">-</button>
                                <input type="range" id="set-merge-range" min="0.1" max="2.0" step="0.1" class="slider">
                                <button class="stepper" id="btn-mrg-plus">+</button>
                            </div>
                            <span id="val-merge" style="width:30px; text-align:right">0.8m</span>
                        </div>
                        <!-- ✨ [新增]: 目标渲染引擎模式选择 -->
                        <div class="row" id="row-render-mode" style="padding-bottom: 3px;">
                            <label style="width:40px; text-align:right; color:#1976D2; font-weight:bold; margin-right:1px;" title="Target Rendering Engine">Engine</label>
                            <select id="sel-render-mode" style="flex:1; height:18px; font-size:9px; border-radius:3px; padding:0 2px; cursor:pointer;" title="Target Rendering Mode">
                                <option value="css">极速硬件加速（推荐）</option>
                                <option value="canvas">动效预测引擎</option>
                            </select>
                        </div>
                        <!-- ✨ [新增]: 航向箭头复选框 -->
                        <div class="row" id="row-heading" style="padding-bottom: 4px; margin-bottom: 4px;">
                            <label style="width:40px; text-align:right; color:#1976D2; font-weight:bold; margin-right:1px;">Arrow</label>
                            <input type="checkbox" id="chk-show-heading" style="margin:0 2px 0 0; width:13px; height:13px; cursor:pointer;" title="Show Movement Direction Arrow">
                            <label style="width:35px; text-align:right; color:#1976D2; font-weight:bold; margin-right:1px;">Trails</label>
                            <input type="checkbox" id="chk-show-trails" style="margin:0 2px 0 0; width:13px; height:13px; cursor:pointer;" title="Show Movement Trails">
                            <span style="font-size:9px; color:#888; flex:1; margin-left:2px;"></span>
                        </div>
                        <div class="row" style="justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 4px; margin-bottom: 4px;">
                            <div style="display:flex; align-items:center; gap:2px;">
                                <label style="width:40px">Color</label>
                                <div style="display:flex; align-items:center; background:rgba(10, 13, 18, var(--rmm-surface-alpha)); border:1px solid rgba(255,255,255,0.16); border-radius:3px; padding:1px; height:18px; box-sizing:border-box;">
                                    <input type="color" id="set-fused-color" style="width:14px; height:14px; cursor:pointer; padding:0; border:none; background:none;">
                                    <span id="val-fused-color" style="font-size:9px; padding:0 3px; color:#ccc; text-transform:uppercase;">#FFD700</span>
                                </div>
                            </div>
                            <div style="display:flex; align-items:center; gap:2px;">
                                <label style="width:25px; text-align:right;">Tgt H</label>
                                <div class="slider-row" style="flex:none; width:auto;">
                                    <button class="stepper" id="btn-tgt-minus">-</button>
                                    <input type="number" id="set-target-input" min="0" max="3.0" step="0.1" style="width:28px; text-align:center; padding:0;">
                                    <button class="stepper" id="btn-tgt-plus">+</button>
                                </div>
                                <span style="font-size:9px; color:#aaa; width:8px;">m</span>
                            </div>
                        </div>
                        <div class="row">
                            <label style="width:40px; text-align:right; color:#1976D2; font-weight:bold; margin-right:1px;">Track</label>
                            <input type="checkbox" id="chk-enable-tracking" style="margin:0 2px 0 0; width:13px; height:13px; cursor:pointer;" title="Continuous Tracking vs Simple Mode">
                            <span style="font-size:9px; color:#888; flex:1; margin-left:2px;">Target Tracking & Anti-Ghost</span>
                        </div>
                        <div class="row" id="row-labels" style="border-bottom: 1px solid #333; padding-bottom: 4px; margin-bottom: 4px;">
                            <label style="width:40px; text-align:right; color:#1976D2; font-weight:bold; margin-right:1px;">Labels</label>
                            <input type="checkbox" id="chk-show-labels" style="margin:0 2px 0 0; width:13px; height:13px; cursor:pointer;" title="Show Target IDs">
                            <span style="font-size:9px; color:#888; flex:1; margin-left:2px;">Show Target IDs</span>
                        </div>
                        <!-- ✨ [3D专属]: 跌倒智能预警配置 (两行式紧凑布局，彻底解决230px截断溢出) -->
                        <div id="row-fall-alert" style="display:none; flex-direction:column; border-bottom: 1px solid #333; padding-bottom: 4px; margin-bottom: 4px;">
                            <div class="row" style="margin-bottom: 3px; align-items:center;">
                                <label id="lbl-fall-alert-title" style="width:auto; text-align:left; color:#FF5252; font-weight:bold; margin-right:4px;" title="Fall Alert">🚨 Fall Alert</label>
                                <input type="checkbox" id="chk-fall-alert" style="margin:0 4px 0 0; width:13px; height:13px; cursor:pointer;" title="Enable Fall Alert">
                                <span id="lbl-fall-desc" style="font-size:9px; color:#888; flex:1; text-align:right;">3D Guard</span>
                            </div>
                            <div class="row" id="row-fall-params" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0;">
                                <div style="display:flex; align-items:center; gap:2px;">
                                    <label id="lbl-fall-h" style="width:auto; font-size:9px;" title="Fall Height Threshold">H</label>
                                    <div class="slider-row" style="flex:none; width:auto;">
                                        <button class="stepper" id="btn-fall-h-minus">-</button>
                                        <input type="number" id="set-fall-h-input" min="0.2" max="0.8" step="0.05" style="width:30px; text-align:center; padding:0;">
                                        <button class="stepper" id="btn-fall-h-plus">+</button>
                                    </div>
                                    <span style="font-size:9px; color:#aaa; width:8px;">m</span>
                                </div>
                                <div style="display:flex; align-items:center; gap:2px;">
                                    <label id="lbl-fall-dur" style="width:auto; font-size:9px;" title="Fall Confirmation Duration">Dly</label>
                                    <div class="slider-row" style="flex:none; width:auto;">
                                        <button class="stepper" id="btn-fall-dur-minus">-</button>
                                        <input type="number" id="set-fall-dur-input" min="1" max="30" step="1" style="width:26px; text-align:center; padding:0;">
                                        <button class="stepper" id="btn-fall-dur-plus">+</button>
                                    </div>
                                    <span style="font-size:9px; color:#aaa; width:8px;">s</span>
                                </div>
                            </div>
                        </div>
                        <div class="row" id="row-ema">
                            <label style="width:40px">Smooth</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-ema-minus">-</button>
                                <input type="range" id="set-ema-range" min="1" max="10" step="1" class="slider">
                                <button class="stepper" id="btn-ema-plus">+</button>
                            </div>
                            <span id="val-ema" style="width:30px; text-align:right">7 Lvl</span>
                        </div>
                        <div class="row" id="row-verify">
                            <label style="width:40px; display:flex; align-items:center; justify-content:flex-end; gap:2px; cursor:pointer;" title="Check: Allow spawning anywhere with delay. Uncheck: Strict Entrance only.">
                                <input type="checkbox" id="chk-enable-verify" style="margin:0; width:10px; height:10px;">
                                Verify
                            </label>
                            <div class="slider-row" id="wrap-verify">
                                <button class="stepper" id="btn-vfy-minus">-</button>
                                <input type="range" id="set-verify-range" min="0" max="5.0" step="0.5" class="slider">
                                <button class="stepper" id="btn-vfy-plus">+</button>
                            </div>
                            <span id="val-verify" style="width:30px; text-align:right">2.5s</span>
                        </div>
                        <div class="row" id="row-hbm">
                            <label style="width:40px" title="Hibernation TTL">Hbm_TTL</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-hbm-minus">-</button>
                                <input type="range" id="set-hbm-range" min="0" max="24" step="1" class="slider">
                                <button class="stepper" id="btn-hbm-plus">+</button>
                            </div>
                            <span id="val-hbm" style="width:30px; text-align:right">12h</span>
                        </div>
                        <div class="row" id="row-sh">
                            <label style="width:40px" title="Time to keep target alive in Stationary Zone">S_Hold</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-sh-minus">-</button>
                                <input type="range" id="set-sh-range" min="0" max="3600" step="30" class="slider">
                                <button class="stepper" id="btn-sh-plus">+</button>
                            </div>
                            <span id="val-sh" style="width:30px; text-align:right">300s</span>
                        </div>
                        <div class="row" id="row-mjb">
                            <label style="width:40px" title="Base spatial tolerance (Radar drift limit)">J_Base</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-mjb-minus">-</button>
                                <input type="range" id="set-mjb-range" min="0.1" max="5.0" step="0.1" class="slider">
                                <button class="stepper" id="btn-mjb-plus">+</button>
                            </div>
                            <span id="val-mjb" style="width:30px; text-align:right">1.5m</span>
                        </div>
                        <div class="row" id="row-mjs">
                            <label style="width:40px" title="Max human movement speed">J_Speed</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-mjs-minus">-</button>
                                <input type="range" id="set-mjs-range" min="0.5" max="10.0" step="0.5" class="slider">
                                <button class="stepper" id="btn-mjs-plus">+</button>
                            </div>
                            <span id="val-mjs" style="width:30px; text-align:right">2.5m/s</span>
                        </div>
                        <div class="row" id="row-ab-dur">
                            <label style="width:40px" title="Auto-Block Scan Duration (5-50s)">AB_Time</label>
                            <div class="slider-row">
                                <button class="stepper" id="btn-ab-minus">-</button>
                                <input type="range" id="set-ab-range" min="5" max="50" step="5" class="slider">
                                <button class="stepper" id="btn-ab-plus">+</button>
                            </div>
                            <span id="val-ab" style="width:30px; text-align:right">15s</span>
                        </div>
                        </div> <!-- ✨ 结束滚动区域 -->
                        <div class="separator" style="margin: 1px 0;"></div>
                        <div class="actions">
                            <button id="btn-backup" style="background:#1976D2; color:white;">Backup</button>
                            <button id="btn-restore" style="background:#F57F17; color:black;">Restore</button>
                            <button id="btn-reset" style="background:#7B1FA2; color:white;" title="Clear Tracking History">Clear Tracks</button>
                        </div>
                        <input type="file" id="file-upload" accept=".json" style="display:none">
                    </div>
                </div>
            </div>
        `;
        this.root.appendChild(div);
        const btnLang = div.querySelector('#btn-toggle-lang');
        if (btnLang) {
            btnLang.onclick = (e) => {
                e.stopPropagation();
                this.toggleLang(state, config);
            };
        }
        this.applyTranslations(state, config);
        const mgBadge = div.querySelector('#panel-map-group');
        if (mgBadge && typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(() => this.updateHeaderMapGroup(state, config));
            ro.observe(mgBadge);
        }
        requestAnimationFrame(() => this.updateHeaderMapGroup(state, config));
        const initOpac = (state && state.data && state.data.global_config && state.data.global_config.panel_opacity !== undefined)
            ? parseFloat(state.data.global_config.panel_opacity)
            : 1.0;
        this.applyPanelGlassOpacity(initOpac);
    }
    updateHeaderMapGroup(state, config) {
        const badge = this.root.getElementById('panel-map-group');
        const track = this.root.getElementById('panel-map-group-track');
        const header = this.root.getElementById('panel-header');
        if (!badge || !track) return;
        const mg = String((state && state.mapGroup) || (config && config.map_group) || 'default');
        if (track.textContent !== mg) {
            track.textContent = mg;
        }
        if (header) {
            header.title = `RMM — ${mg}`;
        }
        track.classList.remove('is-scrolling');
        const overflow = track.scrollWidth - badge.clientWidth;
        if (badge.clientWidth > 0 && overflow > 1) {
            const dist = overflow + 4;
            const dur = Math.max(4.5, (dist / 22) + 3.0);
            track.style.setProperty('--rmm-scroll-x', `-${dist}px`);
            track.style.setProperty('--rmm-marquee-dur', `${dur.toFixed(1)}s`);
            track.classList.add('is-scrolling');
        } else {
            track.style.removeProperty('--rmm-scroll-x');
            track.style.removeProperty('--rmm-marquee-dur');
        }
    }
    applyPanelGlassOpacity(rawVal) {
        const panelEl = this.root.getElementById('panel');
        if (!panelEl) return;
        const val = Math.max(0.2, Math.min(1.0, isNaN(rawVal) ? 1.0 : rawVal));
        const glassAlpha = (val * 0.56).toFixed(3);
        const headerAlpha = (val * 0.66).toFixed(3);
        const surfaceAlpha = (val * 0.42).toFixed(3);
        panelEl.style.opacity = '1';
        panelEl.style.setProperty('--rmm-glass-alpha', glassAlpha);
        panelEl.style.setProperty('--rmm-header-alpha', headerAlpha);
        panelEl.style.setProperty('--rmm-surface-alpha', surfaceAlpha);
    }
    updateStatus(state, config) {
        this.updateHeaderMapGroup(state, config);
        if (state && state.data && state.data.global_config) {
            const conf = state.data.global_config;
            const opacSlider = this.root.getElementById('set-opacity-range');
            const isLocked = this._opacityLockUntil && Date.now() < this._opacityLockUntil;
            if (!isLocked && conf.panel_opacity !== undefined && this.root.activeElement !== opacSlider) {
                this.applyPanelGlassOpacity(parseFloat(conf.panel_opacity));
            }
        }
        const rootEl = this.root.getElementById('root');
        if (rootEl) {
            rootEl.style.touchAction = state.editing ? 'none' : 'auto';
        }
        const editUI = this.root.getElementById('edit-ui');
        if (editUI) { if (state.editing) editUI.classList.add('show'); else editUI.classList.remove('show'); }
        const clickLayer = this.root.getElementById('click-layer');
        if (clickLayer) clickLayer.style.pointerEvents = state.editing ? 'auto' : 'none';
        const btnToggle = this.root.getElementById('btn-toggle-mode');
        if (btnToggle) {
            if (state.editing) { 
                btnToggle.innerText = "❌"; 
                btnToggle.classList.add('active'); 
                btnToggle.title = this.t('title_exit_edit', state);
            } else { 
                btnToggle.innerText = "⚙️"; 
                btnToggle.classList.remove('active'); 
                btnToggle.title = this.t('title_enter_edit', state);
            }
        }
        const btnCalibX = this.root.getElementById('btn-calib-map-x');
        const btnCalibY = this.root.getElementById('btn-calib-map-y');
        const btnCalib3d = this.root.getElementById('btn-calib-map-3d');
        if (btnCalibX) {
            btnCalibX.innerText = state.isCalibratingMap === 'X' ? `❌ ${this.t('btn_cancel_x', state)}` : `📏 ${this.t('btn_calib_x', state)}`;
            btnCalibX.className = state.isCalibratingMap === 'X' ? "danger" : "";
        }
        if (btnCalibY) {
            btnCalibY.innerText = state.isCalibratingMap === 'Y' ? `❌ ${this.t('btn_cancel_y', state)}` : `📏 ${this.t('btn_calib_y', state)}`;
            btnCalibY.className = state.isCalibratingMap === 'Y' ? "danger" : "";
        }
        if (btnCalib3d) {
            btnCalib3d.innerText = state.isCalibratingMap === '3D' ? `❌ ${this.t('btn_cancel_3d', state)}` : `📐 ${this.t('btn_calib_3d', state)}`;
            btnCalib3d.className = state.isCalibratingMap === '3D' ? "danger" : "";
        }
        this.updateProjectionModeUI(state);
        const rowFallEl = this.root.getElementById('row-fall-alert');
        if (rowFallEl) {
            let has3D = false;
            if (state && state.data) {
                for (const [rName, rConf] of Object.entries(state.data)) {
                    if (['global_zones', 'global_config', 'fused_targets'].includes(rName)) continue;
                    const caps = rConf.capabilities || {};
                    const layout = rConf.layout || {};
                    const rType = parseInt(layout.radar_type || caps.radar_type || 1);
                    if (rType === 3 || caps.z) {
                        has3D = true;
                        break;
                    }
                }
            }
            rowFallEl.style.display = has3D ? 'flex' : 'none';
        }
        const fallBanner = this.root.getElementById('fall-alert-banner');
        if (fallBanner) {
            const fusedList = state.directFusedTargets || state.fused_targets || [];
            const fallenTarget = fusedList.find(t => t.posture === 'fallen');
            const suspectedTarget = fusedList.find(t => t.posture === 'suspected_fall');
            if (fallenTarget) {
                fallBanner.style.display = 'flex';
                fallBanner.style.background = 'linear-gradient(135deg, rgba(230, 20, 50, 0.95), rgba(180, 0, 30, 0.95))';
                fallBanner.style.boxShadow = '0 4px 15px rgba(255, 0, 50, 0.5)';
                const h = (fallenTarget.abs_height !== undefined && fallenTarget.abs_height !== null) ? `${Number(fallenTarget.abs_height).toFixed(2)}m` : '';
                const tid = fallenTarget.id ? String(fallenTarget.id).replace('target_', '') : '1';
                const bannerText = this.isZh(state)
                    ? `🚨 跌倒警报！目标 (${tid}) 离地高度 ${h}`
                    : `🚨 Fall Alert! Target (${tid}) Height ${h}`;
                const textEl = this.root.getElementById('fall-banner-text');
                if (textEl) textEl.innerText = bannerText;
            } else if (suspectedTarget) {
                fallBanner.style.display = 'flex';
                fallBanner.style.background = 'linear-gradient(135deg, rgba(245, 124, 0, 0.95), rgba(200, 90, 0, 0.95))';
                fallBanner.style.boxShadow = '0 4px 15px rgba(255, 150, 0, 0.5)';
                const h = (suspectedTarget.abs_height !== undefined && suspectedTarget.abs_height !== null) ? `${Number(suspectedTarget.abs_height).toFixed(2)}m` : '';
                const tid = suspectedTarget.id ? String(suspectedTarget.id).replace('target_', '') : '1';
                const bannerText = this.isZh(state)
                    ? `⚠️ 疑似跌倒确认中... 目标 (${tid}) 离地高度 ${h}`
                    : `⚠️ Suspected Fall Confirming... Target (${tid}) Height ${h}`;
                const textEl = this.root.getElementById('fall-banner-text');
                if (textEl) textEl.innerText = bannerText;
            } else {
                fallBanner.style.display = 'none';
            }
        }
        const wsDot = this.root.getElementById('ws-status-dot');
        if (wsDot) {
            if (config && config.read_only) {
                wsDot.style.display = 'none';
            } else {
                wsDot.style.display = 'block';
                if (state.isConnected) {
                    wsDot.style.background = '#28a745';
                    wsDot.style.boxShadow = '0 0 5px #28a745';
                    wsDot.title = 'HA Connected';
                } else {
                    wsDot.style.background = '#dc3545';
                    wsDot.style.boxShadow = '0 0 5px #dc3545';
                    wsDot.title = 'HA Disconnected';
                }
            }
        }
        const lPanel = this.root.getElementById('layout-tools');
        const zPanel = this.root.getElementById('zone-tools');
        const sPanel = this.root.getElementById('settings-tools');
        const bLayout = this.root.getElementById('btn-mode-layout');
        const bZone = this.root.getElementById('btn-mode-zone');
        const bSet = this.root.getElementById('btn-mode-settings');
        const selType = this.root.getElementById('sel-type');
        const rowSelectType = this.root.getElementById('row-select-type'); 
        const show = (el) => { if(el) el.classList.remove('hidden'); };
        const hide = (el) => { if(el) el.classList.add('hidden'); };
        const active = (el, isActive) => { if(el) el.className = isActive ? 'active' : ''; };
        hide(lPanel); hide(zPanel); hide(sPanel);
        active(bLayout, false); active(bZone, false); active(bSet, false);
        if (state.editMode === 'layout') {
            show(lPanel);
            active(bLayout, true);
            const innerParams = this.root.getElementById('layout-inner-params');
            const layoutScroll = this.root.getElementById('layout-scroll-area');
            const btnFov = this.root.getElementById('btn-edit-fov');
            const btnWeb = this.root.getElementById('btn-radar-web');
            const btnOta = this.root.getElementById('btn-radar-ota');
            const selRadar = this.root.getElementById('sel-radar');
            const btnAdd = this.root.getElementById('btn-add-radar');
            const btnEdit = this.root.getElementById('btn-edit-radar');
            const btnPause = this.root.getElementById('btn-pause-radar');
            const btnDel = this.root.getElementById('btn-del-radar');
            if (state.fov_edit_mode) {
                if(layoutScroll) layoutScroll.style.display = 'none';
                if(innerParams) innerParams.style.display = 'none'; 
                show(zPanel); 
                if (rowSelectType) rowSelectType.style.display = 'none';
                if (selType) { 
                    const currentTypeStr = state.radar_zone_type === 'hw_block_zones' ? `🟥 ${this.t('zone_hw_block', state)}` : (state.radar_zone_type === 'hw_detect_zones' ? `🟩 ${this.t('zone_hw_detect', state)}` : (state.radar_zone_type === 'hw_stay_zones' ? `🟪 ${this.t('zone_hw_stay', state)}` : `🟨 ${this.t('zone_monitor', state)}`));
                    selType.innerHTML = `<option value="${state.radar_zone_type || 'monitor_zones'}">${currentTypeStr}</option>`; 
                    selType.value = state.radar_zone_type || 'monitor_zones'; 
                }
                if(btnFov) { btnFov.innerText = "✔"; btnFov.className = "success"; }
                if(btnWeb) btnWeb.disabled = true;
                if(btnOta) btnOta.disabled = true;
                if(selRadar) selRadar.disabled = true;
                if(btnAdd) btnAdd.disabled = true;
                if(btnEdit) btnEdit.disabled = true;
                if(btnPause) btnPause.disabled = true;
                if(btnDel) btnDel.disabled = true;
                const selRadarZoneType = this.root.getElementById('sel-radar-zone-type');
                if(selRadarZoneType) selRadarZoneType.disabled = true; 
                const btnZoneView = this.root.getElementById('btn-zone-view-mode');
                if(btnZoneView) btnZoneView.disabled = true;
            } else {
                if(layoutScroll) layoutScroll.style.display = 'flex';
                if(innerParams) innerParams.style.display = 'block';
                if(btnFov) { btnFov.innerText = "✏️"; btnFov.className = "warning"; }
                if(btnWeb) btnWeb.disabled = false;
                if(btnOta) btnOta.disabled = false;
                if(selRadar) selRadar.disabled = false;
                if(btnAdd) btnAdd.disabled = false;
                if(btnEdit) btnEdit.disabled = false;
                if(btnPause) btnPause.disabled = (!state.radar || state.radar === 'rd_default');
                if(btnDel) btnDel.disabled = false;
                const selRadarZoneType = this.root.getElementById('sel-radar-zone-type');
                if(selRadarZoneType) selRadarZoneType.disabled = false;
                const btnZoneView = this.root.getElementById('btn-zone-view-mode');
                if(btnZoneView) btnZoneView.disabled = false;
                this.updateZoneViewModeBtn(state);
            }
            const btnAutoBlock = this.root.getElementById('btn-auto-block');
            if (btnAutoBlock) {
                btnAutoBlock.style.display = (state.radar_zone_type === 'hw_block_zones' && !state.fov_edit_mode) ? 'inline-block' : 'none';
            }
            this.updateRadarActionButtons(state, state.hass);
        } else if (state.editMode === 'zone') {
            show(zPanel);
            active(bZone, true);
            if (rowSelectType) rowSelectType.style.display = 'flex';
            if (selType) {
                const targetHtml = `
                    <option value="include_zones">🟢 ${this.t('zone_include', state)}</option>
                    <option value="exclude_zones">🔴 ${this.t('zone_exclude', state)}</option>
                    <option value="entrance_zones">🟦 ${this.t('zone_entrance', state)}</option>
                    <option value="stationary_zones">🟪 ${this.t('zone_stationary', state)}</option>`;
                if (selType.dataset.lang !== this.getLang(state)) {
                    const prevVal = selType.value;
                    selType.innerHTML = targetHtml;
                    selType.dataset.lang = this.getLang(state);
                    selType.value = prevVal;
                }
                if (!['include_zones', 'exclude_zones', 'entrance_zones', 'stationary_zones'].includes(state.type)) {
                    selType.value = 'include_zones';
                } else {
                    selType.value = state.type;
                }
            }
        } else if (state.editMode === 'settings') {
            show(sPanel);
            active(bSet, true);
        }
        const inName = this.root.getElementById('in-name');
        const inDelay = this.root.getElementById('in-delay');
        const ptX = this.root.getElementById('pt-x');
        const ptY = this.root.getElementById('pt-y');
        const rowZRange = this.root.getElementById('row-zone-z-range');
        const isEditing = (state.editMode === 'zone' || (state.editMode === 'layout' && state.fov_edit_mode));
        const btnSave = this.root.getElementById('btn-save');
        const btnDel = this.root.getElementById('btn-del-zone');
        const getList = () => {
            if (state.editMode === 'layout') {
                if (!state.radar || !state.data[state.radar]) return [];
                const type = state.radar_zone_type || 'monitor_zones';
                if (!state.data[state.radar][type]) {
                    state.data[state.radar][type] = [];
                }
                return state.data[state.radar][type];
            } else {
                if (!state.data.global_zones) return [];
                if (!state.data.global_zones[state.type]) {
                    state.data.global_zones[state.type] = [];
                }
                return state.data.global_zones[state.type];
            }
        };
        const activeList = getList();
        const hasSwitchedZone = (this.lastRenderedIndex !== state.selectedIndex);
        const hasSwitchedPoint = (this.lastPointIdx !== state.selectedPointIndex);
        this.lastRenderedIndex = state.selectedIndex;
        this.lastPointIdx = state.selectedPointIndex;
        if (isEditing && state.selectedIndex !== null && activeList[state.selectedIndex]) {
            const z = activeList[state.selectedIndex];
            const isActiveName = (this.root.activeElement === inName);
            const forceUpdateName = hasSwitchedZone || hasSwitchedPoint || !isActiveName;
            if (inName && forceUpdateName) inName.value = z.name || '';
            const isActiveDelay = (this.root.activeElement === inDelay);
            const forceUpdateDelay = hasSwitchedZone || hasSwitchedPoint || !isActiveDelay;
            if (inDelay && forceUpdateDelay) {
                let def = (state.editMode === 'layout' && state.radar_zone_type === 'hw_stay_zones') ? 15 : 0;
                inDelay.value = (z.delay !== undefined && z.delay !== null) ? z.delay : def;
            }
            const ptEditor = this.root.getElementById('pt-editor');
            const chkCustomZ = this.root.getElementById('chk-zone-custom-z');
            const boxZInputs = this.root.getElementById('box-zone-z-inputs');
            const boxZGlobal = this.root.getElementById('box-zone-z-global');
            const valZGlobal = this.root.getElementById('val-zone-z-global');
            const inZMin = this.root.getElementById('in-zone-z-min');
            const inZMax = this.root.getElementById('in-zone-z-max');
            const isHwZoneType = (state.editMode === 'layout' && ['hw_detect_zones', 'hw_block_zones', 'hw_stay_zones'].includes(state.radar_zone_type));
            const curRadarData = (state.data && state.radar) ? state.data[state.radar] : null;
            const caps = curRadarData?.capabilities || {};
            const model = (caps.model || '').toUpperCase();
            const rType = (state.layoutChanges?.radar_type !== undefined) 
                ? state.layoutChanges.radar_type 
                : (curRadarData?.layout?.radar_type !== undefined ? curRadarData.layout.radar_type : caps.radar_type);
            const is3DRadar = !!(
                model.includes('LD6004') || 
                model.includes('LD6002') || 
                caps.has_z || 
                caps.z || 
                rType === 3 || 
                rType === '3' || 
                curRadarData?.type === 3 || 
                curRadarData?.type === '3'
            );
            const hasSelectedPoint = (state.selectedPointIndex !== null);
            if (isHwZoneType && is3DRadar) {
                if (hasSelectedPoint) {
                    if (rowZRange) rowZRange.style.display = 'none';
                    if (ptEditor) {
                        ptEditor.style.display = 'flex';
                        ptEditor.style.opacity = '1';
                        ptEditor.style.pointerEvents = 'auto';
                    }
                } else {
                    if (ptEditor) ptEditor.style.display = 'none';
                    if (rowZRange) {
                        rowZRange.style.display = 'flex';
                        rowZRange.style.opacity = '1';
                        rowZRange.style.pointerEvents = 'auto';
                    }
                    const isFollowGlobal = (z ? (z.custom_z !== true) : true);
                    if (chkCustomZ) chkCustomZ.checked = isFollowGlobal;
                    const lblCustomZ = this.root.getElementById('lbl-zone-custom-z');
                    if (lblCustomZ) {
                        lblCustomZ.style.display = 'inline';
                        lblCustomZ.innerText = this.t('lbl_zone_follow_global', state);
                    }
                    if (boxZInputs) boxZInputs.style.display = isFollowGlobal ? 'none' : 'flex';
                    if (boxZGlobal) boxZGlobal.style.display = isFollowGlobal ? 'flex' : 'none';
                    let gMin = -6.0, gMax = 6.0;
                    if (state.layoutChanges?.z_min !== undefined) gMin = parseFloat(state.layoutChanges.z_min);
                    else if (curRadarData?.layout?.z_min !== undefined) gMin = parseFloat(curRadarData.layout.z_min);
                    else if (curRadarData?.z_min !== undefined) gMin = parseFloat(curRadarData.z_min);
                    if (state.layoutChanges?.z_max !== undefined) gMax = parseFloat(state.layoutChanges.z_max);
                    else if (curRadarData?.layout?.z_max !== undefined) gMax = parseFloat(curRadarData.layout.z_max);
                    else if (curRadarData?.z_max !== undefined) gMax = parseFloat(curRadarData.z_max);
                    if (isNaN(gMin)) gMin = -6.0;
                    if (isNaN(gMax)) gMax = 6.0;
                    if (valZGlobal) valZGlobal.innerText = `🌐 [${gMin >= 0 ? '+' : ''}${gMin.toFixed(1)} ~ ${gMax >= 0 ? '+' : ''}${gMax.toFixed(1)}]m`;
                    if (inZMin && (hasSwitchedZone || this.root.activeElement !== inZMin)) {
                        inZMin.value = (z && z.z_min !== undefined) ? z.z_min : gMin;
                    }
                    if (inZMax && (hasSwitchedZone || this.root.activeElement !== inZMax)) {
                        inZMax.value = (z && z.z_max !== undefined) ? z.z_max : gMax;
                    }
                }
            } else {
                if (rowZRange) rowZRange.style.display = 'none';
                if (ptEditor) {
                    ptEditor.style.display = 'flex';
                    ptEditor.style.opacity = '1';
                    ptEditor.style.pointerEvents = 'auto';
                }
            }
            if (state.selectedPointIndex !== null && ptX && ptY) {
                const pts = Array.isArray(z) ? z : z.points;
                const p = pts[state.selectedPointIndex];
                if (p) {
                    const forceUpdatePtX = hasSwitchedZone || hasSwitchedPoint || (this.root.activeElement !== ptX);
                    if (forceUpdatePtX) ptX.value = p[0].toFixed(1);
                    const forceUpdatePtY = hasSwitchedZone || hasSwitchedPoint || (this.root.activeElement !== ptY);
                    if (forceUpdatePtY) ptY.value = p[1].toFixed(1);
                }
            } else {
                if(ptX) ptX.value = '';
                if(ptY) ptY.value = '';
            }
            if(btnSave) {
                if(state.points.length > 0 || state.isAddingNew) {
                    btnSave.innerText = this.t('btn_finish', state);
                    btnSave.className = "primary";
                } else if (state.hasUnsavedChanges) {
                    btnSave.innerText = this.t('btn_update', state);
                    btnSave.className = "warning";
                } else {
                    btnSave.innerText = this.t('btn_add_new', state);
                    btnSave.className = "success";
                }
            }
            if(btnDel) btnDel.disabled = false;
        } else {
            if(btnSave) {
                if(state.points.length > 0 || state.isAddingNew) {
                    btnSave.innerText = this.t('btn_finish', state);
                    btnSave.className = "primary";
                } else {
                    btnSave.innerText = this.t('btn_add_new', state);
                    btnSave.className = "success";
                }
            }
            if(btnDel) btnDel.disabled = true;
            const isAdding = state.isAddingNew || state.points.length > 0;
            if (!isAdding) {
                if (inName) inName.value = '';
                if (inDelay) {
                    if (state.editMode === 'layout' && state.radar_zone_type === 'hw_stay_zones') {
                        inDelay.value = '15';
                    } else {
                        inDelay.value = '';
                    }
                }
            }
            if (ptX) ptX.value = '';
            if (ptY) ptY.value = '';
            const rowZRangeSafe = rowZRange || (this.root ? this.root.getElementById('row-zone-z-range') : null);
            if (rowZRangeSafe) rowZRangeSafe.style.display = 'none';
            const ptEditor = this.root.getElementById('pt-editor');
            if (ptEditor) {
                ptEditor.style.display = 'flex';
                ptEditor.style.opacity = isAdding ? '1' : '0.3';
                ptEditor.style.pointerEvents = isAdding ? 'auto' : 'none';
            }
        }
        const btnFreeze = this.root.getElementById('btn-freeze');
        if (btnFreeze) {
            if (state.calibration && state.calibration.active) {
                btnFreeze.innerText = this.isZh(state) ? "🎯 点击实际位置" : "🎯 Click Real"; 
                btnFreeze.style.background = "#d32f2f"; 
                btnFreeze.style.color = "white";
                this.root.querySelectorAll('#layout-tools input').forEach(el => el.disabled = true);
            } else {
                btnFreeze.innerText = this.t('btn_freeze', state); 
                btnFreeze.style.background = "#F57F17"; 
                btnFreeze.style.color = "black";
                this.root.querySelectorAll('#layout-tools input').forEach(el => {
                    if (el.id === 'layout-ceiling') return; 
                    el.disabled = false;
                });
            }
        }
        if (inDelay) {
            let disableDelay = false;
            if (state.fov_edit_mode) {
                if (state.radar_zone_type !== 'hw_stay_zones') {
                    disableDelay = true;
                }
            } else {
                if (state.type === 'exclude_zones' || state.type === 'entrance_zones' || state.type === 'monitor_zones') {
                    disableDelay = true;
                }
            }
            if (disableDelay) { 
                inDelay.disabled = true; 
                inDelay.style.opacity = 0.3; 
                inDelay.value = ''; 
            } else { 
                inDelay.disabled = false; 
                inDelay.style.opacity = 1.0; 
            }
        }
    }
    updateSettingsInputs(state) {
        if (!state || !state.data) return;
        const conf = state.data.global_config || {};
        const saveConfigBypass = (key, val) => {
            if (!state.hass) return;
            const rootHost = this.root.host;
            if (rootHost && rootHost.fullRawData) {
                let fullData = JSON.parse(JSON.stringify(rootHost.fullRawData));
                let mg = state.mapGroup || "default";
                if (!fullData.maps) fullData.maps = {};
                if (!fullData.maps[mg]) fullData.maps[mg] = {};
                if (!fullData.maps[mg].config) fullData.maps[mg].config = {};
                fullData.maps[mg].config[key] = val;
                state.hass.callService('radar_map_manager', 'import_config', { config_json: JSON.stringify(fullData) });
            } else {
                const payload = { map_group: state.mapGroup || "default" };
                payload[key] = val;
                state.hass.callService('radar_map_manager', 'update_map_config', payload);
            }
            if (key === 'fall_threshold_h' || key === 'fall_duration') {
                if (state && state.data && state.hass) {
                    for (const [rName, rConf] of Object.entries(state.data)) {
                        if (['global_zones', 'global_config', 'fused_targets'].includes(rName)) continue;
                        const caps = rConf.capabilities || {};
                        const layout = rConf.layout || {};
                        const rType = parseInt(layout.radar_type || caps.radar_type || 1);
                        if (rType === 3 || caps.z) {
                            const safe_r = rName.toLowerCase().replace(/[\s-]/g, '_');
                            let targetEntity = (key === 'fall_threshold_h') ? `number.${safe_r}_fall_height` : `number.${safe_r}_fall_duration`;
                            if (state.hass && !state.hass.states[targetEntity]) {
                                const alt = (key === 'fall_threshold_h') ? `number.${safe_r}_fall_height_threshold` : `number.${safe_r}_fall_confirmation_delay`;
                                if (state.hass.states[alt]) targetEntity = alt;
                            }
                            if (state.hass.states[targetEntity]) {
                                state.hass.callService('number', 'set_value', {
                                    entity_id: targetEntity,
                                    value: val
                                });
                            }
                        }
                    }
                }
            }
        };
        const bindControl = (sliderId, labelId, btnMinusId, btnPlusId, configKey, defVal, unit, onChanged) => {
            const slider = this.root.getElementById(sliderId);
            const lbl = this.root.getElementById(labelId);
            const btnMinus = this.root.getElementById(btnMinusId);
            const btnPlus = this.root.getElementById(btnPlusId);
            if (!slider) return;
            const step = parseFloat(slider.step) || 0.1;
            const decimals = (step < 0.1) ? 2 : ((step < 1) ? 1 : 0);
            let val = (conf[configKey] !== undefined) ? parseFloat(conf[configKey]) : defVal;
            if (this.root.activeElement !== slider) {
                slider.value = val;
                if (lbl) lbl.innerText = val.toFixed(decimals) + unit;
            }
            const updateAndSave = (newValue) => {
                newValue = parseFloat(newValue.toFixed(decimals));
                slider.value = newValue;
                if (lbl) lbl.innerText = newValue.toFixed(decimals) + unit;
                if (!state.data.global_config) state.data.global_config = {};
                state.data.global_config[configKey] = newValue;
                saveConfigBypass(configKey, newValue);
                if (onChanged) onChanged(newValue);
            };
            if (btnMinus) btnMinus.onclick = () => updateAndSave(parseFloat(slider.value) - step);
            if (btnPlus) btnPlus.onclick = () => updateAndSave(parseFloat(slider.value) + step);
            slider.onchange = (e) => updateAndSave(parseFloat(e.target.value));
            slider.oninput = (e) => {
                const tempVal = parseFloat(parseFloat(e.target.value).toFixed(decimals));
                if (lbl) lbl.innerText = tempVal.toFixed(decimals) + unit;
                if (!state.data.global_config) state.data.global_config = {};
                state.data.global_config[configKey] = tempVal;
                if (onChanged) onChanged(tempVal);
            };
        };
        const sliderOpac = this.root.getElementById('set-opacity-range');
        const lblOpac = this.root.getElementById('val-opacity');
        const btnOpacMinus = this.root.getElementById('btn-opac-minus');
        const btnOpacPlus = this.root.getElementById('btn-opac-plus');
        if (sliderOpac) {
            let opacVal = (conf.panel_opacity !== undefined) ? parseFloat(conf.panel_opacity) : 1.0;
            opacVal = Math.max(0.2, Math.min(1.0, opacVal));
            if (this.root.activeElement !== sliderOpac) {
                sliderOpac.value = opacVal;
                if (lblOpac) lblOpac.innerText = `${Math.round(opacVal * 100)}%`;
            }
            this.applyPanelGlassOpacity(opacVal);
            const applyOpacity = (val, save = false) => {
                val = Math.max(0.2, Math.min(1.0, parseFloat(val.toFixed(2))));
                sliderOpac.value = val;
                if (lblOpac) lblOpac.innerText = `${Math.round(val * 100)}%`;
                this.applyPanelGlassOpacity(val);
                if (!state.data.global_config) state.data.global_config = {};
                state.data.global_config.panel_opacity = val;
                if (save) {
                    this._opacityLockUntil = Date.now() + 800;
                    const host = this.root.host;
                    const mg = state.mapGroup || 'default';
                    if (host && host.fullRawData && host.fullRawData.maps && host.fullRawData.maps[mg]) {
                        if (!host.fullRawData.maps[mg].config) host.fullRawData.maps[mg].config = {};
                        host.fullRawData.maps[mg].config.panel_opacity = val;
                    }
                    saveConfigBypass('panel_opacity', val);
                }
            };
            sliderOpac.oninput = (e) => {
                this._opacityLockUntil = Date.now() + 800;
                const tempVal = parseFloat(e.target.value);
                if (lblOpac) lblOpac.innerText = `${Math.round(tempVal * 100)}%`;
                this.applyPanelGlassOpacity(tempVal);
                if (!state.data.global_config) state.data.global_config = {};
                state.data.global_config.panel_opacity = tempVal;
            };
            sliderOpac.onchange = (e) => {
                applyOpacity(parseFloat(e.target.value), true);
            };
            if (btnOpacMinus) {
                btnOpacMinus.onclick = () => {
                    let cur = parseFloat(sliderOpac.value) - 0.05;
                    applyOpacity(cur, true);
                };
            }
            if (btnOpacPlus) {
                btnOpacPlus.onclick = () => {
                    let cur = parseFloat(sliderOpac.value) + 0.05;
                    applyOpacity(cur, true);
                };
            }
        }
        bindControl('set-interval-range', 'val-interval', 'btn-int-minus', 'btn-int-plus', 'update_interval', 0.1, 's');
        bindControl('set-ema-range', 'val-ema', 'btn-ema-minus', 'btn-ema-plus', 'ema_smoothing_level', 7, ' Lvl');
        bindControl('set-merge-range', 'val-merge', 'btn-mrg-minus', 'btn-mrg-plus', 'merge_distance', 0.8, 'm');
        bindControl('set-stroke-range', 'val-stroke', 'btn-stroke-minus', 'btn-stroke-plus', 'zone_stroke', 0.8, 'px', () => {
            if (this.root.host && this.root.host.renderer) {
                this.root.host.renderer.draw(state, this.root.host.config, this.root.host.state?.hass || state.hass);
            }
        });
        const selRenderMode = this.root.getElementById('sel-render-mode');
        if (selRenderMode) {
            let curMode = conf.target_render_mode || 'css';
            if (this.root.activeElement !== selRenderMode) selRenderMode.value = curMode;
            selRenderMode.onchange = (e) => {
                const newMode = e.target.value;
                saveConfigBypass('target_render_mode', newMode);
                if (this.root.host && this.root.host.renderer) {
                    this.root.host.renderer.draw(state, this.root.host.config, this.root.host.state.hass);
                }
            };
        }
        const chkHeading = this.root.getElementById('chk-show-heading');
        if (chkHeading) {
            let isShowHeading = (conf.show_heading !== undefined) ? conf.show_heading : true;
            if (this.root.activeElement !== chkHeading) chkHeading.checked = isShowHeading;
            chkHeading.onchange = (e) => saveConfigBypass('show_heading', e.target.checked);
        }
        bindControl('set-verify-range', 'val-verify', 'btn-vfy-minus', 'btn-vfy-plus', 'verify_delay', 2.5, 's');
        bindControl('set-hbm-range', 'val-hbm', 'btn-hbm-minus', 'btn-hbm-plus', 'hibernation_ttl', 12.0, 'h');
        bindControl('set-target-input', null, 'btn-tgt-minus', 'btn-tgt-plus', 'target_height', 1.5, '');
        bindControl('set-mjb-range', 'val-mjb', 'btn-mjb-minus', 'btn-mjb-plus', 'max_jump_base', 1.5, 'm');
        bindControl('set-mjs-range', 'val-mjs', 'btn-mjs-minus', 'btn-mjs-plus', 'max_jump_speed', 2.5, 'm/s');
        bindControl('set-sh-range', 'val-sh', 'btn-sh-minus', 'btn-sh-plus', 'stationary_max_hold', 300, 's');
        bindControl('set-ab-range', 'val-ab', 'btn-ab-minus', 'btn-ab-plus', 'auto_block_duration', 15, 's');
        bindControl('set-fall-h-input', null, 'btn-fall-h-minus', 'btn-fall-h-plus', 'fall_threshold_h', 0.40, '');
        bindControl('set-fall-dur-input', null, 'btn-fall-dur-minus', 'btn-fall-dur-plus', 'fall_duration', 5.0, '');
        const chkFallAlert = this.root.getElementById('chk-fall-alert');
        const rowFallParams = this.root.getElementById('row-fall-params');
        if (chkFallAlert) {
            let isFallEn = (conf.fall_alert_enabled !== undefined) ? conf.fall_alert_enabled : true;
            if (this.root.activeElement !== chkFallAlert) chkFallAlert.checked = isFallEn;
            if (rowFallParams) rowFallParams.style.display = isFallEn ? 'flex' : 'none';
            chkFallAlert.onchange = (e) => {
                const checked = e.target.checked;
                if (rowFallParams) rowFallParams.style.display = checked ? 'flex' : 'none';
                saveConfigBypass('fall_alert_enabled', checked);
            };
        }
        const chkTrack = this.root.getElementById('chk-enable-tracking');
        if (chkTrack) {
            let isTrackEn = (conf.enable_tracking !== undefined) ? conf.enable_tracking : true;
            if (this.root.activeElement !== chkTrack) chkTrack.checked = isTrackEn;
            const updateTrackState = () => {
                const op = chkTrack.checked ? '1' : '0.3';
                const ptr = chkTrack.checked ? 'auto' : 'none';
                ['row-ema', 'row-verify', 'row-hbm', 'row-sh', 'row-mjb', 'row-mjs', 'row-ab-dur'].forEach(id => {
                    const el = this.root.getElementById(id);
                    if(el) { el.style.opacity = op; el.style.pointerEvents = ptr; }
                });
            };
            updateTrackState();
            chkTrack.onchange = (e) => {
                updateTrackState();
                saveConfigBypass('enable_tracking', e.target.checked);
            };
        }
        const chkLabels = this.root.getElementById('chk-show-labels');
        if (chkLabels) {
            let isShowLabels = (conf.show_labels !== undefined) ? conf.show_labels : false;
            if (this.root.activeElement !== chkLabels) chkLabels.checked = isShowLabels;
            chkLabels.onchange = (e) => saveConfigBypass('show_labels', e.target.checked);
        }
        const chkTrails = this.root.getElementById('chk-show-trails');
        if (chkTrails) {
            let isShowTrails = (conf.show_trails !== undefined) ? conf.show_trails : true;
            if (this.root.activeElement !== chkTrails) chkTrails.checked = isShowTrails;
            chkTrails.onchange = (e) => saveConfigBypass('show_trails', e.target.checked);
        }
        const chkPc = this.root.getElementById('chk-show-pointcloud');
        if (chkPc) {
            let isShowPc = (conf.show_pointcloud !== undefined) ? conf.show_pointcloud : true;
            if (this.root.activeElement !== chkPc) chkPc.checked = isShowPc;
            chkPc.onchange = (e) => saveConfigBypass('show_pointcloud', e.target.checked);
        }
        const chkVerify = this.root.getElementById('chk-enable-verify');
        if (chkVerify) {
            let isEnabled = (conf.enable_verify_rule !== undefined) ? conf.enable_verify_rule : true;
            if (this.root.activeElement !== chkVerify) chkVerify.checked = isEnabled;
            const updateVfyState = () => {
                const op = chkVerify.checked ? '1' : '0.3';
                const dis = !chkVerify.checked;
                const els = ['wrap-verify', 'val-verify'];
                els.forEach(id => { const el = this.root.getElementById(id); if(el) el.style.opacity = op; });
                const btns = ['set-verify-range', 'btn-vfy-minus', 'btn-vfy-plus'];
                btns.forEach(id => { const el = this.root.getElementById(id); if(el) el.disabled = dis; });
            };
            updateVfyState();
            chkVerify.onchange = (e) => {
                updateVfyState();
                saveConfigBypass('enable_verify_rule', e.target.checked);
            };
        }
        this.updateProjectionModeUI(state);
        const elScaleX = this.root.getElementById('val-scale-x');
        const elScaleY = this.root.getElementById('val-scale-y');
        const hasX = conf.map_scale_x !== undefined;
        const hasY = conf.map_scale_y !== undefined;
        const isZh = this.isZh(state);
        const txtMissX = isZh ? "⚠️缺X!" : "⚠️Miss X!";
        const txtMissY = isZh ? "⚠️缺Y!" : "⚠️Miss Y!";
        const txtUncalib = isZh ? "⚠️未标定(退回均值)" : "⚠️Uncalib(Fallback)";
        if (elScaleX) {
            if (hasX && hasY) { 
                elScaleX.innerText = `1m = ${conf.map_scale_x.toFixed(2)}%`; 
                elScaleX.style.color = '#ccc'; 
            } else if (hasX && !hasY) { 
                elScaleX.innerText = `${txtMissY} 1m=${conf.map_scale_x.toFixed(2)}%`; 
                elScaleX.style.color = '#FF9800'; 
            } else { 
                elScaleX.innerText = txtUncalib; 
                elScaleX.style.color = '#ff5252'; 
            }
        }
        if (elScaleY) {
            if (hasY && hasX) { 
                elScaleY.innerText = `1m = ${conf.map_scale_y.toFixed(2)}%`; 
                elScaleY.style.color = '#ccc'; 
            } else if (hasY && !hasX) { 
                elScaleY.innerText = `${txtMissX} 1m=${conf.map_scale_y.toFixed(2)}%`; 
                elScaleY.style.color = '#FF9800'; 
            } else { 
                elScaleY.innerText = txtUncalib; 
                elScaleY.style.color = '#ff5252'; 
            }
        }
        const colorInput = this.root.getElementById('set-fused-color');
        const colorLabel = this.root.getElementById('val-fused-color');
        if (colorInput) {
            const curColor = conf.fused_color || '#FFD700';
            if (this.root.activeElement !== colorInput) {
                colorInput.value = curColor;
            }
                if (colorLabel) colorLabel.innerText = curColor.toUpperCase();
            colorInput.onchange = (e) => {
                const newColor = e.target.value;
                    if(colorLabel) colorLabel.innerText = newColor.toUpperCase();
                saveConfigBypass('fused_color', newColor);
            };
        }
        const btnReset = this.root.getElementById('btn-reset');
        if (btnReset) {
            btnReset.onclick = () => {
                const isZh = this.isZh(state);
                const confirmMsg = isZh 
                    ? "确定重置目标跟踪并重新编号吗？(Clear Tracking History)" 
                    : "Are you sure you want to clear tracking history and reassign target IDs?";
                if (confirm(confirmMsg)) {
                    if (state.hass) {
                        state.hass.callService('radar_map_manager', 'reset_tracking_history', {});
                    }
                }
            };
        }
    }
    updateProjectionModeUI(state) {
        const conf = (state && state.data && state.data.global_config) || {};
        const is3dSelected = (conf.projection_mode === 'perspective_3d');
        const btnOrtho = this.root.getElementById('btn-proj-ortho');
        const btn3d = this.root.getElementById('btn-proj-3d');
        const box2d = this.root.getElementById('box-calib-2d');
        const box3d = this.root.getElementById('box-calib-3d');
        const val3d = this.root.getElementById('val-scale-3d');
        const chkGrid = this.root.getElementById('chk-show-3d-grid');
        if (btnOrtho) btnOrtho.classList.toggle('active', !is3dSelected);
        if (btn3d) btn3d.classList.toggle('active', is3dSelected);
        if (box2d) box2d.style.display = is3dSelected ? 'none' : 'flex';
        if (box3d) box3d.style.display = is3dSelected ? 'flex' : 'none';
        if (chkGrid && this.root.activeElement !== chkGrid) {
            chkGrid.checked = (conf.show_3d_grid !== false);
        }
        if (val3d) {
            const math = this.root.host && this.root.host.math;
            const hom = math && math.getMapHomography ? math.getMapHomography(conf) : { active: false };
            if (hom.active) {
                val3d.innerText = `${Number(hom.width_m).toFixed(1)}m × ${Number(hom.length_m).toFixed(1)}m`;
                val3d.style.color = '#8fd3ff';
            } else {
                val3d.innerText = this.t('scale_3d_uncalib', state);
                val3d.style.color = '#FF9800';
            }
        }
    }
    updateLayoutInputs(state, hass) {
        if (!state.radar) return;
        const rName = state.radar;
        const globalConfig = (state.data && state.data.global_config) || {};
        const math = this.root.host && this.root.host.math;
        const is3dActive = !!(math && math.getMapHomography && math.getMapHomography(globalConfig).active);
        const rowSx = this.root.getElementById('row-layout-sx');
        const rowSy = this.root.getElementById('row-layout-sy');
        const row3dHint = this.root.getElementById('row-layout-3d-hint');
        if (rowSx) rowSx.style.display = is3dActive ? 'none' : 'flex';
        if (rowSy) rowSy.style.display = is3dActive ? 'none' : 'flex';
        if (row3dHint) row3dHint.style.display = is3dActive ? 'block' : 'none';
        const getVal = (key) => {
            if (state.layoutChanges && state.layoutChanges[key] !== undefined) return state.layoutChanges[key];
            const radarData = (state.data && state.data[rName]) || {};
            const layout = radarData.layout || {};
            const layout3d = radarData.layout_3d || {};
            if (is3dActive && (key === 'origin_x' || key === 'origin_y' || key === 'rotation')) {
                if (layout3d[key] !== undefined) return layout3d[key];
            }
            if (layout[key] !== undefined) return layout[key];
            if (key === 'mount_height') return 1.5;
            if (key.startsWith('scale')) return 5;
            if (key === 'rotation') return 0;
            return 50; 
        };
        const setVal = (id, val) => { 
            const el = this.root.getElementById(id); 
            if (el && this.root.activeElement !== el) { 
                if (el.type === 'checkbox') el.checked = !!val; 
                else el.value = val; 
            } 
        };
        setVal('layout-x', getVal('origin_x'));
        setVal('layout-y', getVal('origin_y'));
        setVal('layout-sx', getVal('scale_x'));
        setVal('layout-sy', getVal('scale_y'));
        setVal('layout-rot', getVal('rotation'));
        let mir = false;
        if (state.layoutChanges?.mirror_x !== undefined) mir = state.layoutChanges.mirror_x;
        else if (state.data[rName]?.layout?.mirror_x !== undefined) mir = state.data[rName].layout.mirror_x;
        setVal('layout-mirror', mir);
        let rType = 1;
        const caps = (state.data[rName] && state.data[rName].capabilities) || {};
        if (state.layoutChanges?.radar_type !== undefined) rType = state.layoutChanges.radar_type;
        else if (state.data[rName]?.layout?.radar_type !== undefined) rType = state.data[rName].layout.radar_type;
        else if (caps.radar_type !== undefined) rType = caps.radar_type;
        else if (state.data[rName]?.layout?.enable_3d) rType = 1; 
        setVal('layout-radar-type', rType);
        const cbCeiling = this.root.getElementById('layout-ceiling');
        if (cbCeiling) {
            const caps = (state.data[rName] && state.data[rName].capabilities) || {};
                if (cbCeiling.disabled) cbCeiling.disabled = false;
                cbCeiling.title = "勾选后切换为顶装模式 (非专属设备仅影响前端3D投影)";
                if (cbCeiling.parentElement) cbCeiling.parentElement.style.opacity = "1";
                cbCeiling.style.cursor = "pointer";
                let finalChecked = false;
                if (state.data[rName]?.layout?.ceiling_mount !== undefined) {
                    finalChecked = state.data[rName].layout.ceiling_mount; 
                }
                if (caps.current_mount !== undefined) {
                    finalChecked = (caps.current_mount === 'ceiling'); 
                }
                let safeName = rName.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
                let entId = `select.${safeName}_install_mode`;
                if (hass && !hass.states[entId]) {
                    const found = Object.keys(hass.states).find(k => k.startsWith(`select.${safeName}`) && k.includes('install_mode'));
                    if (found) entId = found;
                }
                if (hass && hass.states[entId]) {
                    finalChecked = (hass.states[entId].state.toLowerCase() === 'ceiling');
                }
                if (state.layoutChanges && state.layoutChanges.ceiling_mount !== undefined) {
                    finalChecked = state.layoutChanges.ceiling_mount; 
                }
                if (cbCeiling.checked !== finalChecked) {
                    cbCeiling.checked = finalChecked;
                }
        }
        let hVal = state.data[rName]?.layout?.mount_height !== undefined 
            ? parseFloat(state.data[rName].layout.mount_height) : 2.2;
        let safeNameH = rName.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
        let hEntId = null;
        const candidatesH = [
            `number.${safeNameH}_install_height`,
            `number.${safeNameH}_radar_height`,
            `number.${safeNameH}_mount_height`
        ];
        if (hass) {
            for (const c of candidatesH) {
                if (hass.states[c]) { hEntId = c; break; }
            }
            if (!hEntId) {
                const found = Object.keys(hass.states).find(k => 
                    k.startsWith(`number.${safeNameH}`) && 
                    !k.includes('fall') && 
                    (k.includes('install_height') || k.includes('radar_height') || k.includes('mount_height'))
                );
                if (found) hEntId = found;
            }
        }
        if (hEntId && hass && hass.states[hEntId] && hass.states[hEntId].state !== 'unavailable' && hass.states[hEntId].state !== 'unknown') {
            const parsedH = parseFloat(hass.states[hEntId].state);
            if (!isNaN(parsedH)) hVal = parsedH;
        }
        if (state.layoutChanges && state.layoutChanges.mount_height !== undefined) {
            hVal = parseFloat(state.layoutChanges.mount_height);
        }
        setVal('layout-h', isNaN(hVal) ? 2.2 : hVal);
        const rowZR = this.root.getElementById('row-z-range');
        const inZMin = this.root.getElementById('layout-z-min');
        const inZMax = this.root.getElementById('layout-z-max');
        if (rowZR && rName) {
            const is3DSupported = (caps.model === 'LD6002B' || caps.model === 'LD6004' || state.data[rName]?.layout?.radar_type === 3);
            rowZR.style.display = is3DSupported ? 'flex' : 'none';
            let zMinVal = state.data[rName]?.layout?.z_min !== undefined ? parseFloat(state.data[rName].layout.z_min) : -6.0;
            let zMaxVal = state.data[rName]?.layout?.z_max !== undefined ? parseFloat(state.data[rName].layout.z_max) : 6.0;
            if (state.layoutChanges && state.layoutChanges.z_min !== undefined) {
                zMinVal = parseFloat(state.layoutChanges.z_min);
            }
            if (state.layoutChanges && state.layoutChanges.z_max !== undefined) {
                zMaxVal = parseFloat(state.layoutChanges.z_max);
            }
            if (inZMin && this.root.activeElement !== inZMin) setVal('layout-z-min', isNaN(zMinVal) ? -6.0 : zMinVal);
            if (inZMax && this.root.activeElement !== inZMax) setVal('layout-z-max', isNaN(zMaxVal) ? 6.0 : zMaxVal);
        }
        const chkEng = this.root.getElementById('chk-eng-mode');
        const rowPc = this.root.getElementById('row-point-cloud');
        if (chkEng && rowPc && rName) {
            const isPointCloudSupported = (caps.model === 'LD6002B' || caps.model === 'LD6004');
            rowPc.style.display = isPointCloudSupported ? 'flex' : 'none';
            if (isPointCloudSupported) {
                let safeName = rName.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
                let entId = `switch.${safeName}_point_cloud_stream`;
                if (hass && !hass.states[entId]) {
                    const found = Object.keys(hass.states).find(k => k.startsWith(`switch.${safeName}`) && (k.includes('point_cloud') || k.includes('engineering') || k.includes('debug') || k.includes('pc_stream')));
                    if (found) entId = found;
                }
                let isEngOn = false;
                if (hass && hass.states[entId]) isEngOn = (hass.states[entId].state === 'on');
                if (this.root.activeElement !== chkEng && !chkEng.dataset.locked) chkEng.checked = isEngOn;
                chkEng.onchange = (e) => {
                    const intendedState = e.target.checked;
                    if (intendedState) {
                        const confirmMsg = this.isZh(state) ? "⚠️ 警告：开启点云数据会大幅增加雷达发热与 Wi-Fi 带宽，仅建议在绘制盲区/调试时短暂使用！\n\n确定要立即开启 3D 点云直连通道吗？" : "⚠️ WARNING: Point Cloud greatly increases heat and Wi-Fi load. Recommended for debug only!\n\nEnable 3D point cloud stream now?";
                        if (!confirm(confirmMsg)) { e.target.checked = false; return; }
                    }
                    if (!intendedState) {
                        const root = this.root.host;
                        if (root && root.renderer) { root.renderer.activePointCloud = null; }
                    }
                    chkEng.dataset.locked = "true";
                    setTimeout(() => { delete chkEng.dataset.locked; }, 2000);
                    chkEng.checked = intendedState;
                    if (hass && hass.states[entId]) {
                        hass.callService('switch', intendedState ? 'turn_on' : 'turn_off', { entity_id: entId });
                    } else {
                        alert(this.isZh(state) ? `⚠️ 实体不存在！请检查雷达是否已上线。(${entId})` : `⚠️ Entity not found! Check if radar is online. (${entId})`);
                        chkEng.checked = !intendedState;
                    }
                };
            }
        }
        this.updateOfflineHintUI(state, hass);
        const isOffline = this.isRadarOffline(state, rName);
        const btnPause = this.root.getElementById('btn-pause-radar');
        if (btnPause) {
            if (!rName || rName === 'rd_default') {
                btnPause.disabled = true;
                btnPause.style.background = '#555';
                btnPause.style.opacity = '0.5';
                btnPause.innerText = '⏸';
                btnPause.title = this.t('btn_pause_radar', state);
            } else {
                if (!state.fov_edit_mode) btnPause.disabled = false;
                btnPause.style.opacity = '1';
                const isPaused = (state.data[rName] && state.data[rName].paused === true);
                const isZh = this.isZh(state);
                if (isPaused) {
                    btnPause.innerText = '▶';
                    btnPause.style.background = '#757575';
                    btnPause.title = isZh ? `雷达 ${rName} 已暂停 (点击开始)` : `Radar ${rName} Paused (Click to Start)`;
                } else if (isOffline) {
                    btnPause.innerText = '⚠️';
                    btnPause.style.background = '#c62828';
                    btnPause.title = this.t('status_radar_offline_pause', state, rName);
                } else {
                    btnPause.innerText = '⏸';
                    btnPause.style.background = '#4CAF50';
                    btnPause.title = isZh ? `雷达 ${rName} 运行中 (点击暂停)` : `Radar ${rName} Running (Click to Pause)`;
                }
            }
        }
        this.updateRadarActionButtons(state, hass);
        this.updateFollowZonesUI(state);
    }
    updateRadarActionButtons(state, hass) {
        const sel = this.root.getElementById('sel-radar');
        const rName = state.radar || (sel && sel.value) || '';
        if (!rName || rName === 'rd_default') return;
        const btnWeb = this.root.getElementById('btn-radar-web');
        const btnOta = this.root.getElementById('btn-radar-ota');
        const isZh = this.isZh(state);
        const isOffline = this.isRadarOffline(state, rName);
        const offSuffix = isOffline ? this.t('tip_offline_suffix', state) : '';
        const rData = state.data && state.data[rName];
        let isExclusiveRadar = !!(rData && (rData.capabilities || rData.device_pin || rData.radar_ip || rData.auth_passed));
        if (!isExclusiveRadar && hass && hass.states) {
            const safeName = rName.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
            if (hass.states[`update.${safeName}_firmware`] || Object.keys(hass.states).some(k => k.startsWith(`update.${safeName}`) && k.includes('firmware'))) {
                isExclusiveRadar = true;
            }
        }
        if (btnWeb) {
            btnWeb.style.display = isExclusiveRadar ? 'inline-flex' : 'none';
            btnWeb.style.opacity = isOffline ? '0.65' : '1';
            if (isExclusiveRadar) {
                const ip = this._resolveRadarHostForDisplay(state, rName, hass);
                const displayHost = ip || `${rName}.local`;
                btnWeb.title = (isZh
                    ? `打开雷达 Web 控制台 (http://${displayHost.replace(/:81$/, '')})`
                    : `Open Radar Web Console (http://${displayHost.replace(/:81$/, '')})`) + offSuffix;
            }
        }
        if (btnOta) {
            btnOta.style.display = isExclusiveRadar ? 'inline-flex' : 'none';
            btnOta.style.opacity = isOffline ? '0.65' : '1';
            if (isExclusiveRadar) {
                let safeName = rName.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
                let updateEntId = `update.${safeName}_firmware`;
                if (hass && !hass.states[updateEntId]) {
                    const found = Object.keys(hass.states).find(k => k.startsWith(`update.${safeName}`) && k.includes('firmware'));
                    if (found) updateEntId = found;
                }
                const updateEnt = hass && hass.states[updateEntId];
                if (updateEnt && updateEnt.state === 'on') {
                    btnOta.style.background = '#FF9800'; 
                    const curVer = updateEnt.attributes?.installed_version || '';
                    const newVer = updateEnt.attributes?.latest_version || '';
                    btnOta.title = (isZh 
                        ? `🚀 发现新固件！当前: ${curVer}, 最新: ${newVer} (点击升级)`
                        : `🚀 New Firmware! Current: ${curVer}, Latest: ${newVer} (Click to Upgrade)`) + offSuffix;
                    btnOta.innerHTML = '⬆️<span style="position:absolute;top:-2px;right:-2px;width:6px;height:6px;background:#ff1744;border-radius:50%;"></span>';
                } else {
                    btnOta.style.background = '#1976D2';
                    const curVer = updateEnt ? (updateEnt.attributes?.installed_version || '') : '';
                    btnOta.title = (isZh
                        ? (curVer ? `固件已是最新 (${curVer})，点击可检查或重新升级` : "检查并升级 RMM 雷达固件 (Cloud OTA)")
                        : (curVer ? `Firmware Up to Date (${curVer}), click to check/upgrade` : "Check & Upgrade Radar Firmware (Cloud OTA)")) + offSuffix;
                    btnOta.innerHTML = '☁️';
                }
            }
        }
    }
    updateRadarList(state, config) {
        const sel = this.root.getElementById('sel-radar');
        if (!sel) return;
        const rawList = config.radars || [];
        const nameSet = new Set();
        rawList.forEach(r => nameSet.add((typeof r === 'object') ? r.name : r));
        if (state.data) Object.keys(state.data).forEach(k => {
            if (k && !['global_zones','global_config'].includes(k) && typeof state.data[k] === 'object') nameSet.add(k);
        });
        if (state.radar) nameSet.add(state.radar);
        const currentVal = sel.value || state.radar;
        sel.innerHTML = '';
        const sortedNames = Array.from(nameSet).sort();
        if (sortedNames.length === 0) { sel.add(new Option(this.t('no_radars', state), "")); return; }
        sortedNames.forEach(name => {
            if (name && name.trim() !== "") {
                const rData = state.data && state.data[name];
                let isEx = !!(rData && (rData.capabilities || rData.device_pin || rData.radar_ip || rData.auth_passed));
                if (!isEx && state.hass && state.hass.states) {
                    const safeName = name.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
                    if (state.hass.states[`update.${safeName}_firmware`] || Object.keys(state.hass.states).some(k => k.startsWith(`update.${safeName}`) && k.includes('firmware'))) {
                        isEx = true;
                    }
                }
                const isOff = this.isRadarOffline(state, name);
                const isPaused = !!(rData && rData.paused === true);
                let label = isEx ? `⭐ ${name}` : name;
                if (isOff) {
                    label = `🔴 ${label} (${this.t('tag_offline', state)})`;
                } else if (isPaused) {
                    label = `⏸ ${label} (${this.t('tag_paused', state)})`;
                }
                const opt = new Option(label, name);
                if (name === currentVal) opt.selected = true;
                sel.add(opt);
            }
        });
        if (!currentVal && sel.options.length > 0) {
            sel.selectedIndex = 0;
            state.radar = sel.value; 
        }
        this.updateFollowZonesUI(state);
    }
    updateFollowZonesUI(state) {
        const rowFollow = this.root.getElementById('row-follow-zones');
        if (!rowFollow) return;
        const sel = this.root.getElementById('sel-radar');
        const rName = state.radar || (sel && sel.value) || '';
        if (!rName || rName === 'rd_default') {
            rowFollow.style.display = 'none';
            return;
        }
        const rData = state.data && state.data[rName];
        const caps = (rData && rData.capabilities) || {};
        let isExclusive = !!(rData && (rData.capabilities || rData.device_pin || rData.radar_ip || rData.auth_passed));
        if (!isExclusive && state.hass && state.hass.states) {
            const safeName = rName.toLowerCase().replace(/ /g, "_").replace(/-/g, "_");
            if (state.hass.states[`update.${safeName}_firmware`] || Object.keys(state.hass.states).some(k => k.startsWith(`update.${safeName}`) && k.includes('firmware'))) {
                isExclusive = true;
            }
        }
        const hasHwZones = !!(caps.max_hw_zones > 0 || caps.hw_blind_zone);
        if (!isExclusive || !hasHwZones) {
            rowFollow.style.display = 'none';
            return;
        }
        if (state.lastFollowRadar !== rName) {
            state.lastFollowRadar = rName;
            const card = this.root.host;
            if (card && card.applyFollowZonesPrefsForRadar) {
                card.applyFollowZonesPrefsForRadar(rName);
            }
        }
        rowFollow.style.display = 'flex';
        const chk = this.root.getElementById('layout-follow-zones');
        const isEnabled = !!state.followZonesEnabled;
        if (chk && this.root.activeElement !== chk) {
            chk.checked = isEnabled;
        }
        const groupChips = this.root.getElementById('group-follow-chips');
        if (groupChips) {
            groupChips.style.opacity = isEnabled ? '1' : '0.35';
            groupChips.style.pointerEvents = isEnabled ? 'auto' : 'none';
        }
        if (!state.followZoneTypes) {
            state.followZoneTypes = { hw_detect_zones: true, hw_block_zones: false, hw_stay_zones: false };
        }
        const updateChipStyle = (el, isActive, activeColor) => {
            if (!el) return;
            if (isActive) {
                el.classList.add('active');
                el.style.border = `1px solid ${activeColor}`;
                el.style.background = activeColor === '#00e676' ? 'rgba(0,230,118,0.2)' : (activeColor === '#ff5252' ? 'rgba(255,82,82,0.2)' : 'rgba(224,64,251,0.2)');
                el.style.color = activeColor;
                el.style.fontWeight = 'bold';
            } else {
                el.classList.remove('active');
                el.style.border = '1px solid var(--divider-color, rgba(128,128,128,0.3))';
                el.style.background = 'rgba(128,128,128,0.08)';
                el.style.color = 'var(--secondary-text-color, #888)';
                el.style.fontWeight = 'normal';
            }
        };
        const chipDet = this.root.getElementById('chip-follow-detect');
        if (chipDet) {
            chipDet.style.display = 'inline-flex';
            updateChipStyle(chipDet, !!state.followZoneTypes.hw_detect_zones, '#00e676');
        }
        const chipBlk = this.root.getElementById('chip-follow-block');
        if (chipBlk) {
            chipBlk.style.display = (caps.max_hw_zones > 0 || caps.hw_blind_zone) ? 'inline-flex' : 'none';
            updateChipStyle(chipBlk, !!state.followZoneTypes.hw_block_zones, '#ff5252');
        }
        const chipSty = this.root.getElementById('chip-follow-stay');
        if (chipSty) {
            chipSty.style.display = (caps.model === 'LD6004') ? 'inline-flex' : 'none';
            updateChipStyle(chipSty, !!state.followZoneTypes.hw_stay_zones, '#e040fb');
        }
    }
}