# Radar Map Manager (RMM)

![Logo](logo.png)

[![HACS Default](https://img.shields.io/badge/HACS-Default-orange.svg)](https://github.com/hacs/default)
[![GitHub Release](https://img.shields.io/github/v/release/Moe8383/radar_map_manager?label=version&color=007ec6)](https://github.com/Moe8383/radar_map_manager/releases)
[![GitHub Downloads](https://img.shields.io/github/downloads/Moe8383/radar_map_manager/total?label=downloads&color=brightgreen)](https://github.com/Moe8383/radar_map_manager/releases)
[![GitHub Stars](https://img.shields.io/github/stars/Moe8383/radar_map_manager?logo=github&color=blue)](https://github.com/Moe8383/radar_map_manager/stargazers)
[![GitHub Issues](https://img.shields.io/github/issues/Moe8383/radar_map_manager?color=yellow)](https://github.com/Moe8383/radar_map_manager/issues)

[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-%3E%3D%202024.1.0-blue?logo=homeassistant)](https://www.home-assistant.io/)
[![IoT Class](https://img.shields.io/badge/IoT%20Class-Local%20Polling-brightgreen)](https://www.home-assistant.io/blog/2016/02/12/classifying-the-internet-of-things/)
[![License](https://img.shields.io/github/license/Moe8383/radar_map_manager?color=blue)](LICENSE)
[![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)](https://github.com/Moe8383/radar_map_manager/graphs/commit-activity)

> 🇺🇸 [English](README.md) | 🇨🇳 **简体中文**

**Radar Map Manager (RMM)** 是专为 Home Assistant 打造的毫米波雷达可视化与数据融合集成。

它不仅仅是一个户型图卡片，更是一个**空间感知引擎**。RMM 能将家中分散的多个毫米波雷达的数据统一映射到您的一个或多个户型图上，实现全屋人员定位追踪、轨迹可视化以及基于精确坐标的自动化触发。

> 🚀 **V1.4 重磅升级！** 全新推出 **3D 立体户型图地面透视标定**（地面墙根四点标定 + 1m 辅助验证网格）与 **2D / 3D 双模无损切换**，同时升级磨玻璃控制面板与顶栏 `map_group` 滚动展示，并加固 3D 跌倒快速下坠防误报与雷达离线不可用保护。

---

## ✨ 核心功能

### 1. 🎯 所见即所得的可视化编辑器
抛弃繁琐的 YAML 坐标计算！RMM 提供了一个交互式的前端编辑器：
* **配置/展示双模式**：支持**配置模式 (config)** 和 **展示模式 (read_only)** 两种模式，配置、展示两不误。
* **自动发现雷达**：支持自动扫描局域网内的雷达设备，轻松添加。
* **多户型/楼层支持**：支持**多户型（map_group）** 轻松管理多个楼层和地点，为你的家庭、办公室设置独立的视图。
* **灵活自由的雷达配置**：直接在户型图上拖拽雷达位置，支持雷达的旋转、缩放和镜像翻转，一站式管理雷达。
* **自动定位缩放**：通过 `Freeze` 功能，可以可视化定位雷达目标在户型图上的相对位置，在 2D 模式下自动计算缩放比例，在 3D 模式下自动校准雷达朝向，告别盲猜。
* **3D 立体户型图与 2D/3D 无损切换**：在 `Set` 面板中可按地图一键切换 **`2D 正交`** 与 **`3D 透视`**。在 3D 户型图地板墙根处点选现实矩形的 4 个角并填入两条边长，即可配合编辑态 **1m 地面辅助网格** 快速完成全屋对齐；两种模式独立保存雷达位姿，切回 2D 时原有 `ScX`/`ScY` 比例尺、位置与防区完整保留。
* **雷达安装方式支持**：完美支持 **侧装 (Side Mount)** 和 **顶装 (Ceiling Mount)** 雷达。

### 2. 🌐 多雷达数据融合 (Sensor Fusion)
RMM 的目标融合引擎能将多个雷达的目标点统一到一个坐标系中：
* **自动聚类**：当多个雷达探测到同一个人时，自动合并为一个目标，避免“影分身”，融合范围支持自定义。
* **盲区互补**：通过多雷达叠加，消除房间内的探测死角。
* **轨迹平滑**：内置10级目标轨迹平滑处理，拒绝卡顿、跳跃。

### 3. 🛡️ 灵活的区域管理 (Zones Manager)
支持绘制任意形状的多边形区域，灵活的编辑方式让你轻松管理：
* **雷达监测区 (`Monitor Zones`)**：为每个雷达单独设置监测区，只有进入该区域才会触发该雷达的目标融合与显示；如果不设置则默认全局融合。
* **全局监测区 (`Detect Trigger`)**：**自动化神器！** 在户型图上自由设置监测区，当融合目标进入该区域后，会触发 HA 的实体（自动生成）。
    * 支持自定义 **触发延迟 (Delay)**，有效避免误报。
* **全局排除区 (`Detect Exclude`)**：**解决误报的神器！** 在地图上圈出风扇、窗帘或绿植的位置，将其设为“排除区”，引擎会自动过滤掉该区域内的所有干扰信号。
* **入口区域 (`Entrance Zones`)**：**绿色通道，防误报双保险！** 诞生在此区域内的任何新目标，都会被系统无条件信任并瞬间转正，无需等待验证延迟，实现零延迟的“有人”状态上报。
    * 建议画在房间的真实门框位置
* **静止驻留区(`Stationary Hold`)**：**专治“人在灯灭”的终极防线** 针对深度睡眠、阅读、如厕等微动极小的场景，当雷达在此区域内短暂丢失信号时，系统会在原地锁定一个“驻留锚点”，在倒计时结束前持续向智能家居汇报“有人”状态。
* **独立延时 (`Dly`)**：可为每件家具定制专属容忍时间（秒）。在绘制时通过顶部 `Dly` 填入秒数（留空或0则默认使用系统全局的 `S_Hold` 时间）。
  * *大床 (深度睡眠)*：设为 3600（1小时），盖厚被子一动不动也能安心睡到天亮。
  * *沙发 (专注观影)*：设为 600（10分钟），兼顾沉浸体验与起身后自动关灯。
  * *马桶/浴缸 (卫浴保护)*：设为 300（5分钟），告别洗澡上厕所需要尴尬挥手。
* **硬件级区域设置 (`Hardware Zones`)**：(仅限RMM专属雷达，即将推出) 直接在 HA 户型图上灵活绘制雷达硬件级检测/过滤区域，从物理层面上掐断干扰源！与全局区域完美互补！
* **自动化实体**：每个全局监测区都会自动生成 **存在实体 (`binary_sensor`)** 和 **人数实体 (`sensor`)**，让您轻松实现自动化。
    * *场景举例*：“人坐在沙发上自动打开电视”、“人走进浴室区域自动调节灯光”。


### 4. 📐 3D 空间修正与透视地面标定
针对侧装雷达，RMM 内置了 3D 修正算法，根据雷达安装高度和目标高度自动将斜距 (Slant Range) 还原为地距 (Ground Distance)；配合 3D 户型图地面四点透视标定，可将真实地面坐标精准映射至立体底图地板上，使透视图近处与远处的目标落点及多雷达融合距离始终准确一致。

### 5. 🚨 3D 雷达智能跌倒预警与防误报保护
针对支持高度感知的 3D 雷达（如 LD6002B、LD6004 等），RMM 提供了空间级跌倒守护与多维防误报机制：
* **空间级跌倒守护**：实时监测空间中目标的离地高度与快速下坠趋势。当确认发生快速跌落并持续处于低位超过设定时间时，自动触发房间级报警实体（`binary_sensor.rmm_<room>_fall_alert`），并在地图卡片上呈现醒目的红光脉冲与警报横幅。
* **躺卧及矮凳/慢蹲免误报**：结合“静止驻留区”豁免与快速下坠前置校验，当人在床/沙发休息、坐矮凳或缓慢下蹲时，系统不会误报跌倒警报。

---

### 6. ⚡ 内存级高速数据总线与双渲染引擎 (Zero I/O & Zero Idle Drain)
* **零 I/O 损耗**：为了彻底保护 HA 数据库 (Recorder) 和树莓派 SD 卡寿命，高达 10Hz 的雷达数据流通过 **内存级隧道** 直连前端卡片，不产生多余状态写入，对 HA 数据库的写入损耗降为 0！
* **双渲染引擎自由切换**：
  * **极速硬件加速 (CSS, 默认推荐)**：借助现代浏览器 GPU 合成器线程（Compositor）原生插值，零算法延迟，100ms~1000ms 自适应顺滑跟手。
  * **动效预测引擎 (Canvas)**：自适应运动学滤波与航向指示，支持高级动态粒子拖尾。
* **常亮中控极低待机功耗 (Zero Idle Drain)**：画面静止或无数据时，卡片彻底停止后台无意义刷新，实现真正的 0% CPU/GPU 空载能耗，显著减少挂墙常亮中控平板与手机的发热及电池消耗。

### 7. 🔐 零信任安全架构
RMM 专属雷达 即将全面接入，采用动态PIN码和硬件级加密，保护您的雷达设备本地安全接入HA，杜绝隐私外泄。

---

## 🛠️ 支持的硬件

RMM 兼容所有能够接入 Home Assistant 的毫米波雷达（包括 1D/2D/3D 雷达），只要它们能提供 `DISTANCE` 或者 `X`/`Y` 坐标数据，例如 `HLK-LD2450` `LD2460` `LD6001` `LD6002b` `LD6004`

### 连接方式
* **RMM 专属雷达**  **即将推出，敬请关注**
* **ESPHome / MQTT**
* **Zigbee** (需支持坐标上报)

### ⚠️重要提示！！！

#### 坐标实体命名规范(非RMM专属雷达)
为了确保系统能正确识别雷达数据，请务必遵循以下命名格式：

1.  **1D 雷达**：
    * 格式：`sensor.[radar_name]_distance`
    * *例如：`sensor.rd_ld2410_distance`*
2.  **2D/3D 雷达**：
    * 格式：`sensor.[radar_name]_target_?_x` (包含 `_x`, `_y`, `_z`)
    * *例如：`sensor.rd_ld6004_target_1_x`*
3.  **雷达目标数 [可选]**：
    * 格式：`sensor.[radar_name]_presence_target_count`
    * *例如：`sensor.rd_ld2450_presence_target_count`*
4.  **目标坐标单位**:
    * 支持单位包括：`m` `cm` `mm`
    * 强烈建议设置单位，如果没有设置单位，默认用`m`作为单位

#### 高频实体排除设置
如果您使用的是v1.0.x版本，强烈建议在HA的configuration.yaml中增加以下配置，以减轻数据库和I/O压力

```yaml
recorder:
  exclude:
    entity_globs:
      - sensor.rmm_*_master
```
如果您已升级到v1.1.x及后续版本，可以不增加上述配置

---

## 📦 安装方法

### 方式一：HACS 自动安装 (推荐)
[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Moe8383&repository=radar_map_manager&category=integration)
1. 在 Home Assistant 左侧边栏打开 **HACS**。
2. 进入 **集成 (Integrations)**，点击右下角的 **浏览并下载存储库 (Explore & Download Repositories)**。
3. 在搜索框中输入 **"Radar Map Manager"**。
4. 点击进入详情页，并在右下角点击 **下载 (Download)**。
5. 重启 Home Assistant。

### 方式二：手动安装
1.  下载本仓库的 `custom_components/radar_map_manager` 文件夹。
2.  将其复制到您 HA 配置目录下的 `custom_components/` 中。
3.  重启 Home Assistant。

---

## ⚙️ 配置指南

### 第一步：添加集成
1.  前往 **配置** -> **设备与服务** -> **添加集成**。
2.  搜索 **Radar Map Manager** 并添加。

### 第二步：添加卡片
1.  在仪表盘点击“编辑仪表盘” -> “添加卡片”。
2.  搜索 **Radar Map Card**（或 **Radar Map Manager**）卡片。
3.  或者使用以下 YAML 配置：

**独立使用（manual-card）：**
```yaml
type: custom:radar-map-card
map_group: default                     # 可选，户型图/楼层名称，默认default
read_only: false                       # 可选，true为编辑模式，false为展示模式，默认false
bg_image: /local/floorplan/house.png   # 编辑模式下必填，户型图图片
target_radius: 5                       # 可选，融合目标大小
radar_radius: 1.1                      # 可选，雷达本体图标圆点大小，默认 1.1
handle_radius: 1.5                     # 可选，区域端点大小
handle_stroke: 0.2                     # 可选，区域激活端点大小
zone_stroke: 0.5                       # 可选，区域线条粗细
label_size: 2                          # 可选，区域名称字体大小
target_colors:                         # 可选，雷达原始目标自定义颜色
  - yellow
  - "#00FFFF"
  - "#FF00FF"
```
**在picture-elements卡片中使用：**
```yaml
type: picture-elements
image: /local/floorplan/3dplan/blank_floor.png
elements:
  - type: custom:radar-map-card
    radar_radius: 1.1
    target_radius: 5
    read_only: true
    style:
      top: 50%
      left: 50%
      width: 100%
      height: 100%
      transform: translate(-50%, -50%)
      pointer-events: none
```

> [!TIP]
> **常见排查：提示 "Custom element not found: radar-map-card"？**
> 1. **必须先添加集成**：RMM 是完整集成（不仅是卡片），请务必先完成第一步（在 **配置** -> **设备与服务** -> **添加集成** 中搜索添加 **Radar Map Manager**）。
> 2. **强制刷新浏览器缓存**：按快捷键 `Ctrl + Shift + R`（Mac 为 `Cmd + Shift + R`）强刷清除缓存。如果是移动端 App，请进入 App 设置 -> 调试 -> 重置前端缓存后重启。
> 3. **手动添加仪表盘资源（可选备用）**：若前端长时间未能自动加载，可前往 **配置** -> **仪表盘** -> 右上角三点菜单 -> **资源** -> **添加资源**：
>    - **URL**：`/radar_map_manager/radar-map-card.js`
>    - **资源类型**：`JavaScript 模块`

---

## 🪄 编辑模式使用指南

点击卡片右上角的⚙️，进入编辑模式。

![RMM](gif/open_rmm.gif)

### A. 📡 雷达布局（Layout）

点击面板中的 `Layout` 进入雷达布局模式，此时显示的目标是雷达的原始坐标（1D雷达目标用D标签显示）。

![LAYOUT](images/layout_1.png)

#### 1. 添加/删除雷达

* 添加：点击 `+` 号，直接选中扫描出的雷达，或者输入在HA中的雷达名称，如雷达的坐标为 `sensor.rd_ld2450_target_1_x`，则输入雷达名称：`rd_ld2450`

* 删除：选中已添加的雷达，点击 `-` 号，删除该雷达，慎重操作。

#### 2. 雷达设置与状态标识

![LAYOUT](gif/layout_editor.gif)

* **雷达状态与色彩标识**：
  * 🌟 **专属雷达在线**：显示为**暖阳琥珀金**，自带科技动态呼吸光环与环境微晕，名称及下拉列表自动冠以 `⭐` 星标徽标，尊贵醒目。
  * 🔵 **普通雷达在线**：显示为**科技蓝**。
  * 🔴 **掉线告警**：自动识别离线雷达（包括跨 Home Assistant / MQTT 重启、名称含连字符及第三方集成接入的雷达）。离线雷达在地图上（无论是否选中）均高亮为**警告红**（`#dc3545`）并附带 `(离线)` / `(Off)` 标注，同时在雷达下拉列表中标记离线并在布局面板顶部显示离线提示；当当前地图全部启用中的雷达离线时，关联的防区存在、人数与跌倒实体会同步变为 `unavailable`（不可用），防止误报“无人”触发自动化。
  * ⚫ **手动暂停**：显示为**低调深灰**并标注 `(⏸)`。
  * 🟡 **当前选中**：中心控制点高亮为**耀眼金色**，专属雷达的探测扇区与角度控制线同步联动为琥珀色。

* **雷达定位**：拖动雷达到实际摆放的位置，拖动雷达“把手”选择角度。位置和角度可以通过面板的`X`/`Y`/`Rot`进行微调。

* **调整比例（2D 正交模式）/ 免调比例（3D 透视模式）**：
  * **2D 正交模式**：站在雷达监测范围内（建议尽量远离中线，并尝试多个位置提高精准度），建议综合采用以下几种方法使雷达目标与户型图吻合：
    * 方法一（推荐）：点击 `Freeze` 按钮锁定雷达识别的第 1 个目标，手动拖动该目标至你所在的户型图位置，系统自动计算缩放比例。
    * 方法二：通过调整面板中的 `ScX` 和 `ScY`，调整 `X`/`Y` 坐标的显示比例。
    * 方法三：点击 `Ax`/`Ay` 会根据背景图或全局比例尺自动调整（供参考）。
  * **3D 透视模式**（在 `Set` 面板完成地面四点标定后）：无需再手动调整单个雷达的 `ScX`/`ScY`（会自动隐藏）。只需将雷达圆点拖到安装墙面正下方的**地板墙根/踢脚线**处，然后拖动角度手柄（或使用 `Freeze` 拖拽自动校准朝向）即可。切回 2D 正交模式时，原先调好的所有 2D 比例尺与位置会完整保留。


* **安装方式**：勾选面板底部的 `Ceiling` , 切换“侧装/顶装”安装方式

* **镜像模式**：勾选面板底部的 `Mirror` ， 反转雷达 X 轴

* **自定义雷达类型**： 2D（仅 X/Y 坐标）、2.5D（X/Y 坐标 + 安装高度参数）或 3D（原生 X/Y/Z 坐标）

* `H`: 雷达安装高度

* `3D Point Cloud`: 显示雷达云点（仅适用专属雷达）

* `⏸` 暂停雷达：点击可单独暂停该雷达的数据处理与点云刷新，方便调试。

* **⭐ 专属硬件功能（需搭配 RMM 专属雷达硬件，即将发布）**：
  * 🌐 **一键直达雷达 Web 控制台**：系统自动探测雷达的局域网 IP，点击按钮即可一键在新标签页打开雷达管理后台。
  * ☁️ / ⬆️ **快捷检查与固件升级 (Cloud OTA)**：自动感知并展示雷达固件版本，当有新固件时会自动高亮橙色与小红点提醒，支持在地图卡片中一键发起 OTA 升级。

* `UNDO`：撤销上一步操作

#### 3.1 雷达监测区域设置

![LAYOUT](gif/layout_monitor.gif)

* 通过面板或底图选中某个雷达，点击面板 `Monitor` 按钮，进入该雷达的监测区域设置

* 新增区域：点击 `ADD NEW` 按钮，进入添加区域模式，通过选定多边形端点确定形状，并为区域命名，点击 `FINISH` 确认保存

* 调整区域：选中某区域，通过拖动端点，可以灵活调整区域形状，双击某个端点可以删除该端点

* 删除区域：选中某区域，点击 `DEL` 可以删除选中的区域；点击 `CLR ALL` 删除该雷达下的所有Monitor区域（审慎操作！！！）

* 点击 DONE 退出Monitor区域编辑

#### 3.2 雷达硬件区域设置

* 设置雷达硬件支持的监测/过滤区域，需要RMM专属雷达支持（即将推出）

### B. 🛡️ 区域管理（Zones）

点击面板中的 `Zones` 进入区域管理模式。

   注意：Zones 是基于融合后的坐标进行判断的，不依赖于特定雷达。此时地图上显示的是融合后的目标（默认为金色）。

![ZONE](gif/zones_select.gif)

* **触屏防遮挡与整块平移 (Touch & Move)**：
  * **整块防区拖动**：选中防区后，拖动区域内部即可直接平移整块防区，免去逐个调整端点的繁琐。
  * **触屏远端防遮挡平移 (Remote Dragging)**：在手机/平板触屏上微调时，手指再也不会遮挡视线！轻触选中端点或整块防区后，在画布任意空白区域滑动，目标便会从原位平滑跟随手指相对移动，对齐墙体或家具边缘更加得心应手。
  * **空白轻触取消选中**：在画布空白处轻点一下未滑动即可快速取消当前防区选中。
* **多级视角切换与微胶囊标签 (View Mode & LOD)**：
  * **多级视角切换**：点击工具栏视角按钮自由循环切换视图模式：**🎯 聚焦当前**（高亮当前类型，弱化其他）、**🌐 全景微缩**（清晰呈现所有防区轮廓）、**👁️‍🗨️ 纯净隐藏**（隐藏几何图形，还原纯粹地图视野）。
  * **微胶囊防碰撞标签**：防区文字采用半透明微胶囊药丸标，告别文字堆叠与视线干扰。

#### 1. Detect Trigger 区域

* 编辑操作与 Monitor 区域相同。

* `Dly` (延迟)：支持设置目标进入/离开的消抖延迟（单位：秒），避免误报。

* 用途：设置后会自动创建 `binary_sensor` (存在) 和 `sensor` (人数) 实体，用于自动化。

![ZONE](images/rmm_sensors.png)


#### 2. Detect Exclude 区域

![ZONE](images/zones_exam_2.png)

* 编辑操作与 Monitor 区域相同。

* 用途：落入该区域的融合目标会被直接丢弃，不显示、不触发。适用于排除风扇、空调、绿植等固定干扰源。

#### 3. Entrance Zones (入口区域)

![ZONE](images/zones_entrance.png)

* 编辑操作与 Monitor 区域相同。

* 用途：落入该区域的融合目标立即赋予“活人认证”，无需等待`verify`延迟。 

#### 4. Stationary Hold （静止驻留区域）

![ZONE](images/zones_stationary.png)

* 编辑操作与 Monitor 区域相同。

* 可通过设置`Dly`单独定义驻留容忍时长，单位：秒，留空或设为 0 则默认使用系统全局的 `S_Hold` 时间。

* 用途：当雷达在此区域内因目标绝对静止而短暂丢失信号时，系统会在原地锁定一个“驻留锚点”，在倒计时结束前持续向智能家居汇报“有人”。    

### C. ⚙️ 参数设置（Set）

点击面板中的 `Set` 进入参数设置

![SET](images/set_1.png)

* **布局模式切换（`2D 正交` | `3D 透视`）**：
  * 支持按单张地图在经典 **2D 正交** 与 **3D 透视**（适用于 3D 立体/透视户型图）之间无损切换。两种模式独立保存雷达位置与朝向，切换后不会覆盖您原先花时间调好的 2D 比例尺（`ScX`/`ScY`）与位置。
* `标定 X 轴` / `标定 Y 轴`（**2D 正交**）：通过户型图选点设定横向与纵向真实物理距离。
* `标定 3D 地面 (4点)`（**3D 透视**）：在地板上依次点选现实矩形（例如客厅地板）的 4 个**墙根/踢脚线拐角**（注意避开灰色墙顶），并输入画面高亮的青色边 A 与橙色边 B 的真实米数。勾选 **编辑时显示 1m 地面网格** 可直观核对全屋各房间墙根是否对齐；尚未标定前会自动暂用 2D 兜底。

* **顶栏 `RMM` 与 `map_group` 展示**：控制面板顶部统一显示精简的 **`RMM`** 标识与当前卡片对应的 **`map_group`** 名称（超长时自动水平滚动显示），并支持点击 `中 / EN` 一键切换单语面板界面。
* `不透明度` (`Opacity`)：调节面板磨玻璃背景不透明度（适用于布局、防区、设置面板），保持字体控件清晰的同时方便透视下方户型图。
* `Stroke`: 防区线条基准线宽滑块，硬件防区与监控防区按比例自适应缩放，保持画面精致层次。

* `Interval`: 后端轮询与计算的刷新间隔（秒）。
* `Merge`: 雷达目标融合距离（单位：米）。小于该距离的不同雷达目标将被合并为一个。

* `Engine` (渲染引擎): 自由切换“极速硬件加速 (CSS, 推荐)”或“动效预测引擎 (Canvas)”。
* `Arrow`: 显示目标移动方向。
* `Trails`: 显示目标拖尾轨迹。

* `Color`: 自定义融合目标的显示颜色。
* `Tgt_H`: 目标质心高度，用于3D矫正。

* `Track` (追踪开关): 开启后激活高级防重影与运动学追踪引擎；关闭则退化为简单无状态透传模式。
* `Labels` (显示序号): 开启后在地图的实心目标点上显示 `1, 2, 3...` 追踪编号。

* `🚨 跌倒预警` (仅在包含 3D 雷达时显现):
  * **开关**：开启或关闭当前地图的空间级跌倒守护。
  * **H (高度阈值)**：目标离地高度低于该值时判定为疑似跌倒（单位：米，默认 0.40m）。
  * **Dly (确认延迟)**：持续处于低位超过该时长后正式触发跌倒警报（单位：秒，默认 5s）。调整时自动同步至硬件雷达实体。

* `Smooth` (平滑度): 目标移动轨迹的顺滑程度（1-10级）。
* `Verify` (验证延迟 & 规则): 双轨制验证引擎。
  * **勾选 (常规模式)**：允许在房间任意位置生成目标，但需经过设定的**观察期(秒)**才能转正，有效滤除随机噪点。
  * **取消勾选 (严格入口模式)**：开启绝对的一票否决！只有从“入口区域 (Entrance)”进来的目标才合法，底层静默抹杀凭空出现的飞虫或风扇干扰。
* `Hbm_TTL` (休眠保质期): 目标暂时消失后，系统保留其“记忆快照”的时间（小时）。原路返回可瞬间唤醒并继承原ID，保证追踪连贯性。推荐默认 12h。
* `S_Hold` (全局驻留): 全局静止驻留区的默认续命容忍时间（秒）。
* `J_Base` (基础跳跃容差): 容忍雷达静止时目标抖动的物理极限（单位：米）。推荐设置范围：0.8 - 1.5 米。
* `J_Speed` (极限移动速度): 设定人类在室内可能达到的最快移动速度（单位：米/秒），构成坚不可摧的“动态防瞬移结界”。推荐设置范围：2 - 3 米/秒。
* `Backup` / `Restore`: 导出或导入 JSON 配置文件，方便备份与迁移。
* `Clear Tracks`: 清空当前地图上的历史轨迹和目标编号。



## ❤️ 支持项目
如果你觉得这个项目对你有帮助，请给它点个 **⭐️ Star**！

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/moe8383)
[![支持我](https://img.shields.io/badge/赞助-爱发电-af46a1?style=for-the-badge&logo=alipay&logoColor=white)](https://afdian.com/a/moe8383)

* **问题反馈 (Bugs)**：请提交 [Issue](https://github.com/Moe8383/radar_map_manager/issues)。
