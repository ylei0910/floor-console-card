var FCC_FONT_LINK = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap">';
var FCC_SYS_FONTS = { "font-display": 'ui-sans-serif,system-ui,sans-serif', "font-body": 'ui-sans-serif,system-ui,sans-serif', "font-mono": 'ui-monospace,SFMono-Regular,Menlo,monospace' };
var FCC_THEMES = {
  walnut: { fonts: FCC_FONT_LINK, vars: { "bg": "#130d07", "surface": "#1d150c", "surface-2": "#271d12", "sheet-end": "#19120a", "line": "rgba(205,163,86,0.20)", "fg": "#f1e7d6", "fg-dim": "#a89a82", "accent": "#caa15a", "accent-strong": "#eec07c", "on": "#8ab98f", "info": "#8ca3b8", "alert": "#d97a55", "scrim": "rgba(6,4,2,0.6)", "font-display": '"Fraunces",ui-serif,Georgia,serif', "font-body": '"Manrope",ui-sans-serif,system-ui,sans-serif', "font-mono": '"JetBrains Mono",ui-monospace,monospace', "fcst": "#e39a5c", "color-scheme": "dark" } },
  slate: { fonts: "", vars: Object.assign({ "bg": "#0f141a", "surface": "#161d26", "surface-2": "#1d2733", "sheet-end": "#121922", "line": "rgba(140,170,200,0.20)", "fg": "#e6edf5", "fg-dim": "#8c9bad", "accent": "#5aa9e6", "accent-strong": "#8cc8f5", "on": "#7fc99a", "info": "#8ca3b8", "alert": "#e0745a", "scrim": "rgba(3,6,10,0.6)", "fcst": "#e39a5c", "color-scheme": "dark" }, FCC_SYS_FONTS) },
  light: { fonts: "", vars: Object.assign({ "bg": "#f1f3f6", "surface": "#ffffff", "surface-2": "#f7f8fa", "sheet-end": "#eaedf2", "line": "rgba(20,35,60,0.13)", "fg": "#1b2430", "fg-dim": "#6b7686", "accent": "#2f7de1", "accent-strong": "#1b5fc0", "on": "#2e9e5b", "info": "#5b7a99", "alert": "#d9482b", "scrim": "rgba(15,25,40,0.35)", "fcst": "#b5601c", "color-scheme": "light" }, FCC_SYS_FONTS) },
  "walnut-grey": { fonts: FCC_FONT_LINK, vars: { "bg": "#141211", "surface": "#1e1b19", "surface-2": "#292522", "sheet-end": "#1a1816", "line": "rgba(190,172,148,0.18)", "fg": "#ece7df", "fg-dim": "#a29c92", "accent": "#b99d6e", "accent-strong": "#dcc28f", "on": "#8fb596", "info": "#8c9fb2", "alert": "#d3805e", "scrim": "rgba(8,7,6,0.6)", "font-display": '"Fraunces",ui-serif,Georgia,serif', "font-body": '"Manrope",ui-sans-serif,system-ui,sans-serif', "font-mono": '"JetBrains Mono",ui-monospace,monospace', "fcst": "#e39a5c", "color-scheme": "dark" } },
  "walnut-grey-light": { fonts: FCC_FONT_LINK, vars: { "bg": "#f1efec", "surface": "#ffffff", "surface-2": "#f6f4f1", "sheet-end": "#eae7e2", "line": "rgba(58,52,44,0.16)", "fg": "#2b2824", "fg-dim": "#77716a", "accent": "#94753f", "accent-strong": "#775a2a", "on": "#3f8f55", "info": "#566f8a", "alert": "#c4552e", "scrim": "rgba(25,22,18,0.35)", "font-display": '"Fraunces",ui-serif,Georgia,serif', "font-body": '"Manrope",ui-sans-serif,system-ui,sans-serif', "font-mono": '"JetBrains Mono",ui-monospace,monospace', "fcst": "#b5601c", "color-scheme": "light" } },
  "walnut-light": { fonts: FCC_FONT_LINK, vars: { "bg": "#f4f1ec", "surface": "#ffffff", "surface-2": "#f7f4ef", "sheet-end": "#efebe4", "line": "rgba(60,50,30,0.18)", "fg": "#2a241a", "fg-dim": "#7a705f", "accent": "#a8741a", "accent-strong": "#8a5c0e", "on": "#3f8f55", "info": "#4f7191", "alert": "#c4552e", "scrim": "rgba(30,25,15,0.35)", "font-display": '"Fraunces",ui-serif,Georgia,serif', "font-body": '"Manrope",ui-sans-serif,system-ui,sans-serif', "font-mono": '"JetBrains Mono",ui-monospace,monospace', "fcst": "#b5601c", "color-scheme": "light" } },
  auto: { fonts: "", vars: Object.assign({ "bg": "var(--primary-background-color,#111)", "surface": "var(--card-background-color,#1c1c1c)", "surface-2": "var(--secondary-background-color,#222)", "sheet-end": "var(--secondary-background-color,#222)", "line": "var(--divider-color,rgba(128,128,128,0.3))", "fg": "var(--primary-text-color,#eee)", "fg-dim": "var(--secondary-text-color,#999)", "accent": "var(--primary-color,#03a9f4)", "accent-strong": "var(--accent-color,#ff9800)", "on": "var(--success-color,#43a047)", "info": "var(--info-color,#039be5)", "alert": "var(--error-color,#db4437)", "scrim": "rgba(0,0,0,0.5)", "fcst": "var(--warning-color,#ff9800)", "color-scheme": "light dark" }, FCC_SYS_FONTS) }
};
// Cards embedded in a sheet (alarmo-card, ...) colour themselves from the HA theme,
// which can be dark while this card is light (or the reverse): give them our colours.
const FCC_EMBED_VARS = ".sheet-embed.themed{color-scheme:var(--color-scheme);color:var(--fg);" +
  "--primary-text-color:var(--fg);--secondary-text-color:var(--fg-dim);" +
  "--disabled-text-color:color-mix(in srgb,var(--fg-dim) 60%,var(--surface));" +
  "--disabled-color:color-mix(in srgb,var(--fg) 30%,var(--surface));" +
  "--card-background-color:var(--surface);--ha-card-background:var(--surface);" +
  "--primary-background-color:var(--bg);--secondary-background-color:var(--surface-2);--divider-color:var(--line);" +
  "--ha-color-text-primary:var(--fg);--ha-color-text-secondary:var(--fg-dim);" +
  "--wa-color-text-normal:var(--fg);--wa-color-text-quiet:var(--fg-dim);--wa-form-control-placeholder-color:var(--fg-dim);" +
  "--ha-color-form-background:color-mix(in srgb,var(--fg) 7%,var(--surface));" +
  "--ha-color-form-background-hover:color-mix(in srgb,var(--fg) 11%,var(--surface));" +
  "--ha-color-border-neutral-quiet:var(--line);--ha-color-border-neutral-loud:var(--fg-dim);}";


// Dreame fault name (attributes.error, lower-cased with _) -> short label key (vf_*)
var FCC_VAC_FAULT = {
  water_tank_dry: "tank_dry",
  water_box_empty: "tank_dry",
  clean_tank_level: "tank_dry",
  onboard_water_tank_empty: "tank_dry",
  water_tank: "tank_off",
  no_tank_box: "tank_off",
  dirty_water_tank: "dirty_full",
  dirty_tank_level: "dirty_full",
  dirty_water_tank_full: "dirty_full",
  onboard_dirty_water_tank_full: "dirty_full",
  dirty_water_tank_blocked: "dirty_full",
  dirty_tank_not_installed: "dirty_off",
  drainage_failed: "drain",
  drainage_outlet_filter: "drain",
  self_test_failed: "drain",
  water_pump: "pump",
  dirty_water_tank_pump: "pump",
  mop_removed: "mop_off",
  edge_mop_detached: "mop_off",
  remove_mop: "mop_take",
  mop_not_installed: "mop_miss",
  mop_not_detected: "mop_miss",
  mop_install_failed: "mop_miss",
  check_mop_install: "mop_miss",
  no_mop_in_station: "mop_miss",
  mop_holder_error: "mop_miss",
  mop_pad_stop_rotate: "mop_stuck",
  edge_mop_stop_rotate: "mop_stuck",
  mop_cover_error: "mop_stuck",
  roller_mop_error: "mop_stuck",
  fluffing_roller_error: "mop_stuck",
  mop_pad: "board",
  wet_mop_pad: "board",
  washboard_level: "board",
  washboard_not_working: "board",
  clean_mop_pad: "board_clean",
  wash_failed: "wash_fail",
  bin_full: "bag_full",
  dust_bag_full: "bag_full",
  no_box: "bin_off",
  bin_open: "bin_off",
  filter_blocked: "filter",
  fan: "filter",
  box_full: "filter",
  brush: "brush",
  side_brush: "side",
  robot_stuck: "stuck",
  robot_stuck_on_tables: "stuck",
  robot_stuck_on_passage: "stuck",
  robot_stuck_on_threshold: "stuck",
  robot_stuck_on_low_lying_area: "stuck",
  robot_stuck_on_ramp: "stuck",
  robot_stuck_on_obstacle: "stuck",
  robot_stuck_on_pet: "stuck",
  robot_stuck_on_curtain: "stuck",
  blocked_by_obstacle: "stuck",
  turn_suffocate: "stuck",
  forward_suffocate: "stuck",
  retractable_leg_stuck: "stuck",
  lds_failed_to_lift: "stuck",
  left_wheel_motor: "wheel_stuck",
  right_wheel_motor: "wheel_stuck",
  left_wheell_speed: "wheel_stuck",
  right_wheell_speed: "wheel_stuck",
  main_wheels_error: "wheel_stuck",
  drop: "lifted",
  drop_repeat: "lifted",
  gesture: "tilt",
  robot_stuck_on_slippery_surface: "slip",
  robot_stuck_on_carpet: "slip",
  slippery_floor: "slip",
  carpet: "carpet",
  blocked: "blocked",
  route: "blocked",
  no_go_zone: "zone",
  restricted: "zone",
  robot_in_hidden_room: "hidden",
  charger_get: "no_dock",
  charge_no_electric: "dock_off",
  station_disconnected: "dock_off",
  dock_error: "dock_off",
  return_to_charge_failed: "return_fail",
  charge_fault: "return_fail",
  battery_low: "batt_low",
  low_battery_turn_off: "batt_low",
  battery_percentage: "batt_low",
  battery_fault: "batt",
  cliff: "sensor",
  bumper: "sensor",
  bumper_repeat: "sensor",
  edge: "sensor",
  laser: "sensor",
  ultrasonic: "sensor",
  lds_error: "sensor",
  lds_bumper: "sensor",
  optical_flow: "sensor",
  flow_error: "sensor",
  flow_shielding: "sensor",
  infrared_fault: "sensor",
  infrared_shielding: "sensor",
  camera_fault: "sensor",
  camera_occlusion: "sensor",
  fan_speed_error: "sensor",
  left_magnet: "sensor",
  right_magnet: "sensor",
  strong_magnet: "sensor",
  bmi055_acce: "sensor",
  bmi055_gyro: "sensor",
  xv7001: "sensor",
  move: "sensor",
  internal_error: "internal",
  auto_key_trig: "internal",
  camera_idle: "internal",
  heart: "internal",
  p3v3: "internal",
  rtc: "internal",
  chassis_lift_malfunction: "internal",
  robotic_arm_stopped: "internal",
};

var FCC_I18N = {
  zh: {
    "bulbs": "{n} 盞",
    "single": "单灯直控",
    "fan": "风扇",
    "climate": "空调",
    "tv": "电视",
    "speaker": "音响",
    "tap_view": "点击查看画面",
    "all_off": "全部关闭",
    "sep": "、",
    "on_list": "{names}开启中",
    "on_list_gate": "{names}已开启",
    "n_devices": "{n} 个设备",
    "other": "其他",
    "nothing_on": "目前没有开启的设备。",
    "all_lights": "全部灯光",
    "all_off": "全部关闭",
    "all_off_confirm": "再点一次确认关闭",
    "all_fans": "全部风扇",
    "exhaust": "抽风",
    "all_ac": "全部空调",
    "on": "开启",
    "off": "关闭",
    "gate_on": "已开启",
    "lock_locked": "已上锁", "lock_unlocked": "未上锁", "lock_locking": "上锁中…", "lock_unlocking": "开锁中…", "lock_jammed": "卡住了", "lock_open": "门开着", "lock_btn": "上锁", "lock_title": "门锁", "lock_left": "{label}未上锁", "lock_recent": "最近动态", "lock_unavailable": "离线", "lock_door_open": "门未关", "lock_known": "{who} {how}开锁 {at}", "lock_unknown": "未识别的{how}{id}开锁 {at}", "lock_temp": "临时密码开锁 {at}", "lock_by_fingerprint": "指纹", "lock_by_password": "密码", "lock_date": "{m}月{d}日",
    "gate_off": "已关闭",
    "gate_btn_on": "关闭",
    "gate_confirm": "再点确认开启",
    "gate_confirm_short": "确认",
    "gate_keep": "保持门开",
    "gate_open_btn": "开启大门", "gate_close_btn": "关闭大门", "gate_sent": "指令已发送", "gate_paused": "自动关门已暂停", "gate_bell": "门铃", "just_now": "刚刚",
    "zone_cam": "{z}监控",
    "controls": "控制",
    "group_n_on": "{n} 项已开启",
    "group_none_on": "全部关闭",
    "gate_btn_off": "开启",
    "c_closed": "已关",
    "c_open": "已开",
    "c_part": "开 {a}/{b}",
    "curtain": "窗帘",
    "sheer": "纱帘",
    "watch": "仅观看",
    "talk": "对讲",
    "details": "详情",
    "dev_ac": "冷气",
    "cat_common": "公共区域",
    "cat_function": "功能区",
    "cat_room": "房间",
    "pick_area": "选择区域",
    "n_areas": "{n} 个区域",
    "live": "实时画面",
    "visitor_title": "访客来访",
    "visitor_status": "有访客按门铃",
    "zone_title": "{z}即时画面",
    "zone_status": "侦测到有人活动",
    "power_title": "电源开关",
    "n_switches": "{n} 个开关",
    "alarm_title": "安防控制",
    "alarm_status": "家庭安防面板",
    "wx_title": "天气",
    "wx_station": "本地站",
    "wx_forecast": "预报",
    "wx_offline": "离线",
    "wx_temp": "温度",
    "wx_cond": "天气",
    "wx_hum": "湿度",
    "wx_wind": "风速",
    "wx_lux": "光照",
    "wx_uv": "紫外线",
    "w_clear-night": "晴朗夜",
    "w_sunny": "晴朗",
    "w_partlycloudy": "多云",
    "w_cloudy": "密云",
    "w_rainy": "有雨",
    "vacuum": "扫地机",
    "vacuum_busy": "{name}在打扫",
    "vacuum_error": "{name} 故障",
    "vacuum_paused": "{name}已暂停",
    "vacuum_fault": "{name} {fault}",
    "vf_tank_dry": "水箱缺水",
    "vf_tank_off": "水箱未装",
    "vf_dirty_full": "污水箱满",
    "vf_dirty_off": "污水箱未装",
    "vf_drain": "排水异常",
    "vf_pump": "水泵故障",
    "vf_mop_off": "拖布脱落",
    "vf_mop_take": "请取下拖布",
    "vf_mop_miss": "拖布未装",
    "vf_mop_stuck": "拖布不转",
    "vf_board": "洗拖板异常",
    "vf_board_clean": "请清洗拖板",
    "vf_wash_fail": "洗拖布失败",
    "vf_bag_full": "尘袋已满",
    "vf_bin_off": "尘盒未装",
    "vf_filter": "滤网堵塞",
    "vf_brush": "主刷缠绕",
    "vf_side": "边刷缠绕",
    "vf_stuck": "被卡住",
    "vf_wheel_stuck": "轮子被卡",
    "vf_lifted": "轮子悬空",
    "vf_tilt": "机身倾斜",
    "vf_slip": "打滑",
    "vf_carpet": "请移出地毯",
    "vf_blocked": "路线受阻",
    "vf_zone": "在禁区内",
    "vf_hidden": "在隐藏区域",
    "vf_no_dock": "找不到基站",
    "vf_dock_off": "基站未通电",
    "vf_return_fail": "回充失败",
    "vf_batt_low": "电量低",
    "vf_batt": "电池故障",
    "vf_sensor": "传感器异常",
    "vf_internal": "内部故障",
    "vf_unknown": "故障",
    "vs_docked": "已回充",
    "vs_cleaning": "清扫中",
    "vs_returning": "回充中",
    "vs_idle": "待命",
    "vs_paused": "已暂停",
    "sp_playing": "播放中",
    "sp_paused": "已暂停",
    "vs_error": "故障",
    "dv_on": "已开", "dv_off": "已关", "dv_speed": "风速", "dv_level": "{n} 档", "dv_auto": "自动", "dv_room": "室内 {n}°", "dv_failed": "没有成功，请再试一次",
    "ac_cool": "制冷", "ac_dry": "除湿", "ac_fan_only": "送风", "ac_heat": "制热", "ac_auto": "自动", "ac_heat_cool": "自动", "ac_on": "开冷气", "ac_off": "关冷气",
    "fm_silent": "静音", "fm_low": "低", "fm_medium": "中", "fm_high": "高", "fm_full": "最强",
    "fn_nature": "自然风", "fn_sleep": "睡眠", "fn_reverse": "反转", "fn_on": "开风扇", "fn_off": "关风扇",
    "lt_bright": "亮度", "lt_temp": "色温", "lt_warm": "暖光", "lt_neutral": "自然光", "lt_cold": "白光", "lt_on": "开灯", "lt_off": "关灯",
    "mp_volume": "音量", "mp_idle": "没有播放", "mp_prev": "上一首", "mp_next": "下一首", "mp_play": "播放", "mp_pause": "暂停", "mp_mute": "静音", "mp_on": "打开", "mp_off": "关闭", "mp_louder": "音量加", "mp_softer": "音量减",
    "tv_back": "返回", "tv_home": "主页", "tv_up": "上", "tv_down": "下", "tv_left": "左", "tv_right": "右", "tv_screen": "熄屏", "tv_dark": "屏幕已熄", "tv_on": "开电视", "tv_off": "关电视", "tv_is_off": "电视已关，请用遥控器打开",
    "cw_title": "{a}窗帘", "cw_hint": "左右拖动窗帘，轻点开关", "cw_open_all": "全部打开", "cw_close_all": "全部关上", "cw_pct": "开 {n}%", "cw_opening": "正在打开…", "cw_closing": "正在关上…", "cw_sides": "左 {a} · 右 {b}", "cw_failed": "没有移动成功，请再试一次",
    "vm_sweeping": "扫地", "vm_mopping": "拖地", "vm_sweeping_and_mopping": "扫拖", "vm_mopping_after_sweeping": "先扫后拖",
    "vm_start": "开始清扫", "vm_resume": "继续清扫", "vm_pause": "暂停", "vm_dock": "回充", "vm_battery": "电量 {n}%", "vm_offline": "离线", "vm_washing": "洗拖布中", "vm_to_wash": "回去洗拖布",
    "vm_smart": "智能模式已开启，点选可改为手动", "vm_smart_run": "智能模式清扫中", "vm_locked": "本次清扫中无法更改", "vm_failed": "没有改成功，请再试一次",
    "away": "离家",
    "persons_title": "家人位置",
    "persons_home": "{n}/{t} 人在家",
    "p_home": "在家",
    "p_away": "在外",
    "p_since_left": "{d}前离开",
    "p_since_home": "{d}前到家",
    "dur_d": "{d} 天",
    "dur_dh": "{d} 天 {h} 时",
    "dur_over": "超过 {d} 天",
    "left_on": "{label}未关",
    "armed_home": "在家布防",
    "armed_away": "外出布防",
    "zone_detected": "{z}侦测到人",
    "zone_vehicle": "{z}侦测到车辆",
    "zone_tap": "点击查看{z}画面",
    "zone_present": "{z}有人",
    "hint_pick": "点击选择房间",
    "area_btn": "区域",
    "all_areas": "全部区域",
    "en_open": "能源面板",
    "en_charge": "充电",
    "en_discharge": "放电",
    "en_peak": "峰时",
    "en_offpeak": "谷时",
    "en_lowcarbon": "低碳",
    "power": "电源",
    "sleep": "睡眠模式",
    "tap_toggle": "点击切换",
    "sleep_confirm": "再点确认",
    "security": "安防",
    "hold_open": "按住开启",
    "visitor_bar": "有访客按门铃",
    "visitor_tap": "点击查看访客画面",
    "gate_alert_bar": "大门已开启",
    "gate_alert_tap": "点击关闭大门",
    "gate_cam": "前门",
    "more_items": "… 还有 {n} 项",
    "alerts_chip": "↑ 还有 {n} 项提醒",
    "map_chip": "↓ 继续滑动返回地图",
    "areas_chip": "↓ 继续滑动返回区域",
    "view": "查看 ›",
    "back": "返回",
    "close": "关闭",
    "bare_light": "灯",
    "s_running": "运行中",
    "s_rinsing": "漂洗中",
    "s_spinning": "脱水中",
    "s_dispensing": "投放洗剂",
    "s_drying": "烘干中",
    "s_cool_down": "冷却中",
    "s_cooling": "冷却中",
    "s_steam_softening": "蒸汽软化",
    "s_rinse_hold": "漂洗暂停",
    "s_refreshing": "清新中",
    "s_detecting": "检测中",
    "s_pause": "已暂停",
    "s_reserved": "预约中",
    "s_wrinkle_care": "防皱中",
    "s_error": "故障",
    "left_m": "剩 {m} 分",
    "left_hm": "剩 {h} 时 {m} 分",
    "s_end": "已完成",
    "s_initial": "待机",
    "s_power_off": "已关机",
    "appl_status": "状态",
    "appl_remaining": "剩余时间",
    "appl_finish": "预计完成",
    "appl_total": "总时长",
    "appl_cycles": "累计次数",
    "appl_more": "在 HA 中查看详情",
    "dur_m": "{m} 分钟",
    "dur_hm": "{h} 时 {m} 分"
  },
  en: {
    "bulbs": "{n} bulbs",
    "single": "Single light",
    "fan": "Fan",
    "climate": "A/C",
    "tv": "TV",
    "speaker": "Speaker",
    "tap_view": "Tap to view",
    "all_off": "All off",
    "sep": ", ",
    "on_list": "{names} on",
    "on_list_gate": "{names} open",
    "n_devices": "{n} devices",
    "other": "Other",
    "nothing_on": "Nothing is on right now.",
    "all_lights": "All lights",
    "all_off": "Turn all off",
    "all_off_confirm": "Tap again to confirm",
    "all_fans": "All fans",
    "exhaust": "Extract",
    "all_ac": "All A/C",
    "on": "On",
    "off": "Off",
    "gate_on": "Open",
    "lock_locked": "Locked", "lock_unlocked": "Unlocked", "lock_locking": "Locking…", "lock_unlocking": "Unlocking…", "lock_jammed": "Jammed", "lock_open": "Open", "lock_btn": "Lock", "lock_title": "Door lock", "lock_left": "{label} unlocked", "lock_recent": "Recent activity", "lock_unavailable": "Offline", "lock_door_open": "Door ajar", "lock_known": "{who} · {how} {at}", "lock_unknown": "Unrecognised {how} {id} {at}", "lock_temp": "Temporary password {at}", "lock_by_fingerprint": "fingerprint", "lock_by_password": "password", "lock_date": "{m}/{d}",
    "gate_off": "Closed",
    "gate_btn_on": "Close",
    "gate_confirm": "Tap again to open",
    "gate_confirm_short": "Confirm",
    "gate_keep": "Keep open",
    "gate_open_btn": "Open gate", "gate_close_btn": "Close gate", "gate_sent": "Sent", "gate_paused": "auto-close paused", "gate_bell": "Doorbell", "just_now": "just now",
    "zone_cam": "{z} camera",
    "controls": "Controls",
    "group_n_on": "{n} on",
    "group_none_on": "All off",
    "gate_btn_off": "Open",
    "c_closed": "Closed",
    "c_open": "Open",
    "c_part": "Open {a}/{b}",
    "curtain": "Curtain",
    "sheer": "Sheer",
    "watch": "Watch only",
    "talk": "Talk",
    "details": "Details",
    "dev_ac": "A/C",
    "cat_common": "Common areas",
    "cat_function": "Functional",
    "cat_room": "Rooms",
    "pick_area": "Select area",
    "n_areas": "{n} areas",
    "live": "Live view",
    "visitor_title": "Visitor",
    "visitor_status": "Someone rang the doorbell",
    "zone_title": "{z} live view",
    "zone_status": "Person detected",
    "power_title": "Power switches",
    "n_switches": "{n} switches",
    "alarm_title": "Security",
    "alarm_status": "Home alarm panel",
    "wx_title": "Weather",
    "wx_station": "Local station",
    "wx_forecast": "Forecast",
    "wx_offline": "Offline",
    "wx_temp": "Temperature",
    "wx_cond": "Condition",
    "wx_hum": "Humidity",
    "wx_wind": "Wind",
    "wx_lux": "Light",
    "wx_uv": "UV index",
    "w_clear-night": "Clear night",
    "w_sunny": "Sunny",
    "w_partlycloudy": "Partly cloudy",
    "w_cloudy": "Cloudy",
    "w_rainy": "Rainy",
    "vacuum": "Vacuum",
    "vacuum_busy": "{name} cleaning",
    "vacuum_error": "{name} fault",
    "vacuum_paused": "{name} paused",
    "vacuum_fault": "{name} {fault}",
    "vf_tank_dry": "Tank dry",
    "vf_tank_off": "Tank missing",
    "vf_dirty_full": "Dirty tank full",
    "vf_dirty_off": "Dirty tank missing",
    "vf_drain": "Drain error",
    "vf_pump": "Pump fault",
    "vf_mop_off": "Mop fell off",
    "vf_mop_take": "Remove mop",
    "vf_mop_miss": "Mop missing",
    "vf_mop_stuck": "Mop stalled",
    "vf_board": "Washboard error",
    "vf_board_clean": "Clean washboard",
    "vf_wash_fail": "Wash failed",
    "vf_bag_full": "Dust bag full",
    "vf_bin_off": "Dust bin missing",
    "vf_filter": "Filter blocked",
    "vf_brush": "Brush tangled",
    "vf_side": "Side brush tangled",
    "vf_stuck": "Stuck",
    "vf_wheel_stuck": "Wheel stuck",
    "vf_lifted": "Lifted",
    "vf_tilt": "Tilted",
    "vf_slip": "Slipping",
    "vf_carpet": "Move off carpet",
    "vf_blocked": "Route blocked",
    "vf_zone": "In no-go zone",
    "vf_hidden": "In hidden area",
    "vf_no_dock": "Dock not found",
    "vf_dock_off": "Dock off",
    "vf_return_fail": "Return failed",
    "vf_batt_low": "Low battery",
    "vf_batt": "Battery fault",
    "vf_sensor": "Sensor error",
    "vf_internal": "Internal fault",
    "vf_unknown": "fault",
    "vs_docked": "Docked",
    "vs_cleaning": "Cleaning",
    "vs_returning": "Returning",
    "vs_idle": "Idle",
    "vs_paused": "Paused",
    "sp_playing": "Playing",
    "sp_paused": "Paused",
    "vs_error": "Error",
    "dv_on": "On", "dv_off": "Off", "dv_speed": "Fan speed", "dv_level": "Speed {n}", "dv_auto": "Auto", "dv_room": "Room {n}°", "dv_failed": "That didn't work, please try again",
    "ac_cool": "Cool", "ac_dry": "Dry", "ac_fan_only": "Fan", "ac_heat": "Heat", "ac_auto": "Auto", "ac_heat_cool": "Auto", "ac_on": "Turn on", "ac_off": "Turn off",
    "fm_silent": "Silent", "fm_low": "Low", "fm_medium": "Medium", "fm_high": "High", "fm_full": "Max",
    "fn_nature": "Natural", "fn_sleep": "Sleep", "fn_reverse": "Reverse", "fn_on": "Turn on", "fn_off": "Turn off",
    "lt_bright": "Brightness", "lt_temp": "Colour temperature", "lt_warm": "Warm", "lt_neutral": "Neutral", "lt_cold": "Cool", "lt_on": "Turn on", "lt_off": "Turn off",
    "mp_volume": "Volume", "mp_idle": "Nothing playing", "mp_prev": "Previous", "mp_next": "Next", "mp_play": "Play", "mp_pause": "Pause", "mp_mute": "Mute", "mp_on": "Turn on", "mp_off": "Turn off", "mp_louder": "Volume up", "mp_softer": "Volume down",
    "tv_back": "Back", "tv_home": "Home", "tv_up": "Up", "tv_down": "Down", "tv_left": "Left", "tv_right": "Right", "tv_screen": "Screen off", "tv_dark": "Screen off", "tv_on": "Turn on", "tv_off": "Turn off", "tv_is_off": "The TV is off, use its remote to turn it on",
    "cw_title": "{a} curtains", "cw_hint": "Drag a curtain, or tap to open / close", "cw_open_all": "Open all", "cw_close_all": "Close all", "cw_pct": "Open {n}%", "cw_opening": "Opening…", "cw_closing": "Closing…", "cw_sides": "Left {a} · Right {b}", "cw_failed": "It didn't move, please try again",
    "vm_sweeping": "Vacuum", "vm_mopping": "Mop", "vm_sweeping_and_mopping": "Vacuum + mop", "vm_mopping_after_sweeping": "Vacuum, then mop",
    "vm_start": "Start cleaning", "vm_resume": "Resume", "vm_pause": "Pause", "vm_dock": "Dock", "vm_battery": "Battery {n}%", "vm_offline": "Offline", "vm_washing": "Washing the mop", "vm_to_wash": "Going to wash the mop",
    "vm_smart": "Smart mode is on, tap one to choose yourself", "vm_smart_run": "Cleaning in smart mode", "vm_locked": "Can't be changed during this run", "vm_failed": "That didn't change, please try again",
    "away": "Away",
    "persons_title": "Family",
    "persons_home": "{n}/{t} home",
    "p_home": "Home",
    "p_away": "Away",
    "p_since_left": "left {d} ago",
    "p_since_home": "arrived {d} ago",
    "dur_d": "{d} d",
    "dur_dh": "{d}d {h}h",
    "dur_over": "over {d} d",
    "left_on": "{label} still on",
    "armed_home": "Armed home",
    "armed_away": "Armed away",
    "zone_detected": "Person at {z}",
    "zone_vehicle": "Vehicle at {z}",
    "zone_tap": "Tap to view {z}",
    "zone_present": "Someone in {z}",
    "hint_pick": "Tap to pick a room",
    "area_btn": "Areas",
    "all_areas": "All areas",
    "en_open": "Energy dashboard",
    "en_charge": "chg",
    "en_discharge": "dis",
    "en_peak": "Peak",
    "en_offpeak": "Off-peak",
    "en_lowcarbon": "Low-carbon",
    "power": "Power",
    "sleep": "Sleep mode",
    "tap_toggle": "Tap to toggle",
    "sleep_confirm": "Tap again to confirm",
    "security": "Security",
    "hold_open": "Hold to open",
    "visitor_bar": "Someone rang the doorbell",
    "visitor_tap": "Tap to see the visitor",
    "gate_alert_bar": "Gate is open",
    "gate_alert_tap": "Tap to close the gate",
    "gate_cam": "Front door",
    "more_items": "… {n} more",
    "alerts_chip": "↑ {n} alerts",
    "map_chip": "↓ Keep scrolling for the map",
    "areas_chip": "↓ Keep scrolling for areas",
    "view": "View ›",
    "back": "Back",
    "close": "Close",
    "bare_light": "Light",
    "s_running": "Running",
    "s_rinsing": "Rinsing",
    "s_spinning": "Spinning",
    "s_dispensing": "Dispensing",
    "s_drying": "Drying",
    "s_cool_down": "Cooling down",
    "s_cooling": "Cooling",
    "s_steam_softening": "Steam softening",
    "s_rinse_hold": "Rinse hold",
    "s_refreshing": "Refreshing",
    "s_detecting": "Detecting",
    "s_pause": "Paused",
    "s_reserved": "Scheduled",
    "s_wrinkle_care": "Wrinkle care",
    "s_error": "Error",
    "left_m": "{m} min left",
    "left_hm": "{h}h {m}m left",
    "s_end": "Finished",
    "s_initial": "Standby",
    "s_power_off": "Off",
    "appl_status": "Status",
    "appl_remaining": "Time left",
    "appl_finish": "Finishes at",
    "appl_total": "Cycle length",
    "appl_cycles": "Cycles",
    "appl_more": "Open in HA",
    "dur_m": "{m} min",
    "dur_hm": "{h}h {m}m"
  }
};

// ---- floor plan ----------------------------------------------------------
// Draws the card's `floorplan` config as an oblique 3D plan: floors stay
// square and walls stand up, leaning by `lean` per `wall_height`, so a wall's
// top is drawn shifted up-left by its height. Rooms are on the upper storey
// (raised by `storey`) unless `ground: true`. Coordinates are plan units at
// any scale; `view` is the visible box [x, y, w, h]. Returns the SVG markup
// plus where each area's icon goes (as fractions of the view box).
function fccFloorplan(fp) {
  var H = fp.wall_height || 26, DX = fp.lean != null ? fp.lean : -8, T = fp.wall || 6, E = fp.storey || 0;
  var shift = function (h) { return [DX * h / H, -h]; };
  var LIFT = shift(E);
  var mv = function (q, o) { return [q[0] + o[0], q[1] + o[1]]; };
  var key2 = function (a, b) { return [String(a), String(b)].sort().join("|"); };
  var pts = function (a) { return a.map(function (p) { return Math.round(p[0] * 10) / 10 + "," + Math.round(p[1] * 10) / 10; }).join(" "); };
  var P = function (cls, a, extra) { return '<polygon class="' + cls + '" points="' + pts(a) + '"' + (extra || "") + "/>"; };
  var Ln = function (cls, a, b) { return '<line class="' + cls + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; };
  var esc = function (s) { return String(s).replace(/"/g, "&quot;"); };
  var setOf = function (list) { var s = {}; (list || []).forEach(function (l) { s[key2(l[0], l[1])] = 1; }); return s; };
  var OPEN = setOf(fp.open), INTERNAL = setOf(fp.partitions);
  var view = [-DX, H], faces = function (n) { return n[0] * view[0] + n[1] * view[1] > 0; };
  var rooms = fp.rooms || [];

  // walls of one level, painted lowest layer first, back to front within a layer
  function walls() {
    var items = [], seen = {};
    function add(a, b, h, t, layer) {
      h = h || H; t = t || T;
      var k0 = key2(a, b);
      if (h === H && INTERNAL[k0]) { h = fp.partition_height || 7; t = 3; layer = h; }
      if (layer == null) layer = h;
      var k = k0 + "|" + h;
      if (seen[k] || (h === H && OPEN[k0])) return;
      seen[k] = 1;
      items.push({ a: a, b: b, h: h, t: t, layer: layer, y: Math.max(a[1], b[1]), hz: Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1]) ? 1 : 0 });
    }
    // another wall of the same height continuing in line from point p
    function onward(it, p, d) {
      return items.some(function (o) {
        if (o === it || o.svg || o.h !== it.h) return false;
        var at = Math.hypot(o.a[0] - p[0], o.a[1] - p[1]) < 0.5 || Math.hypot(o.b[0] - p[0], o.b[1] - p[1]) < 0.5;
        var l = Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]);
        return at && Math.abs(((o.b[0] - o.a[0]) * d[1] - (o.b[1] - o.a[1]) * d[0]) / l) < 0.01;
      });
    }
    // inner corner: a wall of at least this height leaving point p toward the side
    // face's normal m covers that face up to its own surface (returns its half width)
    function inner(it, p, m) {
      var w = 0;
      items.forEach(function (o) {
        if (o === it || !o.a || o.h < it.h) return;
        [[o.a, o.b], [o.b, o.a]].forEach(function (s) {
          var l = Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]);
          // p may be an end of o or lie along it (T junction), as long as o carries on toward m
          var u = [(s[1][0] - s[0][0]) / l, (s[1][1] - s[0][1]) / l], q = [p[0] - s[0][0], p[1] - s[0][1]], at = q[0] * u[0] + q[1] * u[1];
          if (at > -0.5 && at < l - 1 && Math.abs(q[0] * u[1] - q[1] * u[0]) < 0.5 && u[0] * m[0] + u[1] * m[1] > 0.99) w = Math.max(w, o.t / 2);
        });
      });
      return w;
    }
    function block(it) {
      var a = it.a, b = it.b, e = it.t / 2, o = shift(it.h), U = function (q) { return mv(q, o); };
      var len = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n = [-d[1], d[0]];
      // footprint, extended by half a thickness at both ends so corners close
      var A = [a[0] - d[0] * e, a[1] - d[1] * e], B = [b[0] + d[0] * e, b[1] + d[1] * e];
      if (atPost(a)) A = [a[0] + d[0] * GP, a[1] + d[1] * GP];
      if (atPost(b)) B = [b[0] - d[0] * GP, b[1] - d[1] * GP];
      var off = function (q, k) { return [q[0] + n[0] * e * k, q[1] + n[1] * e * k]; };
      var q = [off(A, -1), off(B, -1), off(B, 1), off(A, 1)], f = "";
      var face = function (p, r, nn) { f += P(Math.abs(nn[1]) >= Math.abs(nn[0]) ? "f-wf" : "f-ws", [p, r, U(r), U(p)]); };
      var k = faces(n) ? 1 : -1, m = [n[0] * k, n[1] * k], wa = inner(it, a, m), wb = inner(it, b, m);
      var sa = wa ? off([a[0] + d[0] * wa, a[1] + d[1] * wa], k) : off(A, k);
      var sb = wb ? off([b[0] - d[0] * wb, b[1] - d[1] * wb], k) : off(B, k);
      face(sa, sb, m);
      // thin railings butt into walls: no end faces; nor where the wall carries straight on
      if (it.t > 3) { if (faces(d)) { if (!onward(it, b, d)) face(q[1], q[2], d); } else if (!onward(it, a, d)) face(q[0], q[3], [-d[0], -d[1]]); }
      return { f: f, c: P("f-wt", q.map(U)) };
    }
    return {
      add: add, items: items,
      mitre: function (p, h, t, layer) {
        h = h || H; t = t || T; p = p.slice();
        var cut = function (i, j) { var l = Math.hypot(p[j][0] - p[i][0], p[j][1] - p[i][1]); p[i] = [p[i][0] + (p[j][0] - p[i][0]) * GP / l, p[i][1] + (p[j][1] - p[i][1]) * GP / l]; };
        if (atPost(p[0])) cut(0, 1);
        if (atPost(p[p.length - 1])) cut(p.length - 1, p.length - 2);
        var dirs = mitreDirs(p), off = mitreOff(p, dirs, t / 2), U = function (q) { return mv(q, shift(h)); };
        dirs.forEach(function (d, i) {
          var a = p[i], b = p[i + 1], n = nrm(d), sd = faces(n) ? "l" : "r", fa = off[i][sd], fb = off[i + 1][sd];
          items.push({ a: a, b: b, h: h, t: t, layer: layer == null ? h : layer, y: Math.max(a[1], b[1]), hz: Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1]) ? 1 : 0,
            svg: function () { return P(Math.abs(n[1]) >= Math.abs(n[0]) ? "f-wf" : "f-ws", [fa, fb, U(fb), U(fa)]); },
            top: P("f-wt", [off[i].l, off[i + 1].l, off[i + 1].r, off[i].r].map(U)) });
        });
      },
      line: function (p, h, t, layer, closed) { for (var i = 0; i < p.length - (closed ? 0 : 1); i++) add(p[i], p[(i + 1) % p.length], h, t, layer); },
      draw: function () {
        var layers = [];
        items.forEach(function (it) { if (layers.indexOf(it.layer) < 0) layers.push(it.layer); });
        return layers.sort(function (a, b) { return a - b; }).map(function (L) {
          var f = "", c = "";
          items.filter(function (it) { return it.layer === L; }).sort(function (p, q) { return p.y - q.y || p.hz - q.hz; }).forEach(function (it) {
            var r = it.svg ? { f: it.svg(), c: it.top || "" } : block(it);
            f += r.f; c += r.c;
          });
          return f + c;
        }).join("");
      }
    };
  }

  // a polyline wall with mitred joints, so its corners meet as one wall
  var nrm = function (d) { return [-d[1], d[0]]; };
  function mitreDirs(p) { return p.slice(1).map(function (q, i) { var a = p[i], l = Math.hypot(q[0] - a[0], q[1] - a[1]); return [(q[0] - a[0]) / l, (q[1] - a[1]) / l]; }); }
  // both edges of a wall of thickness 2e along polyline p, corners mitred
  function mitreOff(p, dirs, e) {
    return p.map(function (q, i) {
      var n = [dirs[i - 1], dirs[i]].filter(Boolean).map(nrm);
      var m = [n.reduce(function (s, v) { return s + v[0]; }, 0) / n.length, n.reduce(function (s, v) { return s + v[1]; }, 0) / n.length];
      var ml = Math.hypot(m[0], m[1]); m = [m[0] / ml, m[1] / ml];
      var k = e / (m[0] * n[0][0] + m[1] * n[0][1]);
      return { l: [q[0] + m[0] * k, q[1] + m[1] * k], r: [q[0] - m[0] * k, q[1] - m[1] * k] };
    });
  }
  function mitred(p, h, t) {
    var e = t / 2, o = shift(h), U = function (q) { return mv(q, o); }, out = "";
    var dirs = mitreDirs(p), off = mitreOff(p, dirs, e);
    dirs.forEach(function (d, i) {
      var n = nrm(d), s = faces(n) ? "l" : "r", a = off[i][s], b = off[i + 1][s];
      out += P(Math.abs(n[1]) >= Math.abs(n[0]) ? "f-wf" : "f-ws", [a, b, U(b), U(a)]);
    });
    return out + P("f-wt", off.map(function (x) { return x.l; }).concat(off.slice().reverse().map(function (x) { return x.r; })).map(U));
  }

  function box(p, r, h, top) {
    var U = function (q) { return mv(q, shift(h)); };
    var tl = [p[0] - r, p[1] - r], tr = [p[0] + r, p[1] - r], br = [p[0] + r, p[1] + r], bl = [p[0] - r, p[1] + r];
    return P("f-wf", [bl, br, U(br), U(bl)]) + P("f-ws", [tr, br, U(br), U(tr)]) + P(top || "f-wt", [tl, tr, br, bl].map(U));
  }

  function stairs(r) {
    var s = r.stairs, y0 = s.y[0], y1 = s.y[1], out = "";
    (s.runs || []).forEach(function (run) {
      var a = run[0], b = run[1], n = run[2], s0 = run[3], s1 = run[4], k = Math.max(n, 1), w = (b - a) / k;
      for (var i = 0; i < k; i++) {
        var x = a + i * w, sh = s0 + (s1 - s0) * (k > 1 ? i / (k - 1) : 0);
        out += P("f-step", [[x, y0], [x + w, y0], [x + w, y1], [x, y1]], ' style="fill-opacity:' + sh.toFixed(2) + '"');
        if (n) out += Ln("f-nose", [x, y0], [x, y1]);
      }
    });
    return out;
  }

  function roomSVG(r) {
    var s = '<g class="f-rm" data-room="' + esc(r.id) + '">' + P("f-fl f-" + (r.floor || "room"), r.points);
    // no area: not part of this floor (e.g. another floor's stair), drawn faded and hatched
    if (!r.area) return '<g class="f-rm f-na" data-room="' + esc(r.id) + '">' + P("f-fl f-" + (r.floor || "room"), r.points) +
      (r.stairs ? stairs(r) : "") + P("f-hatch", r.points, ' fill="url(#fpNA)"') + "</g>";
    (r.patches || []).forEach(function (pa) { s += P("f-" + (pa.fill || "grass"), pa.points); });
    if (r.stairs) s += stairs(r);
    // day-time dimming of an unlit indoor room (`floorplan.dim_unlit`): a dark overlay, faded in by _fpRender
    var inside = !r.ground && r.floor !== "terrace" && r.floor !== "court";
    var glow = (inside ? P("f-dim", r.points) : "") + P("f-glow", r.points, ' fill="url(#fpG-' + safe(r.id) + ')"');
    // colour accent: an RGB light in colour mode glows as a soft edge along the walls
    // a thin band along the walls, a little narrower in small rooms
    var xs = r.points.map(function (q) { return q[0]; }), ys = r.points.map(function (q) { return q[1]; });
    var bw = Math.max(4, Math.min(8, 0.12 * Math.min(Math.max.apply(0, xs) - Math.min.apply(0, xs), Math.max.apply(0, ys) - Math.min.apply(0, ys))));
    // layered strokes (vector, no blur raster) fade from the wall into the room
    var layers = "";
    for (var i = 0; i < 14; i++) layers += P("", r.points, ' style="stroke-width:' + (2 * bw * (1 - i / 14)).toFixed(1) + '"');
    // drawn under the white glow, so a white light still reads on top of a strip
    return s + '<g class="f-accent" clip-path="url(#fpC-' + safe(r.id) + ')">' + layers + "</g>" + glow + "</g>";
  }
  var safe = function (id) { return String(id).replace(/[^a-zA-Z0-9_-]/g, "_"); };
  // rooms without an area (e.g. a stair that belongs to another floor) are drawn but not tappable
  var hit = function (r) { return r.area ? P("f-hit", r.points, ' data-area="' + esc(r.area) + '"') : ""; };

  // folding gate: closed = panels in a line across the opening; open = folded
  // into a V at each post, sticking out on the `outside` side
  // returns the near-post half (post a + its panels) and the far-post half
  // (post b's panels + post b) separately, so each is depth-sorted with the walls
  function gate(g, open) {
    var a = g.a, b = g.b, h = g.height || 14, n = g.panels || 4, A = "", B = "";
    var panel = function (p0, p1) {
      var s = P("f-gp", [p0, p1, mv(p1, shift(h)), mv(p0, shift(h))]);
      for (var i = 1; i < 5; i++) { var o = shift(h * i / 5); s += Ln("f-gs", mv(p0, o), mv(p1, o)); }
      return s;
    };
    A += box(a, GP, (g.wall || h) + 3);
    var len = Math.hypot(b[0] - a[0], b[1] - a[1]) / n;
    if (!open) {
      for (var i = 0; i < n; i++) A += panel([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n], [a[0] + (b[0] - a[0]) * (i + 1) / n, a[1] + (b[1] - a[1]) * (i + 1) / n]);
    } else {
      var sx = g.outside === "right" ? 1 : -1, ux = (b[0] - a[0]) / (len * n), uy = (b[1] - a[1]) / (len * n);
      [[a, 1], [b, -1]].forEach(function (hd) {
        // hinged at the face of the post, not its centre, so the panels meet the post cleanly
        var hinge = [hd[0][0] + hd[1] * ux * GP, hd[0][1] + hd[1] * uy * GP], dir = hd[1] * (b[1] >= a[1] ? 1 : -1);
        var fold = [hinge[0] + sx * len * 0.97, hinge[1] + dir * len * 0.24], back = [hinge[0], hinge[1] + dir * len * 0.48];
        if (hd[1] > 0) A += panel(hinge, fold) + panel(fold, back); else B += panel(fold, back) + panel(hinge, fold);
      });
    }
    return { a: A, b: B + box(b, GP, (g.wall || h) + 3) };
  }
  var GP = 4.5, POSTS = fp.gate ? [fp.gate.a, fp.gate.b] : [];
  var atPost = function (q) { return POSTS.some(function (p) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < 1; }); };
  // the gate as two items in a wall list, so walls in front of a post are drawn over it
  function addGate(wl) {
    var g = fp.gate, c = gate(g, false), o = gate(g, true), L = (g.wall || g.height || 14);
    var wrap = function (k) { return '<g class="f-gate f-gate-closed">' + c[k] + '</g><g class="f-gate f-gate-open">' + o[k] + "</g>"; };
    wl.items.push({ layer: L, y: g.a[1] + GP, hz: 0, svg: function () { return ""; }, top: wrap("a") });
    wl.items.push({ layer: L, y: g.b[1] + GP, hz: 0, svg: function () { return ""; }, top: wrap("b") });
  }

  // ground level
  var gr = "";
  (fp.verge || []).forEach(function (p) { gr += P("f-verge", p); });
  (fp.paving || []).forEach(function (p) { gr += P("f-pave", p); });
  if (fp.site) gr += P("f-plinth", fp.site.map(function (q) { return [q[0], q[1] + 12]; })) + P("f-ground", fp.site);
  rooms.filter(function (r) { return r.ground; }).forEach(function (r) { gr += roomSVG(r); });
  if (fp.shadow && E) {
    var so = fp.shadow_offset || [16, 12];
    gr += '<g' + (fp.site ? ' clip-path="url(#fpClip)"' : "") + ">" + P("f-cast", fp.shadow.map(function (q) { return mv(q, so); }), ' filter="url(#fpSoft)"') + "</g>";
  }
  var gw = walls(), front = "";
  (fp.ground_walls || []).forEach(function (w) {
    if (w.front) front += mitred(w.points, w.height || 8, w.thickness || 5);
    else if (w.mitre) gr += mitred(w.points, w.height || 8, w.thickness || 5);
    else gw.line(w.points, w.height || 8, w.thickness || 5, w.layer, w.closed);
  });
  // single-level plan: the site wall is drawn with the house walls, so the gate goes in with them
  var flat = !fp.storey;
  if (fp.gate && !flat) addGate(gw);
  gr += gw.draw();
  rooms.filter(function (r) { return r.ground; }).forEach(function (r) { gr += hit(r); });

  // the storey below the upper floor: faces of the house block, posts
  var bk = "";
  if (E) {
    var hs = fp.house || [];
    hs.forEach(function (a, i) {
      var b = hs[(i + 1) % hs.length], n = [b[1] - a[1], a[0] - b[0]];
      if (!faces(n)) return;
      bk += P(Math.abs(n[1]) >= Math.abs(n[0]) ? "f-wf" : "f-ws", [a, b, mv(b, LIFT), mv(a, LIFT)]);
    });
    (fp.posts || []).forEach(function (p) { bk += P("f-ws", [p, [p[0] + 5, p[1]], mv([p[0] + 5, p[1]], LIFT), mv(p, LIFT)]); });
  }

  function segDist(q, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
  }
  // upper level
  var up = "";
  if (E) {
    (fp.slab || []).forEach(function (p) { up += P("f-wf", p); });
    (fp.slab_edges || []).forEach(function (s) { var d = shift(-(s.drop || 7)); up += P("f-wf", [s.points[0], s.points[1], mv(s.points[1], d), mv(s.points[0], d)]); });
  }
  rooms.filter(function (r) { return !r.ground; }).forEach(function (r) { up += roomSVG(r); });
  (fp.dashed || []).forEach(function (p) { up += P("f-dash", p); });
  (fp.dividers || []).forEach(function (l) {
    var mid = [(l[0] + l[2]) / 2, (l[1] + l[3]) / 2];
    var by = rooms.filter(function (r) { return !r.ground && r.points.some(function (a, i) { return segDist(mid, a, r.points[(i + 1) % r.points.length]) < 4; }); });
    up += '<line class="f-div" data-rooms="' + esc(by.map(function (r) { return r.id; }).join(" ")) + '" x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] + '"/>';
  });
  var uw = walls();
  rooms.filter(function (r) { return !r.ground && r.walls; }).forEach(function (r) { uw.line(r.points, H, T, null, true); });
  (fp.walls || []).forEach(function (w) { if (w.mitre) uw.mitre(w.points, w.height, w.thickness, w.layer); else uw.line(w.points, w.height, w.thickness, w.layer, w.closed); });
  (fp.furniture || []).forEach(function (f) {
    var x0 = f.points[0], y0 = f.points[1], x1 = f.points[2], y1 = f.points[3];
    uw.items.push({ layer: H, y: y1, hz: 0, svg: function () {
      var o = shift(f.height || H / 2), U = function (q) { return mv(q, o); }, s = "";
      s += P("f-cupf", [[x0, y1], [x1, y1], U([x1, y1]), U([x0, y1])]) + P("f-cups", [[x1, y0], [x1, y1], U([x1, y1]), U([x1, y0])]);
      s += P("f-cupt", [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(U));
      for (var y = y0 + (f.seam || 22); y < y1; y += f.seam || 22) s += Ln("f-cupl", U([x0, y]), U([x1, y]));
      return s;
    } });
  });
  if (fp.gate && flat) addGate(uw);
  up += uw.draw();
  rooms.filter(function (r) { return !r.ground; }).forEach(function (r) { up += hit(r); });

  // icon spot per area: the centre of all its rooms (only the visible part of a
  // room counts), nudged to the nearest spot clear of the walls; `icons` pins it
  var inside = function (q, p) {
    var c = false;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++) {
      if ((p[i][1] > q[1]) !== (p[j][1] > q[1]) && q[0] < (p[j][0] - p[i][0]) * (q[1] - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
    }
    return c;
  };
  function centre(polys) {
    var A = 0, X = 0, Y = 0;
    polys.forEach(function (p) { p.forEach(function (a, i) { var b = p[(i + 1) % p.length], c = a[0] * b[1] - b[0] * a[1]; A += c; X += (a[0] + b[0]) * c; Y += (a[1] + b[1]) * c; }); });
    var c = [X / (3 * A), Y / (3 * A)], CL = 18;
    var clear = function (q) { return polys.some(function (p) { return inside(q, p) && p.every(function (v, i) { return segDist(q, v, p[(i + 1) % p.length]) >= CL; }); }); };
    if (clear(c)) return c;
    var best = c, bd = 1e9;
    polys.forEach(function (p) {
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; });
      for (var x = Math.min.apply(0, xs); x <= Math.max.apply(0, xs); x += 3)
        for (var y = Math.min.apply(0, ys); y <= Math.max.apply(0, ys); y += 3) {
          var d = Math.hypot(x - c[0], y - c[1]);
          if (d < bd && clear([x, y])) { bd = d; best = [x, y]; }
        }
    });
    return best;
  }
  var vb = fp.view || [0, 0, 1000, 600], pins = [], areas = [];
  rooms.forEach(function (r) { if (r.area && areas.indexOf(r.area) < 0) areas.push(r.area); });
  areas.forEach(function (id) {
    var rs = rooms.filter(function (r) { return r.area === id; });
    var c = (fp.icons || {})[id] || centre(rs.map(function (r) { return r.visible || r.points; }));
    if (!rs[0].ground) c = mv(c, LIFT);
    pins.push({ area: id, x: (c[0] - vb[0]) / vb[2], y: (c[1] - vb[1]) / vb[3] });
  });

  var svg = '<svg class="fp-svg" viewBox="' + vb.join(" ") + '" preserveAspectRatio="xMidYMid meet">' +
    '<defs>' + rooms.map(function (r) {
      var c = "rgb(var(--fpg-" + safe(r.id) + ",var(--fp-glow)))";
      return '<radialGradient id="fpG-' + safe(r.id) + '" cx="50%" cy="55%" r="65%"><stop offset="0" style="stop-color:' + c + ';stop-opacity:.6"/><stop offset=".6" style="stop-color:' + c + ';stop-opacity:.22"/><stop offset="1" style="stop-color:' + c + ';stop-opacity:0"/></radialGradient>';
    }).join("") + rooms.map(function (r) { return '<clipPath id="fpC-' + safe(r.id) + '">' + P("", r.points) + "</clipPath>"; }).join("") +
    '<filter id="fpSoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>' +
    '<pattern id="fpNA" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="f-hl" x1="0" y1="0" x2="0" y2="9"/></pattern>' +
    (fp.site ? '<clipPath id="fpClip">' + P("", fp.site) + "</clipPath>" : "") + "</defs>" +
    "<g>" + gr + "</g><g>" + bk + front + '</g><g transform="translate(' + LIFT[0] + " " + LIFT[1] + ')">' + up + "</g></svg>";
  return { svg: svg, view: vb, pins: pins };
}

// A light's colour as [r, g, b, strength 0..1]. `override` (Kelvin or [r, g, b])
// wins; otherwise HA's rgb_color (also set for colour-temperature lights), then
// color_temp_kelvin, then `fallback` for on/off lights (default 4500 K, soft neutral white).
function fccLightColour(st, override, fallback) {
  var a = (st && st.attributes) || {}, k = a.color_temp_kelvin, c = a.rgb_color;
  var bri = a.brightness != null ? Math.max(0.15, a.brightness / 255) : 1;
  if (override != null) { if (Array.isArray(override)) c = override; else { c = null; k = +override; } }
  else if (!(Array.isArray(c) && c.length === 3) && !k) {
    if (Array.isArray(fallback)) c = fallback; else k = +fallback || 4500;
  }
  if (Array.isArray(c) && c.length === 3) return [c[0], c[1], c[2], bri];
  // Tanner Helland's blackbody approximation
  var t = k / 100, r, g, b;
  r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332);
  g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * Math.pow(t - 60, -0.0755);
  b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
  var cl = function (v) { return Math.max(0, Math.min(255, Math.round(v))); };
  return [cl(r), cl(g), cl(b), bri];
}
// Is the light showing a colour (RGB light in a colour mode), as opposed to white?
function fccIsColour(st, rgb) {
  var mode = st && st.attributes && st.attributes.color_mode;
  if (mode) return ["hs", "rgb", "xy", "rgbw", "rgbww"].indexOf(mode) >= 0 && fccSat(rgb) > 0.25;
  return fccSat(rgb) > 0.45;
}
function fccSat(c) { var mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx ? (mx - mn) / mx : 0; }

// Night: the light's own colour. Day: near-white light on a light floor would be
// invisible, so the colour is pushed away from white along its own direction
// (warm stays warm, cool stays cool), and plain white becomes a cool neutral.
function fccGlowTint(rgb, dark) {
  if (dark) return rgb.map(Math.round);
  var dist = 255 - Math.min(rgb[0], rgb[1], rgb[2]);
  if (dist < 18) return [214, 224, 238];
  var k = Math.min(1.8, Math.max(1, 70 / dist));
  return rgb.map(function (v) { return Math.max(0, Math.round(255 - (255 - v) * k)); });
}

// map pin corner badges (fan TL, AC TR, appliance BL, curtain BR): bold solid shapes that read at 10px (class f paths are filled), inline so they can differ from the sprite's line icons
// exhaust rings drawn as SVG circles whose radius is animated: SVG antialiases between pixels, so they glide
// on a desktop screen too (a CSS-scaled border steps from pixel to pixel at 1x)
var FCC_FP_EXH_RINGS = (function () {
  function ring(begin) {
    return '<circle class="a" cx="15.5" cy="15.5" r="14.75" opacity="0">' +
      '<animate attributeName="r" values="14.75;7.4" dur="2.4s" begin="' + begin + '" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .55 1"/>' +
      '<animate attributeName="opacity" values="0;.8;.35;0" keyTimes="0;.3;.85;1" dur="2.4s" begin="' + begin + '" repeatCount="indefinite"/></circle>';
  }
  return '<svg class="fp-exh" viewBox="0 0 31 31">' + ring("0s") + ring("1.2s") + '<circle class="s" cx="15.5" cy="15.5" r="11"/></svg>';
})();
var FCC_FP_BADGES = [
  ["fan", '<path class="f" transform="rotate(0 12 12)" d="M12 12C9 9.8 8 4 11.4 2.4 15 2 15.6 8 12 12z"/><path class="f" transform="rotate(120 12 12)" d="M12 12C9 9.8 8 4 11.4 2.4 15 2 15.6 8 12 12z"/><path class="f" transform="rotate(240 12 12)" d="M12 12C9 9.8 8 4 11.4 2.4 15 2 15.6 8 12 12z"/><circle class="f" cx="12" cy="12" r="2.6"/>'],
  ["ac", '<g stroke-width="2.3"><path transform="rotate(0 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(60 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(120 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(180 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(240 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(300 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/></g>'],
  ["media", '<path d="M8.5 2v5M15.5 2v5"/><path class="f" d="M4.5 7h15v4a7.5 7.5 0 0 1-15 0z"/><path d="M12 18v4"/>'],
  ["curtain", '<path d="M2 3.5h20"/><path class="f" d="M3 4h5c0 5-1 9-2.2 11.5l.6 5H3z"/><path class="f" d="M21 4h-5c0 5 1 9 2.2 11.5l-.6 5H21z"/>'],
  // media playing (top centre, replaces the old breathing ring) and exhaust fan (bottom centre: steam rising out through a ceiling vent)
  ["play", '<path class="f" d="M7.5 3.5v17l13-8.5z"/>'],
  ["exh", '<path d="M1.5 10h6.5M16 10h6.5" stroke-width="3.2"/><path d="M12 22c-2.2-2.2 2.2-3.8 0-6S14.2 12 12 10V3M8 7l4-4 4 4"/><path d="M4.5 22c-1.6-1.8 1.6-3 0-5M19.5 22c-1.6-1.8 1.6-3 0-5"/>']
].map(function (b) {
  // the exhaust's inward rings sit on its own badge, not round the whole room pin
  return '<i class="fp-d fp-d-' + b[0] + '"><svg viewBox="0 0 24 24">' + b[1] + '</svg>' + (b[0] === "exh" ? FCC_FP_EXH_RINGS : '') + '</i>';
}).join("");
// tile icons of the device sheets (24 x 24, stroked)
var FCC_DEV_ICON = {
  cool: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
  dry: '<path d="M12 3.5c3.4 4.2 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.1-5.8 5.5-10z"/>',
  fan_only: '<path d="M3 9h9.5a2.6 2.6 0 1 0-2.6-2.6M3 13h14.5a2.6 2.6 0 1 1-2.6 2.6M3 17h7"/>',
  heat: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  auto: '<path d="M4 12h16M12 4v16"/>',
  nature: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-13 14M5 19c2-5 5-8 9-9.5"/>',
  sleep: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
  reverse: '<path d="M4.5 12a7.5 7.5 0 0 1 13-5.1L20 9.5M20 4.5v5h-5M19.5 12a7.5 7.5 0 0 1-13 5.1L4 14.5M4 19.5v-5h5"/>',
  pause: '<path d="M8.5 5v14M15.5 5v14"/>', play: '<path d="M8 5v14l11-7z"/>',
  mute: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',
  screen: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 20.5h8M4 20 20 3"/>'
};
FCC_DEV_ICON.heat_cool = FCC_DEV_ICON.auto;
var FCC_FP_LIGHT = { "fp-ground": "#e2dbd0", "fp-plinth": "#c9c0b2", "fp-wall": "#ffffff", "fp-wall-face": "#d6cdbf", "fp-wall-side": "#bdb2a1", "fp-room": "#e9dfcd", "fp-wet": "#d5dadd", "fp-wood": "#e0caab", "fp-terrace": "#dbcdb9", "fp-court": "#ddd4c2", "fp-grass": "#c4d0ab", "fp-verge": "#d6dbc8", "fp-pave": "#bcb8b1", "fp-cast": "rgba(70,55,35,.28)", "fp-stair": "#d9d6d1", "fp-step": "#4f4a44", "fp-line": "#bfb7ab", "fp-gate": "#2e2b29", "fp-gate-slat": "#55504b", "fp-gate-frame": "#f5f3ef", "fp-cup-top": "#b38d66", "fp-cup-face": "#9b7653", "fp-cup-side": "#7e5e41", "fp-glow": "255,190,100", "fp-fan": "#9b4fc8", "fp-exh": "#1fa5d6", "fp-pres": "#7cc0f0", "fp-ac": "#2e78d2", "fp-media": "#4a4540", "fp-curtain": "#d9a900", "fp-play": "#14a39a" };
var FCC_FP_DARK = { "fp-ground": "#252220", "fp-plinth": "#151312", "fp-wall": "#6e665d", "fp-wall-face": "#4a443e", "fp-wall-side": "#38332f", "fp-room": "#37322c", "fp-wet": "#303336", "fp-wood": "#413529", "fp-terrace": "#2e2925", "fp-court": "#2b2723", "fp-grass": "#323d2a", "fp-verge": "#2a3224", "fp-pave": "#22201e", "fp-cast": "rgba(0,0,0,.55)", "fp-stair": "#4a4540", "fp-step": "#000000", "fp-line": "#2a2623", "fp-gate": "#1c1a19", "fp-gate-slat": "#4a4541", "fp-gate-frame": "#a6a199", "fp-cup-top": "#6a5240", "fp-cup-face": "#574334", "fp-cup-side": "#45352a", "fp-glow": "255,180,90", "fp-fan": "#c79cec", "fp-exh": "#6fcff0", "fp-pres": "#3f92d6", "fp-ac": "#78b0ef", "fp-media": "#ddd6cb", "fp-curtain": "#f0cc3e", "fp-play": "#3cc9bf" };

// forecast states the station's light reading may replace (fog, lightning, wind... are kept: light says nothing about them)
const FCC_SKY_STATES = ["sunny", "clear-night", "partlycloudy", "cloudy", "rainy", "pouring", "lightning-rainy"];
var FCC_RAIN_AVOID = "#fpMap,.badge,.occitem,.occupancybtn,.occcam,.pgchip,.mapchip,.radialtrigger,.qa-btn,.visitorbtn";
/* ---- rain overlay (ported from the rain-demo-v2 prototype) ----
   fccRainFx(host, canvas, mist) -> { applyWeather, setStyle, resize, pause, resume, styles }
   Styles: glass | fall | bokeh | puddle | storm. Driven only by applyWeather() (WS90 station states).
   Wind direction is deliberately unused: the lean is fixed (a phone screen has no compass facing). */
function fccRainFx(card, cv, mist) {
const ctx=cv.getContext('2d');
const rmMq=matchMedia('(prefers-reduced-motion: reduce)');
let rm=rmMq.matches;
let lite=false,lastDraw=0,W=420,H=760,dpr=1,mode='glass',lv=2,on=false,held=false,raf=0,last=0,T=0,th=null,offTimer=0;
/* ---------- helpers ---------- */
const R=Math.random,TAU=6.2832;
const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
const rgb=s=>{s=(s||'').trim();let m=s.match(/rgba?\(([^)]+)\)/);if(m)return m[1].split(',').slice(0,3).map(v=>+v);s=s.replace('#','');if(s.length===3)s=[...s].map(c=>c+c).join('');if(!/^[0-9a-f]{6}$/i.test(s))return null;return [0,2,4].map(i=>parseInt(s.slice(i,i+2),16))};
const rgba=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const WHITE=[255,255,255],BLACK=[0,0,0];
const lum=c=>(.2126*c[0]+.7152*c[1]+.0722*c[2])/255;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
// value at the current intensity lv (1 = drizzle, 2 = rain, 3 = heavy), linearly interpolated
const L3=(a,b,c)=>lv<2?a+(b-a)*(lv-1):b+(c-b)*(lv-2);

/* ---------- weather state: written ONLY by applyWeather() ---------- */
   // compass bearing the "window" looks toward; card config option later
const WX={label:'rain',sx:1,slant:.2,gust:.3,drift:0,fog:.6,night:1,speed:1};

/* ---------- theme + sprites (rebuilt only on theme change, never per frame) ---------- */
function readTheme(){
  const cs=getComputedStyle(card);
  const info=rgb(cs.getPropertyValue('--info'))||[140,163,184],accent=rgb(cs.getPropertyValue('--accent'))||[202,161,90],bg=rgb(cs.getPropertyValue('--bg'))||[19,13,7];
  const dark=lum(bg)<.45;
  th={info,accent,dark,
    hi:dark?mix(info,WHITE,.4):mix(info,BLACK,.15),      // streak / ring colour
    lo:dark?mix(info,BLACK,.65):mix(info,BLACK,.45)};     // shading colour
  th.drop=buildDrop();th.soft=buildSoft();th.bokeh=buildBokeh();th.tile=null;
  buildFogTarget();
}
// water bead on glass: acts as a tiny lens -> dark rim + dark top, bright caustic at the bottom, specular glint top-left
function buildDrop(){
  const S=96,Rr=36,cx=48,cy=44,c=mkC(S,S),g=c.getContext('2d'),I=th?th.info:[140,163,184],dark=th.dark,lo=th.lo;
  let gr=g.createRadialGradient(cx+Rr*.1,cy+Rr*.22,Rr*.55,cx+Rr*.1,cy+Rr*.22,Rr*1.18);
  gr.addColorStop(0,`rgba(0,0,0,${dark?.28:.14})`);gr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gr;g.beginPath();g.arc(cx+Rr*.1,cy+Rr*.22,Rr*1.18,0,TAU);g.fill();
  g.save();g.beginPath();g.arc(cx,cy,Rr,0,TAU);g.clip();
  gr=g.createLinearGradient(0,cy-Rr,0,cy+Rr);
  if(dark){gr.addColorStop(0,rgba(lo,.55));gr.addColorStop(.5,rgba(I,.16));gr.addColorStop(1,rgba(mix(I,WHITE,.5),.42))}
  else{gr.addColorStop(0,rgba(lo,.42));gr.addColorStop(.5,rgba(I,.10));gr.addColorStop(1,'rgba(255,255,255,.75)')}
  g.fillStyle=gr;g.fillRect(cx-Rr,cy-Rr,2*Rr,2*Rr);
  gr=g.createRadialGradient(cx,cy+Rr*.62,0,cx,cy+Rr*.62,Rr*.7);
  gr.addColorStop(0,`rgba(255,255,255,${dark?.6:.85})`);gr.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gr;g.fillRect(cx-Rr,cy-Rr,2*Rr,2*Rr);
  gr=g.createRadialGradient(cx,cy,Rr*.66,cx,cy,Rr);
  gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,rgba(lo,dark?.55:.5));
  g.fillStyle=gr;g.fillRect(cx-Rr,cy-Rr,2*Rr,2*Rr);
  g.restore();
  g.strokeStyle=dark?rgba(mix(I,WHITE,.35),.5):rgba(lo,.55);g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,Rr-.8,0,TAU);g.stroke();
  g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.ellipse(cx-Rr*.36,cy-Rr*.42,Rr*.17,Rr*.11,-.6,0,TAU);g.fill();
  g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(cx+Rr*.3,cy+Rr*.5,Rr*.07,0,TAU);g.fill();
  return {c,S,R:Rr,cx,cy};
}
// soft white blob (mist / glow)
function buildSoft(){const S=128,c=mkC(S,S),g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,S,S);return c}
// out-of-focus light disc: flat body, brighter rim, soft edge (one sprite per colour)
function buildBokeh(){
  const cols=th.dark?[[255,176,87],[255,196,120],th.accent,mix(th.info,WHITE,.3),[255,120,90],[150,220,170]]:[mix(th.info,WHITE,.55),[255,255,255],mix(th.accent,WHITE,.6)];
  return cols.map(col=>{const S=128,c=mkC(S,S),g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,62);
    gr.addColorStop(0,rgba(col,.55));gr.addColorStop(.72,rgba(col,.62));gr.addColorStop(.86,rgba(col,.9));gr.addColorStop(.93,rgba(col,.45));gr.addColorStop(1,rgba(col,0));
    g.fillStyle=gr;g.fillRect(0,0,S,S);return c});
}

/* ---------- condensation fog (low-res canvases, wiped by running drops, slowly re-fogs) ---------- */
const FS=4;let fogTgt,maskC,maskX,tmpC,tmpX,fogTick=0;
function buildFogTarget(){
  const fw=Math.ceil(W/FS),fh=Math.ceil(H/FS);
  fogTgt=mkC(fw,fh);const g=fogTgt.getContext('2d');
  const col=th.dark?mix(th.info,WHITE,.55):mix(th.info,WHITE,.88),[a0,a1,a2]=th.dark?[.05,.15,.2]:[.08,.26,.34];
  let gr=g.createRadialGradient(fw/2,fh*.42,Math.min(fw,fh)*.25,fw/2,fh*.45,Math.max(fw,fh)*.7);
  gr.addColorStop(0,rgba(col,a0));gr.addColorStop(1,rgba(col,a1));g.fillStyle=gr;g.fillRect(0,0,fw,fh);
  gr=g.createLinearGradient(0,fh*.7,0,fh);gr.addColorStop(0,rgba(col,0));gr.addColorStop(1,rgba(col,a2));g.fillStyle=gr;g.fillRect(0,0,fw,fh);
  if(!maskC||maskC.width!==fw||maskC.height!==fh){maskC=mkC(fw,fh);maskX=maskC.getContext('2d');tmpC=mkC(fw,fh);tmpX=tmpC.getContext('2d')}
}
function wipe(x,y,r,a){maskX.globalAlpha=a;maskX.fillStyle='#fff';maskX.beginPath();maskX.arc(x/FS,y/FS,Math.max(.7,r/FS),0,TAU);maskX.fill();maskX.globalAlpha=1}
function fogStep(dt){fogTick+=dt;if(fogTick>.25){fogTick=0;maskX.globalCompositeOperation='destination-out';maskX.fillStyle=`rgba(0,0,0,${(.012+.02*WX.fog).toFixed(3)})`;maskX.fillRect(0,0,maskC.width,maskC.height);maskX.globalCompositeOperation='source-over'}}
function fogDraw(a){tmpX.globalCompositeOperation='copy';tmpX.drawImage(fogTgt,0,0);tmpX.globalCompositeOperation='destination-out';tmpX.drawImage(maskC,0,0);
  ctx.imageSmoothingEnabled=true;ctx.globalAlpha=Math.min(1,a);ctx.drawImage(tmpC,0,0,W,H);if(a>1){ctx.globalAlpha=a-1;ctx.drawImage(tmpC,0,0,W,H)}ctx.globalAlpha=1}
function fogReset(){maskX.clearRect(0,0,maskC.width,maskC.height)}

/* =====================================================================
   STYLE 1: Window glass (enhanced)
   ===================================================================== */
const G={beads:[],rings:[],streaks:[],acc:0,o:null};
const GOPT={glass:{rate:[4,10,22],cap:240,fog:true,fogA:1,runR:4.6,pre:[25,60,100]},
            bokeh:{rate:[2.5,6,13],cap:150,fog:true,fogA:.7,runR:4.6,pre:[15,35,60]}};
function bead(x,y,r,res){return {x,y,r:res?r:0,tr:r,age:0,life:res?2+R()*5:9+R()*16,fade:1,run:false,res:!!res,hold:0,vx:0,dist:0,nextRes:8,ey:1,trail:null}}
function glassInit(){
  G.o=GOPT[mode];G.beads=[];G.rings=[];G.streaks=[];G.acc=0;fogReset();
  const n=Math.round(L3(...G.o.pre));for(let k=0;k<n;k++){const d=bead(R()*W,R()*H,.9+Math.pow(R(),2.2)*3.6);d.r=d.tr;d.age=R()*9;G.beads.push(d)}
}
function startRun(d){d.run=true;d.hold=.15+R()*1.2/Math.max(.5,d.r-3.5);d.trail=[{x:d.x,y:d.y}];d.dist=0;d.nextRes=6+R()*10}
function endRun(d){d.run=false;if(d.trail&&d.trail.length>2&&G.streaks.length<26)G.streaks.push({pts:d.trail,w:Math.max(1.2,d.r*.55),f:1});d.trail=null;d.ey=1}
function land(){
  const r=.8+Math.pow(R(),2.2)*5.4,x=R()*W,y=R()*H;
  G.rings.length<40&&G.rings.push({x,y,age:0,s:r});
  if(G.o.fog)wipe(x,y,r,.3);
  for(const q of G.beads){if(q.run)continue;const dx=q.x-x,dy=q.y-y,rr=q.r+r*.8;
    if(dx*dx+dy*dy<rr*rr){q.tr=Math.min(9.5,Math.sqrt(q.tr*q.tr+r*r));q.r=Math.max(q.r,q.tr*.85);q.age=Math.min(q.age,1);q.fade=1;q.res=false;q.life=Math.max(q.life,8);return}}
  if(G.beads.length>=G.o.cap)return;
  G.beads.push(bead(x,y,r));
  if(r>3.4&&R()<.6)for(let s=1+(R()*3|0);s>0;s--){const a=R()*TAU,dd=r*(1.6+R()*1.6),sb=bead(x+Math.cos(a)*dd,y+Math.sin(a)*dd,.5+R()*.8,true);sb.r=0;G.beads.push(sb)}
}
function glassStep(dt){
  const o=G.o,B=G.beads;
  G.acc+=dt*L3(...o.rate);while(G.acc>=1){G.acc--;land()}
  for(let k=B.length-1;k>=0;k--){
    const d=B[k];if(!d)continue;d.age+=dt;
    if(d.r<d.tr)d.r=Math.min(d.tr,d.r+Math.max(d.tr,2)*dt*6);
    if(d.run){
      if(d.hold>0){d.hold-=dt;d.ey+=(1.05-d.ey)*dt*4}
      else{
        // bigger drops run faster (gravity vs. surface tension), stick-slip for small ones
        const v=Math.min(260,14+24*Math.pow(Math.max(0,d.r-3),1.7)),dy=v*dt;
        d.vx+=(R()-.5)*dt*60;d.vx*=Math.pow(.15,dt);d.y+=dy;d.x+=(d.vx+WX.drift*(1+WX.gust*.6*Math.sin(T*1.3+d.tr)))*dt;d.dist+=dy;
        d.ey+=(Math.min(1.35,1.05+v/500)-d.ey)*dt*6;
        const tp=d.trail[d.trail.length-1];if(d.y-tp.y>2.5){d.trail.push({x:d.x,y:d.y});if(d.trail.length>90)d.trail.shift()}
        if(o.fog)wipe(d.x,d.y,d.r*.9,1);
        if(d.dist>d.nextRes){d.nextRes=d.dist+7+R()*18;const rr=.45+R()*d.r*.2;
          if(B.length<o.cap){const rb=bead(d.x+(R()-.5)*d.r*.5,d.y-d.r*1.1,rr,true);rb.r=rr;B.push(rb)}
          d.tr=d.r=Math.sqrt(Math.max(0,d.r*d.r-rr*rr*.7))}
        if(R()<dt*(d.r<4.2?1.4:.35))d.hold=.08+R()*(d.r<4.2?1.2:.3);
        for(let m=B.length-1;m>=0;m--){const q=B[m];if(q===d||q.age<.05)continue;const dx=q.x-d.x,dy2=q.y-d.y,rr=d.r+q.r*.75;
          if(dy2>-d.r&&dx*dx+dy2*dy2<rr*rr){d.tr=d.r=Math.min(10,Math.sqrt(d.r*d.r+q.r*q.r));d.x+=dx*.25;d.hold=0;if(q.run)endRun(q);B.splice(m,1);if(m<k)k--}}
        if(d.r<3.1){endRun(d);d.life=d.age+2+R()*4}
        else if(d.y>H+14){endRun(d);B.splice(k,1);continue}
      }
    }else if(!d.res&&d.r>=o.runR&&d.r>=d.tr*.98){startRun(d)}
    else if(d.age>d.life){d.fade-=dt*.45;d.tr*=1-dt*.12;d.r=Math.min(d.r,d.tr);if(d.fade<=0){B.splice(k,1);continue}}
  }
  for(let k=G.rings.length-1;k>=0;k--){if((G.rings[k].age+=dt)>.42)G.rings.splice(k,1)}
  for(let k=G.streaks.length-1;k>=0;k--){if((G.streaks[k].f-=dt*.3)<=0)G.streaks.splice(k,1)}
  if(o.fog)fogStep(dt);
}
function strokeTrail(pts,w,a,x,y){
  ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y);if(x!==undefined)ctx.lineTo(x,y);
  ctx.strokeStyle=th.dark?rgba(th.hi,.12*a):rgba(th.lo,.13*a);ctx.lineWidth=w;ctx.stroke();
  ctx.strokeStyle=`rgba(255,255,255,${(th.dark?.10:.45)*a})`;ctx.lineWidth=Math.max(.6,w*.25);ctx.stroke();
}
function glassDraw(){
  const o=G.o,D=th.drop;
  if(o.fog)fogDraw(Math.min(1.4,o.fogA*WX.fog*(.85+.3*WX.night)));
  ctx.lineCap='round';ctx.lineJoin='round';
  for(const s of G.streaks)strokeTrail(s.pts,s.w,s.f);
  for(const d of G.beads)if(d.run&&d.trail.length>1)strokeTrail(d.trail,Math.max(1.2,d.r*.55),1,d.x,d.y-d.r*.5);
  for(const d of G.beads){
    if(d.r<.3)continue;const k=d.r/D.R,ey=d.ey,a=d.fade*(d.res?.85:1);
    ctx.globalAlpha=a<1?Math.max(0,a):1;
    ctx.drawImage(D.c,d.x-D.cx*k,d.y-D.cy*k*ey-(ey-1)*d.r*.6,D.S*k,D.S*k*ey);
  }
  ctx.globalAlpha=1;ctx.lineWidth=1;
  for(const p0 of G.rings){const p=p0.age/.42;ctx.strokeStyle=rgba(th.dark?th.hi:th.lo,.45*(1-p)*(1-p));
    ctx.beginPath();ctx.arc(p0.x,p0.y,1.5+p*(6+p0.s*2.6),0,TAU);ctx.stroke()}
}

/* =====================================================================
   STYLE 2: Falling rain (enhanced)
   ===================================================================== */
const FL=[{z:.45,n:.45,a:.13,w:.7},{z:.75,n:.35,a:.22,w:1},{z:1.15,n:.2,a:.36,w:1.4}];
const F={L:[[],[],[]],parts:[],rip:[],wind:.2,windMax:.6};
const fallN=i=>Math.round(L3(70,170,320)*FL[i].n*(lite?.6:1));
function fdrop(L,top){const z=FL[L].z,len=(10+R()*16)*z*1.7,sp=H*Math.min(F.windMax,Math.abs(F.wind)+.1);
  return {x:-20-(F.wind<0?sp:0)+R()*(W+40+sp),y:top?-len-R()*80:R()*H,len,v:(560+R()*240)*z*WX.speed,gy:L===2?H-6-R()*120:H+len+10}}
function fallWind(){return WX.sx*WX.slant*(1+WX.gust*(.45*Math.sin(T*.37)+.25*Math.sin(T*1.7+1)))}
function fallInit(){F.wind=fallWind();F.L=FL.map((l,i)=>{const a=[];for(let k=0;k<fallN(i);k++)a.push(fdrop(i,false));return a});F.parts=[];F.rip=[]}
function fallRetune(){F.L.forEach((a,i)=>{const n=fallN(i);while(a.length<n)a.push(fdrop(i,true));a.length=n})}
function fallStep(dt){
  F.wind=fallWind();   // slant + gusts from wind_speed / gust_speed / wind_direction
  F.L.forEach((arr,i)=>{for(const d of arr){
    d.y+=d.v*dt;d.x-=d.v*dt*F.wind;
    if(d.y>=d.gy){
      if(i===2){const s=d.len/40;F.rip.length<60&&F.rip.push({x:d.x,y:d.gy,age:0,s});
        for(let c=2+(R()*3|0);c>0&&F.parts.length<160;c--)F.parts.push({x:d.x,y:d.gy,vx:(R()-.5)*110-F.wind*60,vy:-60-R()*90,age:0})}
      Object.assign(d,fdrop(i,true));
    }else if(F.wind>=0?d.x<-60:d.x>W+60)Object.assign(d,fdrop(i,true));
  }});
  for(let k=F.parts.length-1;k>=0;k--){const p=F.parts[k];p.age+=dt;p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.age>.45)F.parts.splice(k,1)}
  for(let k=F.rip.length-1;k>=0;k--){if((F.rip[k].age+=dt)>.5)F.rip.splice(k,1)}
}
function fallDraw(){
  const w=F.wind,c=th.hi;
  ctx.lineCap='round';
  F.L.forEach((arr,i)=>{const l=FL[i];
    // one batched path per layer: tail ...
    ctx.beginPath();for(const d of arr){ctx.moveTo(d.x,d.y);ctx.lineTo(d.x+d.len*w,d.y-d.len)}
    ctx.strokeStyle=rgba(c,l.a);ctx.lineWidth=l.w;ctx.stroke();
    // ... plus a brighter head (motion-blur look) for the 2 near layers
    if(i>0){ctx.beginPath();for(const d of arr){ctx.moveTo(d.x,d.y);ctx.lineTo(d.x+d.len*.22*w,d.y-d.len*.22)}
      ctx.strokeStyle=rgba(th.dark?mix(c,WHITE,.2):c,l.a*1.5);ctx.lineWidth=l.w*1.1;ctx.stroke()}
  });
  ctx.lineWidth=1;
  for(const s of F.rip){const p=s.age/.5;ctx.strokeStyle=rgba(c,.42*(1-p));ctx.beginPath();ctx.ellipse(s.x,s.y,2+p*13*s.s,.8+p*3.4*s.s,0,0,TAU);ctx.stroke()}
  ctx.fillStyle=rgba(th.dark?mix(c,WHITE,.3):c,.6);ctx.beginPath();for(const p of F.parts)ctx.rect(p.x-.7,p.y-.7,1.5,1.5);ctx.fill();
}

/* =====================================================================
   STYLE 3: Night window bokeh (new) — out-of-focus lights behind wet glass
   ===================================================================== */
const BK={d:[]};
function bkDisc(init){const n=th.bokeh.length,ci=th.dark?(R()<.55?(R()*2|0):(R()*n|0)):(R()*n|0);
  return {x:R()*W,y:H*(.1+R()*.85),r:16+R()*44,ci,a:.35+R()*.5,vx:(R()-.5)*5,vy:(R()-.5)*2.5,ph:R()*TAU,sp:.3+R()*.7,age:init?R()*12:0,life:10+R()*18}}
const bokehN=()=>Math.round(th.dark?L3(14,18,22):L3(8,10,12));
function bokehInit(){BK.d=[];for(let k=bokehN();k>0;k--)BK.d.push(bkDisc(true));glassInit()}
function bokehRetune(){const n=bokehN();while(BK.d.length<n)BK.d.push(bkDisc(false));BK.d.length=n}
function bokehStep(dt){
  for(let k=0;k<BK.d.length;k++){const b=BK.d[k];b.age+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.age>b.life)BK.d[k]=bkDisc(false)}
  glassStep(dt);
}
function bokehDraw(){
  ctx.globalCompositeOperation=th.dark?'lighter':'source-over';
  for(const b of BK.d){
    const env=Math.min(1,b.age/2.5,(b.life-b.age)/2.5),tw=.8+.2*Math.sin(T*b.sp+b.ph);
    ctx.globalAlpha=Math.min(1,Math.max(0,b.a*env*tw*(th.dark?.55:.5)*(.35+.9*WX.night)));
    ctx.drawImage(th.bokeh[b.ci],b.x-b.r,b.y-b.r,b.r*2,b.r*2);
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  glassDraw();
}

/* =====================================================================
   STYLE 4: Puddle ripples (new) — dark water surface seen from above
   ===================================================================== */
const P={im:[],acc:0};
const pK=()=>lite?.5:1;   // lite: half the ripples
function puddleInit(){P.im=[];P.acc=0;for(let k=Math.round(L3(6,14,26)*pK());k>0;k--)pImpact(R()*1.4)}
function pImpact(age){if(P.im.length<(lite?28:80))P.im.push({x:R()*W,y:R()*H,age:age||0,R:9+Math.pow(R(),1.5)*28,life:1.1+R()*.7})}
function puddleStep(dt){P.acc+=dt*L3(5,12,26)*pK();while(P.acc>=1){P.acc--;pImpact(0)}
  for(let k=P.im.length-1;k>=0;k--){const m=P.im[k];m.age+=dt;if(m.age>m.life+.4)P.im.splice(k,1)}}
const PR=[1,.74,.5],PA=[.5,.34,.2];
function puddleDraw(){
  // faint moving sheen so the overlay reads as a water surface
  if(!lite){   // (a full-screen gradient fill every frame: skipped in lite)
    const sx=(T*12)%(W*2),gr=ctx.createLinearGradient(sx-W,0,sx-W+W*.9,H);
    const sc=th.dark?th.hi:WHITE;
    gr.addColorStop(0,rgba(sc,0));gr.addColorStop(.5,rgba(sc,th.dark?.05:.12));gr.addColorStop(1,rgba(sc,0));
    ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
  }
  const hi=th.dark?th.hi:mix(th.info,BLACK,.1),sh=th.dark?[0,0,0]:WHITE;
  for(const m of P.im){
    // 3 wave trains: crest (light) with trough (shadow) just outside it, travelling at ~constant speed
    for(let i=0;i<3;i++){
      const p=(m.age-i*.16)/m.life;if(p<0||p>1)continue;
      const rad=1+m.R*PR[i]*(1-Math.pow(1-p,1.6)),a=Math.pow(1-p,1.3)*PA[i];
      ctx.lineWidth=1.3*(1-p)+.45;
      ctx.strokeStyle=rgba(hi,a);ctx.beginPath();ctx.ellipse(m.x,m.y,rad,rad*.9,0,0,TAU);ctx.stroke();
      ctx.strokeStyle=rgba(sh,a*(th.dark?.6:.9));ctx.beginPath();ctx.ellipse(m.x,m.y,rad+1.5,(rad+1.5)*.9,0,0,TAU);ctx.stroke();
    }
    if(m.age<.14){const q=1-m.age/.14;ctx.fillStyle=`rgba(255,255,255,${.75*q})`;ctx.beginPath();ctx.arc(m.x,m.y,1+2*q,0,TAU);ctx.fill()}
  }
}

/* =====================================================================
   STYLE 5: Storm sheets + drifting mist (new)
   ===================================================================== */
const TS=200;let off,offX,pat=null;   // tile streaks are vertical; slant is applied as a skew from the wind
const ST={mist:[]};
function buildTile(){const c=mkC(TS,TS),g=c.getContext('2d');g.lineCap='round';
  g.strokeStyle=rgba(th.hi,1);
  for(let k=0;k<46;k++){const x=R()*TS,y=R()*TS,l=8+R()*20;g.globalAlpha=.25+R()*.75;g.lineWidth=.6+R()*.7;
    for(const ox of [-TS,0,TS])for(const oy of [-TS,0,TS]){g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox,y+oy-l);g.stroke()}}
  th.tile=c;pat=null;
}
function stormInit(){off=mkC(W,H);offX=off.getContext('2d');buildTile();
  ST.mist=[];for(let k=0;k<5;k++)ST.mist.push({x:R()*W*1.4-W*.2,y:H*(.15+R()*.85),r:120+R()*160,v:-(6+R()*12),a:.35+R()*.4})}
function stormStep(dt){const k=WX.sx*(.4+clamp(WX.slant/.3,0,1.8));for(const m of ST.mist){m.x+=m.v*dt*k;if(m.x<-m.r)m.x=W+m.r;else if(m.x>W+m.r)m.x=-m.r}}
function stormDraw(){
  if(!pat)pat=offX.createPattern(th.tile,'repeat');
  const g=offX;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.fillStyle=pat;
  // two scrolling layers: far (small, slow) and near (scaled up, fast)
  const sl=fallWind();
  for(const [sc,sp,al] of [[.8,520,.55],[1.7,980,.9]]){
    const oy=(T*sp*WX.speed/sc)%TS,span=Math.abs(sl)*(H/sc+2*TS);
    g.save();g.globalAlpha=al;g.setTransform(sc,0,-sl*sc,sc,0,0);g.translate(0,oy);
    g.fillRect(-TS-span,-oy-TS,W/sc+2*TS+2*span,H/sc+2*TS);g.restore();
  }
  // sheets: moving density bands along the wind direction
  const ph=T*WX.sx*(.03+.1*WX.gust+.1*WX.slant),base=L3(.22,.32,.45),gr=g.createLinearGradient(0,0,W,H*.35);
  for(let s=0;s<=16;s++){const u=s/16,v=Math.max(0,Math.sin(TAU*(u*1.6+ph)));gr.addColorStop(u,`rgba(0,0,0,${base+(1-base)*v*v})`)}
  g.globalCompositeOperation='destination-in';g.fillStyle=gr;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  ctx.globalAlpha=Math.min(1,L3(.45,.7,.95)*(th.dark?1:1.15));ctx.drawImage(off,0,0,W,H);
  // mist banks drifting
  const mc=th.dark?mix(th.info,WHITE,.3):WHITE,mk=L3(.6,.85,1)*(.6+.6*WX.night);
  ctx.globalCompositeOperation=th.dark?'screen':'source-over';
  for(const m of ST.mist){ctx.globalAlpha=Math.min(1,m.a*mk*(th.dark?.26:.42));ctx.drawImage(tintedSoft(mc),m.x-m.r,m.y-m.r*.45,m.r*2,m.r*.9)}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
let softTint=null,softKey='';
function tintedSoft(col){const key=col.join();if(key!==softKey){softKey=key;softTint=mkC(128,128);const g=softTint.getContext('2d');g.drawImage(th.soft,0,0);g.globalCompositeOperation='source-in';g.fillStyle=rgba(col,1);g.fillRect(0,0,128,128)}return softTint}

/* ---------- registry + loop ---------- */
const STY={
  glass:{init:glassInit,step:glassStep,draw:glassDraw,mist:false},
  fall:{init:fallInit,step:fallStep,draw:fallDraw,mist:true,retune:fallRetune},
  bokeh:{init:bokehInit,step:bokehStep,draw:bokehDraw,mist:false,retune:bokehRetune},
  puddle:{init:puddleInit,step:puddleStep,draw:puddleDraw,mist:false},
  storm:{init:stormInit,step:stormStep,draw:stormDraw,mist:true},
};
function drawFrame(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);STY[mode].draw()}
function stepAll(dt){T+=dt;STY[mode].step(dt)}
function size(){const w=card.clientWidth,h=card.clientHeight;if(!w||!h)return;W=w;H=h;dpr=lite?1:Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);readTheme();if(on)init()}
function init(){
  if(!STY[mode])mode='glass';
  STY[mode].init();
  for(let i=0;i<(rm?120:45);i++)stepAll(1/30);    // pre-warm so it never starts empty
  mist.classList.toggle('on',on&&!held&&STY[mode].mist);
  if(rm)drawFrame()
}
function loop(t){
  raf=requestAnimationFrame(loop);
  if(lite&&t-lastDraw<80)return;   // lite: ~12 fps cap (accumulated dt keeps the motion speed right)
  lastDraw=t;
  const dt=Math.max(0,Math.min((t-last)/1000,.05));last=t;   // rAF's timestamp can precede performance.now() at start: never step backwards
  stepAll(dt);drawFrame();
}
function setLite(f){f=!!f;if(f===lite)return;lite=f;if(lite)mode='puddle';if(th){size()}else if(on)size()}
function start(){if(raf||rm||!on||held||document.hidden||!card.isConnected||!th)return;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0}
let wxIn={raining:false,rate:3,wind:0,gust:0,humidity:70,temp:26,lux:20000};
function rateToLv(r){r=Math.max(0,+r||0);if(r<=.5)return 1;if(r<=2.5)return 1+Math.log(r/.5)/Math.log(5);if(r<=10)return 2+Math.log(r/2.5)/Math.log(4);return 3}
function applyWeather(w){
  wxIn={...wxIn,...w};const i=wxIn;
  const newLv=rateToLv(i.rate),lvChanged=Math.abs(newLv-lv)>.01;lv=newLv;
  WX.label=i.rate<2.5?'drizzle':i.rate<10?'rain':'heavy';
  // fixed lean (no wind_direction input: a mobile screen has no compass facing): always drifts the same way, more with wind
  const w01=clamp((+i.wind||0)/45,0,1),lk=1;
  WX.sx=1;
  WX.slant=.12+.45*w01;
  WX.gust=clamp(((+i.gust||0)-(+i.wind||0))/25+(+i.gust||0)/120,0,1);
  WX.drift=-WX.sx*w01*lk*30;
  const t=+i.temp,h=clamp(+i.humidity||1,1,100),g=Math.log(h/100)+17.62*t/(243.12+t),td=243.12*g/(17.62-g);
  WX.fog=.25+.95*clamp(1-(t-td)/14,0,1);WX.td=td;
  WX.night=clamp((4.3-Math.log10(Math.max(0,+i.lux||0)+1))/3.3,0,1);
  WX.speed=.85+.12*(lv-1);
  card.style.setProperty('--rain-k',(.75+.25*WX.night).toFixed(3));
  card.style.setProperty('--mist-k',(.5+.5*WX.night).toFixed(3));
  const wasOn=on;on=!!i.raining;
  cv.classList.toggle('on',on&&!held);mist.classList.toggle('on',on&&!held&&STY[mode].mist);
  clearTimeout(offTimer);
  if(on&&!th)size();
  if(on&&th){
    if(!wasOn||rm)init();else if(lvChanged&&STY[mode].retune)STY[mode].retune();
    start();
  }else if(!on)offTimer=setTimeout(()=>{if(!on)stop()},1500);
}

// hold(true): fade the overlay out and stop drawing (e.g. while a popup with live video is open); hold(false): resume
function hold(f){f=!!f;if(f===held)return;held=f;
  cv.classList.toggle('on',on&&!held);mist.classList.toggle('on',on&&!held&&!!STY[mode].mist);
  clearTimeout(offTimer);
  if(held)offTimer=setTimeout(()=>{if(held)stop()},1500);else if(on)start()}
function setStyle(name){if(!STY[name])return;mode=lite?'puddle':name;if(on&&th){init();start()}}   // lite: always the cheapest style
document.addEventListener('visibilitychange',()=>{document.hidden?stop():start()});
rmMq.addEventListener&&rmMq.addEventListener('change',e=>{rm=e.matches;stop();if(on){init();start()}});
new ResizeObserver(()=>{if(card.clientWidth!==W||card.clientHeight!==H)size()}).observe(card);
return {applyWeather,setStyle,setLite,hold,resize:size,pause:stop,resume:start,styles:Object.keys(STY)};
}

class FloorConsoleCard extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
    if (this._root) { this._applyTheme(); this._fpMount(); this._rainSetup(); this._applyPerf(); this._vpTop = null; this._fitSoon(true); }
  }

  // ---- performance (config `perf`: "lite" | "full" | "auto") ----
  // lite = cheap animations only (transform/opacity, no layout/box-shadow animation, no blur/backdrop-filter, rain capped at ~24 fps,
  // 1x canvas, fewer drops). Default: lite on layout: panel, auto elsewhere (auto = sample frame times once, switch to lite if slow).
  _perfLite() {
    var p = (this._config || {}).perf;
    if (p === "lite") return true;
    if (p === "full") return false;
    return (this._config || {}).layout === "panel" || !!this._perfSlow;
  }
  // lite: don't paint the first frames. On load the page is laid out several times (HA's toolbar hides, the fit shrinks the map,
  // fonts/icons arrive), and on a weak panel every step is a visible, laggy jump. Stay invisible (visibility only: no layer, no
  // animation) until the size of the page and of the map has been the same for a few frames, or 1 s at most.
  _settle() {
    var app = this._root && this._root.querySelector(".app");
    if (!app || !app.classList.contains("lite") || this._settled) return;
    this._settled = true;
    app.classList.add("settling");
    var self = this, t0 = performance.now(), last = "", same = 0;
    var tick = function () {
      var m = self._root.getElementById("fpMap");
      var sig = app.clientWidth + "x" + app.clientHeight + "|" + (m ? m.offsetWidth + "x" + m.offsetHeight : "") + "|" + app.scrollHeight;
      same = sig === last ? same + 1 : 0; last = sig;
      var el = performance.now() - t0;
      if ((same >= 4 && el > 250) || el > 1000 || document.hidden) { app.classList.remove("settling"); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  _applyPerf() {
    var app = this._root && this._root.querySelector(".app");
    var lite = this._perfLite();
    if (app) app.classList.toggle("lite", lite);
    if (this._rainFx) this._rainFx.setLite(lite);
    var p = (this._config || {}).perf;
    if ((p === "auto" || !p) && !lite && !this._perfProbed && window.requestAnimationFrame) {
      this._perfProbed = true;
      var self = this, n = 0, t0 = 0, prev = 0, worst = 0;
      var tick = function (t) {
        if (document.hidden) { self._perfProbed = false; return; }
        if (prev) { worst += t - prev; }
        prev = t; n++;
        if (n < 75) return requestAnimationFrame(tick);
        // mean frame time over ~75 frames; a 60 Hz device sits near 16.7 ms
        if (worst / (n - 1) > 30) { self._perfSlow = true; self._applyPerf(); }
      };
      setTimeout(function () { requestAnimationFrame(tick); }, 4000);
    }
  }

  // ---- rain overlay (config `rain`): see fccRainFx above ----
  // rain: { entity (required: on = wet), total (accumulated rain sensor: tells rain from dew), rate, wind, gust, humidity, temperature, lux,
  //         style: glass | fall | bokeh | puddle | storm | random (default random),
  //         random_from: [styles "random" picks from, default ["glass","fall"]],
  //         pause_in_sheet: true  (fade out + stop drawing while a popup sheet is open) }
  _rainSetup() {
    var rc = (this._config || {}).rain, box = this._root && this._root.getElementById("rainFx");
    if (!box) return;
    var on = !!(rc && rc.entity);
    box.hidden = !on;
    this._rainKey = null;
    this._rainClipKey = null;
    this._rainWet = undefined; this._rainBoot = true; this._rainSeen = 0; this._rainWetSince = null; this._rainTipSince = false;
    this._rainPrev = null; this._rainTips = []; this._rainUntil = 0; this._rainBackfilled = false;
    clearTimeout(this._rainTimer);
    if (!on) { if (this._rainFx) { this._rainFx.applyWeather({ raining: false }); this._rainOn = false; } return; }
    if (!this._rainFx) { this._rainFx = fccRainFx(this, this._root.getElementById("rainCv"), this._root.getElementById("rainMist")); this._rainFx.setLite(this._perfLite()); }
    var all = this._rainFx.styles;
    if (rc.style && rc.style !== "random" && all.indexOf(rc.style) === -1)
      console.warn("[floor-console-card] Unknown rain style '" + rc.style + "'. Valid: " + all.join(", ") + ", random. Falling back to random.");
    if (this._hass) this._rainUpdate();
    this._rainHold();
  }
  // keep the rain behind all content: cut every card/badge/camera/map rounded rectangle (FCC_RAIN_AVOID) out of the overlay
  // so they stay crisp and the rain shows only in the gaps. Re-measured on map resize and on every hass tick while raining.
  _rainClip() {
    var box = this._root && this._root.getElementById("rainFx");
    if (!box || box.hidden) return;
    var root = this._root;
    if (!this._rainRO && window.ResizeObserver) {
      // content that appears/moves/animates (occupancy cards with the live camera, badges) must move its hole with it
      this._rainRO = new ResizeObserver(this._rainClip.bind(this));
      var rcb = this._rainClip.bind(this);
      ["animationend", "transitionend", "animationcancel"].forEach(function (ev) { root.addEventListener(ev, rcb, true); });
    }
    var els = Array.prototype.slice.call(root.querySelectorAll(FCC_RAIN_AVOID));
    if (this._rainRO) {
      var seen = this._rainSeenEls || (this._rainSeenEls = new Set());
      els.forEach(function (el) { if (!seen.has(el)) { seen.add(el); this._rainRO.observe(el); } }, this);
      var ro = this._rainRO;
      seen.forEach(function (el) { if (!el.isConnected) { seen.delete(el); ro.unobserve(el); } });
    }
    var W = this.clientWidth, H = this.clientHeight, key = "";
    if (W && H) {
      var hr = this.getBoundingClientRect(), holes = "";
      els.forEach(function (el) {
        if (els.some(function (o) { return o !== el && o.contains(el); })) return;   // nested holes would cancel out under evenodd
        var r = el.getBoundingClientRect();
        if (r.width <= 4 || r.height <= 4) return;
        var x = Math.round(r.left - hr.left), y = Math.round(r.top - hr.top), w = Math.round(r.width), h = Math.round(r.height);
        if (x >= W || y >= H || x + w <= 0 || y + h <= 0) return;
        var cs = getComputedStyle(el), v = cs.borderTopLeftRadius, rr = parseFloat(v) || 0;
        if (/%$/.test(v)) rr = Math.min(w, h) * rr / 100;
        rr = Math.min(rr, w / 2, h / 2);
        holes += "M" + (x + rr) + " " + y + "H" + (x + w - rr) + "A" + rr + " " + rr + " 0 0 1 " + (x + w) + " " + (y + rr) +
          "V" + (y + h - rr) + "A" + rr + " " + rr + " 0 0 1 " + (x + w - rr) + " " + (y + h) +
          "H" + (x + rr) + "A" + rr + " " + rr + " 0 0 1 " + x + " " + (y + h - rr) +
          "V" + (y + rr) + "A" + rr + " " + rr + " 0 0 1 " + (x + rr) + " " + y + "Z";
      });
      if (holes) key = "path(evenodd,'M0 0H" + W + "V" + H + "H0Z" + holes + "')";
    }
    if (key === this._rainClipKey) return;
    this._rainClipKey = key;
    box.style.clipPath = key;
  }
  // rain.pause_in_sheet: fade out and stop the animation while a popup sheet is open (live video on weak panels)
  _rainHold() {
    var rc = (this._config || {}).rain;
    if (!this._rainFx) return;
    var open = !!(this._root && this._root.getElementById("scrim").classList.contains("open"));
    this._rainFx.hold(!!(rc && rc.pause_in_sheet) && open);
  }
  _rainPick() {
    var rc = this._config.rain, all = this._rainFx.styles, s = rc.style || "random";
    if (all.indexOf(s) !== -1) return s;
    var pool = (Array.isArray(rc.random_from) ? rc.random_from : ["glass", "fall"]).filter(function (x) { return all.indexOf(x) !== -1; });
    if (!pool.length) pool = ["glass", "fall"];
    return pool[Math.floor(Math.random() * pool.length)];
  }
  // one rise of the accumulated-rain sensor at local time t (ms, performance.now scale)
  _rainTip(t, d, live) {
    var win = this._rainTips = (this._rainTips || []).filter(function (x) { return t - x.t <= 720000; });
    win.push({ t: t, d: d });
    this._rainLastRise = Math.max(this._rainLastRise || -Infinity, t);   // any rise at all: the weather badge counts drizzle too
    var sum = win.reduce(function (a, x) { return a + x.d; }, 0);
    var freshWet = live && this._rainWet && this._rainWetSince != null && t - this._rainWetSince <= 1800000 && !this._rainTipSince;
    if (live) this._rainTipSince = true;
    if (sum >= 0.2 - 1e-6 || freshWet || t <= (this._rainUntil || 0)) this._rainUntil = Math.max(this._rainUntil || 0, t + 1200000);
  }
  // intensity in mm/h from the rises of the total over the last 5 min (at least a 60 s span so one tip is not read as a downpour)
  _rainRate(now) {
    var tips = (this._rainTips || []).filter(function (x) { return now - x.t <= 300000; });
    if (!tips.length) return 0;
    var sum = tips.reduce(function (a, x) { return a + x.d; }, 0), span = Math.max(60000, Math.min(300000, now - tips[0].t));
    return sum * 3600000 / span;
  }
  // after a page load, replay the last 15 min of the total so a shower already under way is recognised right away
  _rainBackfill() {
    var rc = (this._config || {}).rain, h = this._hass;
    this._rainBackfilled = true;
    if (!rc || !rc.total || !h || !h.callWS) return;
    var self = this, nowMs = performance.now(), wall = Date.now() / 1000;
    h.callWS({ type: "history/history_during_period", start_time: new Date(Date.now() - 900000).toISOString(), entity_ids: [rc.total],
      minimal_response: true, no_attributes: true, significant_changes_only: false }).then(function (res) {
      var rows = res && res[rc.total];
      if (!rows || self._rainBackfilled !== true) return;
      var prev = null, tips = [];
      rows.forEach(function (r) {
        var v = parseFloat(r.s), ts = r.lu != null ? r.lu : r.lc;
        if (isNaN(v) || ts == null) return;
        if (prev != null && v - prev > 0 && v - prev <= 2) tips.push({ t: nowMs - (wall - ts) * 1000, d: v - prev });
        prev = v;
      });
      var live = self._rainTips || [];
      self._rainTips = [];
      tips.forEach(function (x) { self._rainTip(x.t, x.d, false); });
      live.forEach(function (x) { self._rainTip(x.t, x.d, false); });
      self._rainUpdate();
    }).catch(function () {});
  }
  _rainUpdate() {
    var rc = (this._config || {}).rain;
    if (!rc || !rc.entity || !this._rainFx || !this._hass) return;
    if (this._rainOn) this._rainClip();
    var st = this._hass.states;
    var num = function (id) { var e = id && st[id], v = e ? parseFloat(e.state) : NaN; return isNaN(v) ? undefined : v; };
    var e = st[rc.entity];
    // The station's "moisture" sensor also goes on for dew, drizzle drips and damp air, sometimes for hours. While it is on,
    // `total` (the accumulated-rain sensor) decides whether it is really raining, from how often it ticks up:
    //   start: total rose >= 0.2 mm within 12 min, or its first rise within 30 min of the sensor turning wet
    //   hold:  every rise keeps it on until 20 min after that rise; the sensor going off ends it at once
    // Only numeric rises count (drops are resets, steps above 2 mm are reconnect junk), never `last_changed`, which HA bumps on
    // reloads. All timing uses performance.now() at the moment a state arrives, so the device clock does not matter.
    var now = performance.now(), wet;
    if (e && (e.state === "on" || e.state === "off")) { wet = e.state === "on"; this._rainSeen = now; }
    else wet = !!this._rainWet && now - (this._rainSeen || 0) < 600000;   // unavailable/unknown: keep the last value for 10 min
    if (wet && !this._rainWet) { this._rainWetSince = this._rainBoot ? null : now; this._rainTipSince = false; }
    this._rainWet = wet;
    this._rainBoot = false;
    var raining = wet;
    if (!wet) { this._rainUntil = 0; this._rainWetSince = null; }
    else if (rc.total) {
      var tot = st[rc.total], v = tot && tot.state !== "unavailable" && tot.state !== "unknown" ? parseFloat(tot.state) : NaN;
      if (!isNaN(v)) {
        var d = this._rainPrev == null ? 0 : Math.round((v - this._rainPrev) * 100) / 100;
        this._rainPrev = v;
        if (d > 0 && d <= 2) this._rainTip(now, d, true);
      }
      this._rainTips = (this._rainTips || []).filter(function (t) { return now - t.t <= 720000; });
      raining = now <= (this._rainUntil || 0) && !this._skyCleared(now);
      if (raining) {
        clearTimeout(this._rainTimer);   // also wake up every 30 s so the smoothed intensity can fade between rises
        this._rainTimer = setTimeout(this._rainUpdate.bind(this), Math.min(this._rainUntil - now + 100, 30000));
      }
      if (!this._rainBackfilled) this._rainBackfill();
    }
    // The station's rain_rate sensor only spikes for a few seconds after each rise and reads 0 in between, so with `total`
    // set the intensity is the rise of the total over the last 5 min (mm/h) instead.
    var rate = rc.total && raining ? this._rainRate(now) : num(rc.rate);
    var w = { raining: raining, rate: rate, wind: num(rc.wind), gust: num(rc.gust), humidity: num(rc.humidity), temp: num(rc.temperature), lux: num(rc.lux) };
    // ignore sensor jitter: compare on coarse values so a ticking lux/wind reading doesn't re-run the effect
    var q = function (v, k) { return v === undefined ? "-" : Math.round(v * k); };
    var key = [w.raining, q(w.rate, 4), q(w.wind, 1), q(w.gust, 1), q(w.humidity, .5), q(w.temp, 1), w.lux === undefined ? "-" : Math.round(Math.log10(w.lux + 1) * 4)].join("|");
    if (key === this._rainKey) return;
    this._rainKey = key;
    if (w.raining && !this._rainOn) this._rainFx.setStyle(this._rainPick());   // new shower -> pick a style once, keep it until it stops
    this._rainOn = w.raining;
    if (w.raining) this._rainClip();
    Object.keys(w).forEach(function (k) { if (w[k] === undefined) delete w[k]; });
    this._rainFx.applyWeather(w);
  }

  // `theme: sun` follows sun.sun (or `sun_entity`): `theme_day` (default
  // light) while the sun is up, `theme_night` (default slate) otherwise
  _themeName() {
    var c = this._config || {};
    var pair = { "sun": ["light", "slate"], "walnut-sun": ["walnut-light", "walnut"], "walnut-grey-sun": ["walnut-grey-light", "walnut-grey"] }[c.theme];
    if (!pair) return c.theme;
    var sun = this._hass && this._hass.states[c.sun_entity || "sun.sun"];
    return sun && sun.state === "above_horizon" ? (c.theme_day || pair[0]) : (c.theme_night || pair[1]);
  }
  _theme() {
    var t = FCC_THEMES[this._themeName()] || FCC_THEMES.walnut;
    var vars = Object.assign({}, t.vars, t.vars["color-scheme"] === "dark" ? FCC_FP_DARK : FCC_FP_LIGHT, this._config.theme_vars || {});
    var css = ":root,:host{" + Object.keys(vars).map(function (k) { return "--" + k + ":" + vars[k] + ";"; }).join("") + "}";
    // "auto" already follows HA, and pointing HA's variables back at ours would loop
    if (t !== FCC_THEMES.auto) css += FCC_EMBED_VARS;
    return { fonts: t.fonts, css: css };
  }
  _applyTheme() {
    var el = this._root.getElementById("themeStyle");
    if (el) el.textContent = this._theme().css;
  }
  getCardSize() { return 12; }

  // Make room for the alert rows: when the content no longer fits the card
  // height (keeping min_gap px below the top list), hide the area button —
  // and in the panel layout the clock/date too. Measured with everything
  // shown, so the result depends on content only (no flapping).
  // Fitting strips and re-adds layout classes and the live views' sizes to measure, which
  // makes a playing stream stutter. HA hands the card a new `hass` on every state change
  // in the house, so those updates only refit when something that sizes the page changed
  // (`force` = a resize, an alert coming or going, a page swap).
  _fitSig() {
    var app = this._root && this._root.querySelector(".app"), $ = this._$.bind(this);
    if (!app) return "";
    var keys = Array.prototype.map.call($("occupancyList").children, function (c) {
      return c.getAttribute("data-k") + (c.getAttribute("data-zs") || "") + (c.classList.contains("leaving") ? "x" : "");
    }).join(",");
    return [app.clientWidth, app.clientHeight, app.scrollHeight, $("occWrap").hidden, $("visitorBar").hidden, $("badges").children.length, keys, this._gateOpen ? 1 : 0, this._page].join("|");
  }
  _fitSoon(force) {
    if (this._fitQ) return;
    if (force !== true && this._fitSigLast === this._fitSig()) return;
    this._fitQ = requestAnimationFrame(function () { this._fitQ = 0; this._fit(); }.bind(this));
  }
  // config `fit: viewport`: the card is as tall as the window below its own top edge (instead of whatever the dashboard view gives it:
  // on a wide laptop screen the map then grows with the width and pushes the buttons off screen), so _fit shrinks the map to fit.
  // It never makes the card taller than its content needs (the extra space just sits between the blocks, as on a phone).
  _vfit() {
    var cfg = this._config || {}, app = this._root && this._root.querySelector(".app");
    if (!app) return;
    // layout: panel always does this: its container has no fixed height, so left alone the card sizes itself to its own content
    // (everything stacked at natural size) and the fit then has nothing to shrink, pushing the bottom buttons off the screen
    var panel = cfg.layout === "panel", on = cfg.fit === "viewport" || panel;
    app.classList.toggle("vfit", on);
    if (!on) { if (this.style.height) this.style.height = ""; return; }
    // a panel's top edge changes while HA hides its toolbar: measure it every time; a dashboard view's is cached (scrolling moves it)
    if (panel || this._vpTop == null) this._vpTop = this.getBoundingClientRect().top;
    var h = Math.max(panel ? 300 : 420, Math.floor(window.innerHeight - this._vpTop - (panel ? 0 : 8))) + "px";
    if (this.style.height !== h) this.style.height = h;
  }
  _fit() {
    var app = this._root && this._root.querySelector(".app");
    if (!app) return;
    this._vfit();
    if (window.ResizeObserver && this._fitEl !== app) {
      if (this._fitRO) this._fitRO.disconnect();
      this._fitRO = this._fitRO || new ResizeObserver(function () {
        // the observer reports once when it starts looking: that is not a resize, the fit that just ran is still right
        var a = this._root && this._root.querySelector(".app");
        if (a && this._fitDims === a.clientWidth + "x" + a.clientHeight) return;
        this._fitSoon(true);
      }.bind(this));
      this._fitRO.observe(app);
      this._fitEl = app;
    }
    if (!app.clientHeight) return;
    var H = app.clientHeight, gapPx = (this._config || {}).min_gap != null ? this._config.min_gap : 12;
    // measuring below briefly lets the page grow, which stretches an open sheet
    // until nothing scrolls and the browser clamps its scroll to 0: remember it
    var sbody = this._$("sheetBody"), sbTop = sbody ? sbody.scrollTop : 0;
    var list = this._$("occupancyList"), top = list.scrollTop, cams = Array.prototype.slice.call(list.querySelectorAll(".occcard:not(.leaving) .occcam"));
    var cs = getComputedStyle(app), gap = parseFloat(cs.rowGap) || 0, pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    // everything shown at its natural size, as if there were no limits
    app.classList.remove("compact", "page-home");
    var fpMap = this._fp && this._$("fpMap");
    if (fpMap) { fpMap.style.height = ""; fpMap.style.width = ""; }
    app.classList.add("measuring");
    list.style.maxHeight = "";
    cams.forEach(function (cam) { cam.classList.remove("shrunk"); cam.style.removeProperty("--cam-h"); });
    var measure = function () {
      var need = pad, n = 0;
      Array.prototype.forEach.call(app.children, function (c) {
        var k = getComputedStyle(c);
        if (k.display === "none" || k.position === "absolute" || k.position === "fixed") return;
        need += c.offsetHeight + (parseFloat(k.marginTop) || 0) + (parseFloat(k.marginBottom) || 0);
        n++;
      });
      return need + gap * Math.max(0, n - 1) + gapPx;
    };
    // 0) a floor plan shrinks (keeping its shape, centred) down to 140 px tall to
    // fit the page it is shown on: with alerts up that is the map page (alerts
    // chip, no alert cards), so the alerts never squeeze the map, they push it
    // to its own page
    var alerts = !this._$("occWrap").hidden;
    if (alerts) app.classList.add("compact", "page-home");
    var over = measure() - H, again = false;
    if (over > 0 && fpMap && fpMap.offsetHeight) {
      var natural = fpMap.offsetHeight, target = Math.max(140, natural - over);
      if (target < natural) {
        fpMap.style.height = target + "px";
        fpMap.style.width = (target * this._fp.ratio).toFixed(1) + "px";
        again = true;
      }
    }
    if (alerts) { app.classList.remove("compact", "page-home"); again = true; }
    // nothing changed since the last measure (no alerts, map untouched): reuse it
    if (again) over = measure() - H;
    if (over > 0) {
      // 1) hide the area button (+ clock in the panel layout)
      app.classList.add("compact");
      over = measure() - H;
      // 2) shrink the live view (cropped) down to a minimum height
      if (over > 0 && cams.length) {
        // lowest-priority live view first
        var left = over;
        cams.slice().reverse().forEach(function (cam) {
          if (left <= 0) return;
          var natural = cam.offsetHeight, target = Math.max(120, natural - left);
          if (target < natural) { cam.classList.add("shrunk"); cam.style.setProperty("--cam-h", target + "px"); left -= natural - target; }
        });
        over = measure() - H;
      }
      // 3) whatever is left: the list scrolls, with "… N more"
      if (over > 0) list.style.maxHeight = Math.max(56, list.offsetHeight - over) + "px";
    }
    app.classList.remove("measuring");
    if (app.classList.contains("compact")) { if (this._page === "home") app.classList.add("page-home"); }
    else { this._page = "alerts"; clearTimeout(this._pgTimer); }
    list.scrollTop = top;
    if (sbody && sbTop && sbody.scrollTop !== sbTop) sbody.scrollTop = sbTop;
    this._fitSigLast = this._fitSig();
    this._fitDims = app.clientWidth + "x" + app.clientHeight;
    this._occMore();
  }

  // layout: panel (480x480 wall panel): clock, date, people chips, idle return
  _renderPanel() {
    var cfg = this._config || {};
    var head = this._root && this._root.getElementById("panelHead");
    if (!head) return;
    var on = cfg.layout === "panel";
    head.hidden = !on;
    var app = this._root.querySelector(".app");
    if (app) app.style.setProperty("--top-offset", (cfg.top_offset != null ? cfg.top_offset : 22) + "px");
    this._hideHeader();
    if (!on) return;
    var now = new Date(), lang = this._lang() === "zh" ? "zh-CN" : "en-GB";
    var clock = ("0" + now.getHours()).slice(-2) + ":" + ("0" + now.getMinutes()).slice(-2);
    var date = now.toLocaleDateString(lang, { month: "short", day: "numeric", weekday: "short" });
    if (this._$("pClock").textContent !== clock) this._$("pClock").textContent = clock;
    if (this._$("pDate").textContent !== date) this._$("pDate").textContent = date;
    var h = this._hass;
    var html = (cfg.people || []).map(function (p) {
      var e = typeof p === "string" ? { entity: p } : p;
      var st = h.states[e.entity];
      var name = e.name || (st && st.attributes && st.attributes.friendly_name) || e.entity;
      return '<div class="person' + (st && st.state === "home" ? " home" : "") + '"><span class="dot"></span>' + name + "</div>";
    }).join("");
    var pp = this._$("pPeople");
    if (pp.innerHTML !== html) pp.innerHTML = html;
  }
  // layout: panel + hide_header: hide HA's toolbar (hui-root) and give its space to the view
  _hideHeader() {
    var want = (this._config || {}).layout === "panel" && (this._config || {}).hide_header === true;
    var root = this._huiRoot;
    if (!root) {
      var n = this;
      while (n && !(n.tagName === "HUI-ROOT")) n = n.parentNode || n.host;
      root = this._huiRoot = n && n.shadowRoot;
    }
    if (!root) return;
    var st = root.getElementById("fcc-hide-header");
    if (want && !st) {
      st = document.createElement("style");
      st.id = "fcc-hide-header";
      st.textContent = ".header{display:none!important}#view{padding-top:0!important;min-height:100vh!important}";
      root.appendChild(st);
    } else if (!want && st) st.remove();
  }
  _idleReset() {
    var sec = (this._config || {}).idle_return;
    if (sec == null) sec = (this._config || {}).layout === "panel" ? 60 : 0;
    clearTimeout(this._idleTimer);
    if (!(sec > 0)) return;
    this._idleTimer = setTimeout(function () { this._closeSheet(); this._setPage("alerts"); }.bind(this), sec * 1000);
  }
  connectedCallback() {
    this._clockTimer = setInterval(function () { if (this._hass) this._renderPanel(); }.bind(this), 15000);
    this._idleFn = this._idleFn || this._idleReset.bind(this);
    ["pointerdown", "touchstart", "keydown"].forEach(function (ev) { this.addEventListener(ev, this._idleFn, { capture: true, passive: true }); }.bind(this));
    this._idleReset();
    this._vfResize = this._vfResize || function () { this._vpTop = null; this._vfit(); }.bind(this);
    window.addEventListener("resize", this._vfResize, { passive: true });
    this._vpTop = null;
    this._hideHeader();
    if (this._rainFx && this._rainOn) this._rainFx.resume();
    // alert live views that came up while the card was off screen
    if (this._root) this._root.querySelectorAll(".occcam").forEach(function (slot) {
      if (slot._fccCam) { var cam = slot._fccCam; slot._fccCam = null; this._mountOccCam(slot, cam); }
    }.bind(this));
  }
  disconnectedCallback() {
    if (this._rainFx) this._rainFx.pause();
    if (this._vfResize) window.removeEventListener("resize", this._vfResize);
    if (this._fitRO) { this._fitRO.disconnect(); this._fitEl = null; }
    var hh = this._huiRoot && this._huiRoot.getElementById("fcc-hide-header");
    if (hh) hh.remove();
    this._huiRoot = null;
    clearInterval(this._clockTimer);
    clearTimeout(this._idleTimer);
    ["pointerdown", "touchstart", "keydown"].forEach(function (ev) { this.removeEventListener(ev, this._idleFn, { capture: true }); }.bind(this));
  }

  // UI language: `language` in the card config, else the HA user language
  // (zh* -> Chinese, anything else -> English)
  _lang() {
    var l = (this._config || {}).language || (this._hass && this._hass.language) || "en";
    return String(l).toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
  }
  _t(key, p) {
    var s = (FCC_I18N[this._lang()] || FCC_I18N.en)[key];
    if (s == null) s = FCC_I18N.en[key] != null ? FCC_I18N.en[key] : key;
    if (p) Object.keys(p).forEach(function (k) { s = s.split("{" + k + "}").join(p[k]); });
    return s;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) { this._build(); this._built = true; this._applyPerf(); this._settle(); }
    this._skyUpdate();
    if (this._themeName() !== this._config.theme && this._themeShown !== this._themeName()) { this._themeShown = this._themeName(); this._applyTheme(); }
    this._render();
    this._renderPanel();
    if (this._wxOpen) this._renderWeatherSheet();
    this._rainUpdate();
    this._fitSoon();
  }

  _svc(domain, service, entity_id, data) {
    this._hass.callService(domain, service, Object.assign({ entity_id }, data || {}));
  }
  // a soundbar keeps reporting "playing" on its TV input after the TV is switched off: with
  // entities.<speaker>.follows = [tv entities], that stale state counts as idle while every TV is off
  _tvIdle(entity_id) {
    var st = this._hass.states[entity_id], f = (((this._config || {}).entities || {})[entity_id] || {}).follows;
    if (!st || !Array.isArray(f) || !f.length || !st.attributes) return false;
    if (st.attributes.source !== "TV" && String(st.attributes.media_content_id || "").indexOf("x-sonos-htastream:") !== 0) return false;
    var h = this._hass;
    return f.every(function (id) { var t = h.states[id]; return !t || ["off", "unavailable", "unknown"].indexOf(t.state) !== -1; });
  }
  _isOn(entity_id) {
    var st = this._hass.states[entity_id];
    if (!st) return false;
    // climate entities report their HVAC mode as the state ("cool", "dry", ...),
    // so anything other than off counts as on
    // a speaker (Sonos ...) never switches off, it idles or stays "paused" for hours, so only real playback counts
    if (entity_id.indexOf("media_player.") === 0 && st.attributes && st.attributes.device_class === "speaker") return !this._tvIdle(entity_id) && ["playing", "buffering"].indexOf(st.state) !== -1;
    if (entity_id.indexOf("climate.") === 0 || entity_id.indexOf("media_player.") === 0) return ["off", "unavailable", "unknown"].indexOf(st.state) === -1;
    // a vacuum is "on" while it is out cleaning or heading home
    if (entity_id.indexOf("vacuum.") === 0) return st.state === "cleaning" || st.state === "returning";
    return st.state === "on" || st.state === "open" || st.state === "opening";
  }
  _lockState(entity_id) {
    var st = this._hass.states[entity_id];
    return st ? st.state : "unavailable";
  }
  // Lock detail sheet (lock-only: a 上锁 button when it is not locked, never an unlock) with the lock's recent activity.
  // Config on the lock entity: last_unlock (sensor), events: [{ entity, label, alarm? }] (event entities, state = time of the last event).
  // integrations often repeat the name ("Mary  Mary"): collapse it
  _vacName(id) {
    var st = this._hass.states[id], w = ((st && st.attributes.friendly_name) || this._t("vacuum")).trim().split(/\s+/), n = w.length / 2;
    return w.length % 2 === 0 && w.slice(0, n).join(" ") === w.slice(n).join(" ") ? w.slice(0, n).join(" ") : w.join(" ");
  }
  _slug(v) { return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""); }
  // translated fault of a paused / failed vacuum, "" when it reports none
  _vacFault(st) {
    if (!st || (st.state !== "paused" && st.state !== "error")) return "";
    var e = this._slug(st.attributes.error);
    return !e || e === "no_error" || e === "none" ? "" : this._t(FCC_VAC_FAULT[e] ? "vf_" + FCC_VAC_FAULT[e] : "vf_unknown");
  }

  // Vacuum sheet: pick how to clean, press start. Everything else (suction ...) stays in HA's dialog behind the header's "⋯".
  // The mode tiles use the Dreame integration's select.<vacuum>_cleaning_mode; without that select there is only the start button.
  _openVacuumSheet(entity_id, fromBadge) {
    var o = (((this._config || {}).entities || {})[entity_id]) || {}, area = fromBadge ? null : this._lastArea;
    this._openSheet({ name: o.name || this._vacName(entity_id), icon: "i-vacuum", status: "", rows: [], back: area ? function () { this._openAreaSheet(area); }.bind(this) : false });
    this._vacSheet = entity_id;
    this._vacHtml = null;
    this._$("sheetMore").hidden = false;
    this._fillVacSheet();
  }
  _vacInfo(id) {
    var h = this._hass, st = h.states[id] || { state: "unavailable", attributes: {} }, a = st.attributes, obj = id.split(".")[1];
    var mode = h.states["select." + obj + "_cleaning_mode"], live = !!mode && mode.state !== "unavailable" && mode.state !== "unknown";
    var off = st.state === "unavailable" || st.state === "unknown";
    // while it can't be changed the select is unavailable, the vacuum's own attribute still has the value
    return { st: st, a: a, off: off, mode: mode, live: live, cur: live ? mode.state : this._slug(a.cleaning_mode), genius: h.states["select." + obj + "_cleangenius"],
      smart: !off && (!!a.cleangenius_cleaning || (!!a.cleangenius && this._slug(a.cleangenius) !== "off")) };
  }
  // CleanGenius locks the mode: switch it off first, and send the mode once the select is back
  _vacSetMode(id, opt) {
    var self = this, v = this._vacInfo(id), sent = false, t0 = Date.now(), p = { id: id, opt: opt };
    if (!v.mode || (!v.smart && v.cur === opt)) return;
    var call = function (ent, o) {
      var r = self._hass.callService("select", "select_option", { entity_id: ent, option: o });
      if (r && r.catch) r.catch(function () { p.fail = true; });
    };
    this._vacPend = p;
    if (v.smart && v.genius) call(v.genius.entity_id, "off");
    var tick = function () {
      if (self._vacPend !== p) return;
      var n = self._vacInfo(id);
      if (!sent && !n.smart && n.live) { sent = true; if (n.cur !== opt) call(n.mode.entity_id, opt); }
      if (sent && n.cur === opt) self._vacPend = null;
      else if (p.fail || Date.now() - t0 > 12000) { p.failed = true; if (self._vacSheet === id) self._fillVacSheet(); setTimeout(function () { if (self._vacPend === p) { self._vacPend = null; if (self._vacSheet === id) self._fillVacSheet(); } }, 4000); return; }
      else setTimeout(tick, 300);
      if (self._vacSheet === id) self._fillVacSheet();
    };
    tick();
  }
  _fillVacSheet() {
    var id = this._vacSheet, self = this, t = this._t.bind(this), v = this._vacInfo(id), a = v.a, s = v.st.state;
    var started = !!a.started, wash = !!a.washing, toWash = !!a.returning_to_wash, fault = this._vacFault(v.st);
    var active = s === "cleaning" || s === "returning" || (s === "docked" && wash), paused = !active && (s === "paused" || started);
    var status = v.off ? t("vm_offline") : fault || (wash ? t("vm_washing") : toWash ? t("vm_to_wash") : t("vs_" + s) === "vs_" + s ? s : t("vs_" + s));
    var sub = '<span' + (fault || s === "error" ? ' class="vm-alert"' : "") + '>' + status + '</span>' + (!v.off && a.battery != null ? " · " + t("vm_battery", { n: a.battery }) : "");
    if (this._vacSub !== sub || !this._$("sheetSub").firstChild) { this._vacSub = sub; this._$("sheetSub").innerHTML = sub; }

    var pend = this._vacPend && this._vacPend.id === id ? this._vacPend : null, want = pend && !pend.failed ? pend.opt : null;
    var both = v.cur === "mopping_after_sweeping" ? v.cur : "sweeping_and_mopping";
    var lock = v.off || (v.smart ? started : !v.live), html = "";
    if (v.mode) {
      var air = '<path d="M3 9h9.5a2.6 2.6 0 1 0-2.6-2.6M3 13h14.5a2.6 2.6 0 1 1-2.6 2.6M3 17h7"/>', drop = '<path d="M12 3.5c3.4 4.2 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.1-5.8 5.5-10z"/>';
      html += '<div class="vm-row">' + [["sweeping", 24, air], [both, 44, air + '<g transform="translate(20 0)">' + drop + '</g>'], ["mopping", 24, drop]].map(function (m) {
        var on = want ? want === m[0] : !v.smart && !v.off && v.cur === m[0];
        return '<button class="vm' + (on ? " on" : "") + (want && on ? " pend" : "") + '" data-opt="' + m[0] + '" aria-pressed="' + on + '"' + (lock && !want ? " disabled" : "") + '><svg viewBox="0 0 ' + m[1] + ' 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + m[2] + '</svg><b>' + t("vm_" + m[0]) + '</b></button>';
      }).join("") + '</div>';
      var note = v.off || want ? "" : pend ? t("vm_failed") : v.smart ? t(started ? "vm_smart_run" : "vm_smart") : lock && !wash && !toWash ? t("vm_locked") : "";
      if (note) html += '<p class="vm-note">' + note + '</p>';
    }
    var dock = !v.off && s !== "returning" && (s !== "docked" || started);
    html += '<div class="vm-acts"><button class="vm-go" data-act="' + (active ? "pause" : "start") + '"' + (v.off ? " disabled" : "") + '>' + t(active ? "vm_pause" : paused ? "vm_resume" : "vm_start") + '</button>' +
      (dock ? '<button class="vm-dock" data-act="return_to_base">' + t("vm_dock") + '</button>' : "") + '</div>';
    if (html === this._vacHtml) return;
    this._vacHtml = html;
    var body = this._$("sheetBody");
    body.innerHTML = html;
    body.querySelectorAll("[data-act]").forEach(function (b) { b.addEventListener("click", function () { self._svc("vacuum", b.getAttribute("data-act"), id); }); });
    body.querySelectorAll("[data-opt]").forEach(function (b) { b.addEventListener("click", function () { self._vacSetMode(id, b.getAttribute("data-opt")); }); });
  }

  _openLockSheet(entity_id, fromBadge) {
    var o = (((this._config || {}).entities || {})[entity_id]) || {}, area = fromBadge ? null : this._lastArea;
    this._openSheet({ name: o.name || this._t("lock_title"), icon: "i-lock", status: "", rows: [], back: area ? function () { this._openAreaSheet(area); }.bind(this) : false });
    this._lockSheet = entity_id;
    this._lockHtml = null;
    this._fillLockSheet();
  }
  _fillLockSheet() {
    var id = this._lockSheet, h = this._hass, self = this, t = this._t.bind(this);
    var o = (((this._config || {}).entities || {})[id]) || {}, ls = this._lockState(id);
    var fmt = function (ms) {
      var d = new Date(ms), n = new Date();
      var hm = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2) + ":" + ("0" + d.getSeconds()).slice(-2);
      // two fixed columns (date, time) so every row lines up
      return '<span class="lk-d">' + (d.toDateString() === n.toDateString() ? "" : t("lock_date", { m: d.getMonth() + 1, d: d.getDate() })) + '</span><span class="lk-t">' + hm + '</span>';
    };
    var items = [];
    (o.events || []).forEach(function (ev) {
      var st = h.states[ev.entity], ms = st ? Date.parse(st.state) : NaN;
      if (!isNaN(ms)) items.push({ label: ev.label, ms: ms, alarm: !!ev.alarm });
    });
    items.sort(function (a, b) { return b.ms - a.ms; });
    var last = o.last_unlock && h.states[o.last_unlock] && ["unknown", "unavailable"].indexOf(h.states[o.last_unlock].state) === -1 ? this._lockLast(o, h.states[o.last_unlock].state, true) : null;
    var html = "";
    var canLock = ["unlocked", "open", "jammed"].indexOf(ls) !== -1;
    html += '<div class="lk-head' + (ls === "locked" ? "" : " unlk") + '"><span class="lk-ico">' + this._icon(ls === "locked" ? "i-lock" : "i-unlock") + '</span><b>' + (t("lock_" + ls) === "lock_" + ls ? ls : t("lock_" + ls)) + '</b>' +
      (canLock ? '<button class="lock-btn" id="lkBtn">' + t("lock_btn") + '</button>' : "") + '</div>';
    if (last) html += '<div class="lk-row' + (last.unknown ? " alarm" : "") + '"><span>' + last.text + '</span></div>';
    if (items.length) html += '<div class="row-section-label">' + t("lock_recent") + '</div>' + items.map(function (i) {
      return '<div class="lk-row' + (i.alarm ? " alarm" : "") + '"><span>' + i.label + '</span><small>' + fmt(i.ms) + '</small></div>';
    }).join("");
    if (html === this._lockHtml) return;
    this._lockHtml = html;
    var body = this._$("sheetBody");
    body.innerHTML = html;
    var b = body.querySelector("#lkBtn");
    if (b) b.addEventListener("click", function () { self._svc("lock", "lock", id); });
    this._$("sheetSub").textContent = "";
  }

  // "who + how + when" from the Last Unlock sensor text: "Sam (password 2) 17:43:23" / "unknown (password 2) ..." / "temporary password 17:43:23".
  // The text has the time of day only, so another day shows the date of the sensor's last update instead of the time.
  _lockLast(o, lu, full) {
    if (!lu) return null;
    var h = this._hass, t = this._t.bind(this);
    var m = /^(.*?)\s*\((fingerprint|password)\s*(\d+)\)\s*(\d\d:\d\d(?::\d\d)?)$/.exec(lu), tm = /^temporary password\s*(\d\d:\d\d(?::\d\d)?)/.exec(lu);
    // the tile shows HH:MM; the detail sheet (full) HH:MM:SS
    var hhmm = m ? m[4] : tm ? tm[1] : "", unk = false, who, text;
    if (!full) hhmm = hhmm.slice(0, 5);
    var when = new Date(h.states[o.last_unlock].last_changed), now = new Date();
    var at = hhmm && (isNaN(when) || when.toDateString() === now.toDateString()) ? hhmm : isNaN(when) ? hhmm : t("lock_date", { m: when.getMonth() + 1, d: when.getDate() }) + (full && hhmm ? " " + hhmm : "");
    if (m) {
      var how = t("lock_by_" + m[2]);
      unk = m[1] === "unknown" || !m[1];
      text = unk ? t("lock_unknown", { how: how, id: m[3], at: at }) : t("lock_known", { who: m[1], how: how, at: at });
    } else if (tm) text = t("lock_temp", { at: at });
    else text = lu;
    return { text: text, unknown: unk };
  }
  _lockUnknown(entity_id) {
    var o = (((this._config || {}).entities || {})[entity_id]) || {}, st = o.last_unlock && this._hass.states[o.last_unlock];
    var r = st && this._lockState(entity_id) !== "locked" && this._lockLast(o, st.state === "unavailable" || st.state === "unknown" ? "" : st.state);
    return !!(r && r.unknown);
  }
  // status line: state, then (from the entity's config: last_unlock / door sensor ids) who unlocked last and when, door closed / open
  _lockText(state, entity_id) {
    var k = "lock_" + state, t = this._t(k);
    // locked / unlocked are shown by the icon (and the 上锁 button); only the other states get a word
    var parts = state === "locked" || state === "unlocked" ? [] : [t === k ? state : t];
    var o = (((this._config || {}).entities || {})[entity_id]) || {}, h = this._hass;
    var sv = function (id) { var e = id && h.states[id]; return e && e.state !== "unavailable" && e.state !== "unknown" ? e.state : ""; };
    var door = sv(o.door);
    if (door === "open") parts.push(this._t("lock_door_open"));
    var lu = sv(o.last_unlock);
    // who unlocked only matters while it is not locked
    var ul = state === "locked" ? null : this._lockLast(o, lu);
    if (ul) parts.push(ul.text);
    return parts.join(" · ");
  }
  // status text under a pulled-out device tile (vacuums report their real state, speakers playing / paused / off)
  _devStatus(entity_id) {
    var st = this._hass.states[entity_id];
    if (entity_id.indexOf("vacuum.") === 0 && st) {
      var key = "vs_" + st.state;
      var txt = this._t(key);
      return txt === key ? st.state : txt;
    }
    if (this._isSpeaker(entity_id)) return this._t(this._isOn(entity_id) ? "sp_playing" : st.state === "paused" && !this._tvIdle(entity_id) ? "sp_paused" : "off");
    return this._t(this._isOn(entity_id) ? "on" : "off");
  }
  _toggle(entity_id) {
    var domain = entity_id.split(".")[0];
    if (domain === "vacuum") {
      // tap while cleaning / returning sends it home, otherwise starts a run
      this._svc("vacuum", this._isOn(entity_id) ? "return_to_base" : "start", entity_id);
    } else if (domain === "climate") {
      var on = this._isOn(entity_id);
      this._svc("climate", on ? "turn_off" : "turn_on", entity_id);
    } else if (domain === "input_boolean") {
      this._svc("input_boolean", "toggle", entity_id);
    } else if (this._isSpeaker(entity_id)) {
      // speakers (Sonos) can't be turned on/off, so a tap plays or pauses
      this._svc("media_player", "media_play_pause", entity_id);
    } else {
      this._svc(domain, "toggle", entity_id);
    }
  }

  _build() {
    var root = this.attachShadow({ mode: "open" });
    root.innerHTML = this._skeleton();
    var $ = this._$ = function (id) { return root.getElementById(id); };
    this._root = root;
    this._rainSetup();

    $("sheetClose").addEventListener("click", this._closeSheet.bind(this));
    $("sheetMore").addEventListener("click", function () { var id = this._vacSheet || (this._dev && this._dev.id); if (id) this._moreInfo(id); }.bind(this));
    $("sheetBack").addEventListener("click", function () { this._navBack = true; if (this._backFn) this._backFn(); this._navBack = false; }.bind(this));
    $("scrim").addEventListener("click", function (e) { if (e.target === $("scrim")) this._closeSheet(); }.bind(this));
    $("radialTrigger").addEventListener("click", this._openAreaList.bind(this));
    $("fpAll").addEventListener("click", this._openAreaList.bind(this));
    $("fpMap").addEventListener("click", function (e) {
      var had = this._presPickClose(), pz = e.target.closest("[data-pz]");
      if (pz) {
        var ks = (pz.getAttribute("data-pzs") || "").split(",").filter(Boolean);
        // a bubble shared by several zones asks which camera; tapping it again closes the list
        if (ks.length > 1) { if (!had) this._presPicker(pz, ks); }
        else this._openZoneSheet(pz.getAttribute("data-pz"));
        return;
      }
      var t = e.target.closest("[data-area]");
      var a = t && this._AREAS.find(function (x) { return x.id === t.getAttribute("data-area"); });
      if (a) this._openAreaSheet(a, true);
    }.bind(this));
    this._fpMount();
    $("badges").addEventListener("click", function (e) {
      var badge = e.target.closest(".badge[data-list-sensor], .badge[data-power], .badge[data-appl], .badge[data-vac], .badge[data-more], .badge[data-persons], .badge[data-lock-alert], .badge[data-wx]");
      if (!badge) return;
      if (badge.hasAttribute("data-lock-alert")) { this._openLockSheet(badge.getAttribute("data-lock-alert"), true); return; }
      if (badge.hasAttribute("data-more")) { this._moreInfo(badge.getAttribute("data-more")); return; }
      if (badge.hasAttribute("data-persons")) { this._openPersonsSheet(); return; }
      if (badge.hasAttribute("data-wx")) { this._openWeatherSheet(); return; }
      if (badge.hasAttribute("data-vac")) { this._openVacuumSheet((this._config || {}).vacuum, true); return; }
      if (badge.hasAttribute("data-appl")) { this._openApplianceSheet(parseInt(badge.getAttribute("data-appl"), 10)); return; }
      if (badge.hasAttribute("data-power")) { this._openPowerSheet(); return; }
      this._openEntityListSheet(badge.getAttribute("data-list-sensor"), badge.getAttribute("data-list-title"), badge.getAttribute("data-list-icon"));
    }.bind(this));
    $("presChips").addEventListener("click", function (e) {
      var c = e.target.closest("[data-pz]");
      if (c) this._openZoneSheet(c.getAttribute("data-pz"));
    }.bind(this));
    $("visitorBtn").addEventListener("click", this._openVisitorSheet.bind(this));
    $("occupancyList").addEventListener("click", function (e) {
      // gate_alert live view: expands to the full camera sheet, gate stays open
      var ex = e.target.closest(".camexp");
      if (ex) {
        this._openCameraSheet(ex.getAttribute("data-cam"), ex.getAttribute("data-label"), { back: null });
        return;
      }
      var btn = e.target.closest(".occupancybtn");
      if (!btn) return;
      // gate_alert top row: one tap closes the open gate, no confirmation
      if (btn.hasAttribute("data-gate")) {
        if (this._gateHoldT) return;
        this._holdGate();
        this._svc("switch", "turn_off", this._config.gate_alert.entity);
      } else this._openZoneSheet(btn.getAttribute("data-zone"));
    }.bind(this));
    $("occupancyList").addEventListener("scroll", this._occMore.bind(this), { passive: true });
    $("occupancyList").addEventListener("animationend", function (e) {
      var el = e.target;
      if (el.classList && el.classList.contains("leaving")) { el.remove(); this._occTidy(); }
      else if (el.classList) el.classList.remove("enter");
      this._fitSoon(true);
    }.bind(this));
    $("occupancyList").addEventListener("scroll", function () { this._lastScroll = Date.now(); }.bind(this), { passive: true });
    $("pgChip").addEventListener("click", function () { this._setPage("alerts"); }.bind(this));
    $("mapChip").addEventListener("click", function () { this._setPage("home"); }.bind(this));
    this._pageGestures();
    $("occMore").addEventListener("click", function () {
      var l = $("occupancyList");
      l.scrollBy({ top: Math.max(60, l.clientHeight * 0.8), behavior: "smooth" });
    });
    $("powerBtn").addEventListener("click", this._openPowerSheet.bind(this));
    // sleep button. Config: sleep: { entity | entities: [...], script?, confirm? }
    //  - entities: the button reads "on" when ANY of them is on
    //  - script: tapping calls this script instead of toggling the entity
    //  - confirm (default true): the first tap arms the button for 3 s ("tap again
    //    to confirm"), the second tap fires - guards against accidental taps
    var sleepBtn = $("sleepBtn"), sleepArmT = null;
    var sleepDisarm = function () {
      clearTimeout(sleepArmT); sleepArmT = null;
      sleepBtn.classList.remove("armed");
      sleepBtn.querySelector(".sub").textContent = this._t("tap_toggle");
    }.bind(this);
    sleepBtn.addEventListener("click", function () {
      var sl = (this._config || {}).sleep || {};
      var ids = sl.entities || (sl.entity ? [sl.entity] : []);
      if (!ids.length && !sl.script) return;
      if (sl.confirm !== false && !sleepArmT) {
        sleepBtn.classList.add("armed");
        sleepBtn.querySelector(".sub").textContent = this._t("sleep_confirm");
        sleepArmT = setTimeout(sleepDisarm, 3000);
        return;
      }
      sleepDisarm();
      if (sl.script) this._svc("script", "turn_on", sl.script);
      else this._toggle(ids[0]);
    }.bind(this));

    var alarmBtn = $("alarmBtn");
    var holdTimer = null;
    var startHold = function (e) {
      e.preventDefault();
      try { alarmBtn.setPointerCapture(e.pointerId); } catch (err) {}
      alarmBtn.classList.add("holding");
      holdTimer = setTimeout(function () { holdTimer = null; this._openAlarmSheet(); }.bind(this), 450);
    }.bind(this);
    var cancelHold = function (e) {
      alarmBtn.classList.remove("holding");
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
      try { alarmBtn.releasePointerCapture(e.pointerId); } catch (err) {}
    };
    alarmBtn.addEventListener("pointerdown", startHold);
    alarmBtn.addEventListener("pointerup", cancelHold);
    alarmBtn.addEventListener("pointercancel", cancelHold);

    $("powerBtn").querySelector(".icon").innerHTML = this._icon("i-power");
    $("sleepBtn").querySelector(".icon").innerHTML = this._icon("i-bed");
    $("alarmBtn").querySelector(".icon").innerHTML = this._icon("i-shield");
    $("visitorBtn").querySelector(".icon").innerHTML = this._icon("i-bell");

    this._visitorSheetOpen = false;
    this._prevVisitor = null;

    // Safety net: force a re-sync of any open sheet's row switches,
    // independent of hass updates. _render() only re-evaluates rows when
    // hass itself ticks; if some external mutation ever sets a row's "on"
    // class without going through _isOn() (root cause unconfirmed —
    // intermittent, survived instrumenting classList.add/toggle/className/
    // setAttribute/innerHTML on desktop Chrome), a wrong display shouldn't
    // persist. Three independent triggers, since rAF alone is unreliable on
    // mobile (commonly throttled/paused when the screen is off, the app is
    // backgrounded, or the WebView isn't actively compositing):
    //  - requestAnimationFrame: sub-frame correction while actively visible
    //  - setInterval: a backstop that (per spec) still fires at roughly
    //    1/sec even when rAF is fully paused in the background
    //  - visibilitychange: an immediate resync the instant the screen wakes
    //    or the app returns to the foreground, not waiting for either loop
    // Not throttled: whatever sets a row wrong needs correcting as fast as
    // possible, since each occurrence is now visible for however long it
    // takes to self-correct. _syncRows() itself is cheap when idle (early
    // return) and, when a sheet is open, only writes to the DOM for rows
    // whose value actually changed — so running every frame is fine.
    var self = this;
    (function syncLoop() {
      try { self._syncRows(); } catch (err) { console.error("floor-console-card syncLoop error", err); }
      requestAnimationFrame(syncLoop);
    })();
    setInterval(function () {
      try { self._syncRows(); } catch (err) { console.error("floor-console-card syncInterval error", err); }
    }, 1000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) self._syncRows();
    });
    // time-left text in appliance badges only changes with the clock
    setInterval(function () {
      if (self._hass && (self._config.appliances || []).length && !document.hidden) self._render();
    }, 30000);
  }

  _icon(id) {
    if (String(id).indexOf(":") > 0) return '<ha-icon icon="' + id + '"></ha-icon>';
    return '<svg viewBox="0 0 24 24"><use href="#' + id + '"/></svg>';
  }

  // ---- configuration-driven areas ---------------------------------------
  // Areas, rows and icons are generated from HA's own registries (floors,
  // areas, devices, entities); the card config only carries exceptions.
  // See `areas`, `entities`, `exclude`, `order` in the card config.
  get _AREAS() {
    var h = this._hass;
    if (!h) return [];
    var key = this._areasKey;
    if (!key || key.e !== h.entities || key.d !== h.devices || key.a !== h.areas || key.f !== h.floors || key.n !== Object.keys(h.states).length) {
      this._areasKey = { e: h.entities, d: h.devices, a: h.areas, f: h.floors, n: Object.keys(h.states).length };
      this._areasCache = this._buildAreas();
    }
    return this._areasCache;
  }

  // attribute of the *_on / curtains_open sensors that lists this floor's entities
  _floorAttr() {
    var cfg = this._config || {}, h = this._hass;
    var fl = cfg.floor && h && h.floors ? h.floors[cfg.floor] : null;
    return cfg.floor_attr || (fl ? ["", "first_floor", "second_floor", "third_floor", "fourth_floor"][fl.level] : "") || "second_floor";
  }

  // entity ids a *_on sensor lists for this floor, plus its `common` attribute
  // (entities with no floor, e.g. the garage) unless include_common is false
  _floorIds(st) {
    var a = (st && st.attributes) || {}, cfg = this._config || {};
    var ids = (a[this._floorAttr()] || []).slice();
    if (cfg.include_common !== false) (a.common || []).forEach(function (id) { if (ids.indexOf(id) === -1) ids.push(id); });
    return ids;
  }

  _gateRow() {
    var found = null;
    this._AREAS.some(function (a) { return a.rows.some(function (r) { if (r.gate) { found = r; return true; } }); });
    return found;
  }

  _cleanName(n) { return String(n || "").replace(/\s*light ?bulb\d*$/i, "").trim(); }

  _isSpeaker(id) { var st = this._hass.states[id]; return id.indexOf("media_player.") === 0 && !!st && !!st.attributes && st.attributes.device_class === "speaker"; }

  _iconFor(id, d, cfg) {
    if (this._isSpeaker(id)) return "mdi:speaker";
    var base = { light: "i-bulb", fan: "i-fan", climate: "i-ac", media_player: "i-tv", cover: "i-curtain", vacuum: "i-vacuum" }[d] || "i-bulb";
    if (d !== "light") return base;
    var hints = cfg.icon_hints || [["chu_ju|ju_deng|gui", "i-cabinet"], ["chuang_lian", "i-curtain"], ["yang_tai", "i-balcony"], ["da_men", "i-door"]];
    for (var i = 0; i < hints.length; i++) if (new RegExp(hints[i][0]).test(id)) return hints[i][1];
    return base;
  }

  _subFor(id, d) {
    var st = this._hass.states[id];
    if (d === "light") {
      var m = st && st.attributes && st.attributes.entity_id;
      return Array.isArray(m) ? this._t("bulbs", { n: m.length }) : this._t("single");
    }
    if (this._isSpeaker(id)) return this._t("speaker");
    return { fan: this._t("fan"), climate: this._t("climate"), media_player: this._t("tv"), vacuum: this._t("vacuum") }[d] || "";
  }

  _autoRows(ids, cfg, prefixes) {
    var h = this._hass, ents = cfg.entities || {}, self = this;
    var gauze = new RegExp(cfg.gauze || "sha_lian|纱帘|sheer", "i");
    var rank = { lock: -1, light: 0, fan: 1, climate: 2, media_player: 3, cover: 4, camera: 5 };
    var seen = {};
    var list = ids.filter(function (id) { if (seen[id]) return false; seen[id] = true; return true; });
    var fullOf = function (id) { var o = ents[id] || {}; return o.name || self._cleanName(h.states[id].attributes.friendly_name || id); };
    var nameOf = function (id) {
      var n = fullOf(id);
      if ((ents[id] || {}).name || cfg.strip_area_prefix === false) return n;
      for (var i = 0; i < (prefixes || []).length; i++) {
        var p = prefixes[i];
        if (p && n.length > p.length && n.indexOf(p) === 0) {
          var rest = n.slice(p.length).replace(/^[\s\-_·]+/, "");
          if (rest && rest !== self._t("bare_light") && rest !== "灯" && !/^[\/／]/.test(rest)) return rest;
        }
      }
      return n;
    };
    list.sort(function (a, b) {
      var da = (ents[a] || {}).gate ? 0.5 : (ents[a] || {}).kind === "exhaust" ? 0.6 : rank[a.split(".")[0]], db = (ents[b] || {}).gate ? 0.5 : (ents[b] || {}).kind === "exhaust" ? 0.6 : rank[b.split(".")[0]];
      if (da == null) da = 9;
      if (db == null) db = 9;
      if (da !== db) return da - db;
      var oa = (ents[a] || {}).order, ob = (ents[b] || {}).order;
      if (oa != null && ob != null && oa !== ob) return oa - ob;
      if (oa != null && ob == null) return -1;
      if (oa == null && ob != null) return 1;
      return nameOf(a).localeCompare(nameOf(b), "zh");
    });
    var rows = [], curt = { curtain: [], sheer: [] };
    list.forEach(function (id) {
      var d = id.split(".")[0], o = ents[id] || {};
      if (!h.states[id]) return;
      if (d === "cover") {
        var kd = { "窗帘": "curtain", "纱帘": "sheer" }[o.kind] || o.kind;
        curt[kd === "curtain" || kd === "sheer" ? kd : (gauze.test(id + " " + nameOf(id)) ? "sheer" : "curtain")].push(id);
        return;
      }
      if (o.gate) { rows.push({ icon: o.icon || "i-gate", label: nameOf(id), gate: true, entity: id, cam: o.cam, trigger: o.trigger, keepOpen: o.keep_open, doorbell: o.doorbell }); return; }
      if (d === "lock") { rows.push({ icon: o.icon || "i-door", label: o.label || nameOf(id), lock: true, entity: id }); return; }
      if (d === "camera") { rows.push({ icon: "i-cctv", label: nameOf(id), sub: self._t("tap_view"), camera: id }); return; }
      // exhaust fan (a switch): breathing rings drawn inwards while it runs
      if (o.kind === "exhaust") { rows.push({ icon: o.icon || "i-exhaust", exhaust: true, section: o.section, label: o.label || nameOf(id), fullLabel: fullOf(id), sub: o.sub != null ? o.sub : self._t("exhaust"), entity: id }); return; }
      rows.push({ icon: o.icon || self._iconFor(id, d, cfg), section: o.section, label: o.label || nameOf(id), fullLabel: fullOf(id), sub: o.sub != null ? o.sub : self._subFor(id, d), entity: id });
    });
    ["curtain", "sheer"].forEach(function (k) {
      if (curt[k].length) rows.push({ curtain: true, sheer: k === "sheer", kind: self._t(k), icon: "i-curtain", entities: curt[k] });
    });
    return rows;
  }

  _buildAreas() {
    var h = this._hass, cfg = this._config || {}, self = this;
    var acfg = cfg.areas || {};
    var floor = cfg.floor && h.floors ? h.floors[cfg.floor] : null;
    var floorName = floor ? floor.name || "" : "";
    // lights that are members of a light group are shown through the group
    var members = {};
    Object.keys(h.states).forEach(function (id) {
      if (id.indexOf("light.") !== 0) return;
      var m = h.states[id].attributes.entity_id;
      if (Array.isArray(m)) m.forEach(function (x) { members[x] = true; });
    });
    var gone = {};
    (cfg.exclude || []).forEach(function (id) { gone[id] = true; });
    var doms = { light: 1, fan: 1, climate: 1, cover: 1, media_player: 1, camera: 1 };
    var byArea = {};
    Object.keys(h.entities).forEach(function (id) {
      var e = h.entities[id], d = id.split(".")[0];
      if (!doms[d] || e.hidden || e.entity_category || !h.states[id] || gone[id] || (d === "light" && members[id])) return;
      var dev = e.device_id && h.devices[e.device_id];
      var aid = e.area_id || (dev && dev.area_id);
      if (aid) (byArea[aid] = byArea[aid] || []).push(id);
    });
    var hints = cfg.area_hints || [
      ["ke_ting", "i-sofa", "function"], ["fan_ting|can_ting", "i-table", "function"], ["chu_fang", "i-stove", "function"],
      ["shu_fang", "i-book", "room"], ["zhu_ren_fang|ke_fang", "i-bed", "room"], ["zou_lang", "i-path", "common"],
      ["xuan_guan", "i-frame", "common"], ["che_fang", "i-car", "common"], ["hou_yuan", "i-tree", "common"]
    ];
    var areas = [];
    Object.keys(h.areas).forEach(function (aid) {
      var a = h.areas[aid], ac = acfg[aid] || {};
      if (aid === "default" || ac.hide) return;
      if (a.floor_id && cfg.floor && a.floor_id !== cfg.floor) return;
      var rows;
      if (ac.rows) {
        rows = ac.rows.map(function (r) {
          var o = Object.assign({}, r);
          // a configured entity row without `sub` gets the same default as an auto row
          if (o.entity && o.sub == null && h.states[o.entity]) o.sub = self._subFor(o.entity, o.entity.split(".")[0]);
          return o;
        });
      } else {
        var skip = {};
        (ac.exclude || []).forEach(function (id) { skip[id] = true; });
        var ids = (byArea[aid] || []).filter(function (id) { return !skip[id]; }).concat(ac.add || []);
        var fl = floorName && a.name.indexOf(floorName) === 0 ? a.name.slice(floorName.length) : a.name;
        rows = self._autoRows(ids, cfg, [ac.name, fl, a.name].filter(function (x, i, arr) { return x && arr.indexOf(x) === i; }));
      }
      (ac.cameras || []).forEach(function (c) {
        rows.push({ icon: "i-cctv", label: c.label, sub: self._t("tap_view"), camera: c.entity });
      });
      if (!rows.length) return;
      var hint = null;
      hints.some(function (x) { if (new RegExp(x[0]).test(aid)) { hint = x; return true; } });
      var name = ac.name || a.name;
      if (!ac.name && floorName && name.indexOf(floorName) === 0) name = name.slice(floorName.length);
      areas.push({
        id: aid, floor: a.floor_id, common: !!ac.common, name: name, roman: ac.roman || "",
        devCols: ac.device_columns || cfg.device_columns || 3,
        icon: ac.icon || (cfg.ha_icons && a.icon) || (hint && hint[1]) || "i-door",
        cat: ac.cat || (hint && hint[2]) || (a.floor_id ? "room" : "common"),
        rows: rows
      });
    });
    var order = cfg.order || [];
    areas.sort(function (x, y) {
      var ix = order.indexOf(x.id), iy = order.indexOf(y.id);
      if (ix === -1) ix = 1e3; if (iy === -1) iy = 1e3;
      return ix - iy;
    });
    return areas;
  }

  // what's running in an area besides its lights (the map's corner dots, the area list's dot)
  _areaRunning(a) {
    var on = this._isOn.bind(this), cfg = this._config || {}, h = this._hass, out = { fan: false, ac: false, media: false, curtain: false, play: false, exh: false };
    a.rows.forEach(function (r) {
      if (r.curtain) { if (r.entities.some(on)) out.curtain = true; return; }
      if (!r.entity || r.gate || !on(r.entity)) return;
      var d = r.entity.split(".")[0];
      if (r.exhaust) { out.exh = true; return; }
      if (d === "fan") out.fan = true;
      else if (d === "climate") out.ac = true;
      // media playing (not just on or paused) shows the play badge; the
      // bottom-left badge is for appliances (a switched cooker, the vacuum, the washer below)
      else if (d === "media_player") { if (h.states[r.entity].state === "playing") out.play = true; }
      else if (d === "switch" || d === "vacuum") out.media = true;
    });
    if (this._applianceRows(a.id).some(function (r) { return this._applianceActive(cfg.appliances[r.appliance]); }.bind(this))) out.media = true;
    return out;
  }
  _areaLive(a) { var r = this._areaRunning(a); return r.fan || r.ac || r.media || r.curtain || r.play || r.exh; }

  // ---- floor plan ---------------------------------------------------------
  _fpMount() {
    var fp = (this._config || {}).floorplan, map = this._$ && this._$("fpMap");
    if (!map) return;
    this._root.querySelector(".radialzone").classList.toggle("has-fp", !!fp);
    this._$("fpAll").hidden = !(fp && fp.all_areas);
    if (!fp) { map.innerHTML = ""; this._fp = null; return; }
    if (this._fp && this._fp.src === fp) return;
    var r = fccFloorplan(fp);
    this._fp = { src: fp, lit: {}, pins: {}, ratio: r.view[2] / r.view[3] };
    map.style.aspectRatio = r.view[2] + " / " + r.view[3];
    // tap_radius: only a circle of that many px around each icon is tappable, not the whole room
    map.classList.toggle("pin-only", fp.tap_radius > 0);
    map.style.setProperty("--fp-tap", (fp.tap_radius > 14 ? fp.tap_radius - 14 : 0) + "px");
    map.innerHTML = r.svg + '<div class="fp-pins">' + r.pins.map(function (p) {
      return '<button class="fp-pin" data-area="' + p.area + '" style="left:' + (p.x * 100).toFixed(2) + '%;top:' + (p.y * 100).toFixed(2) + '%"><span class="fp-ic"></span>' +
        FCC_FP_BADGES + '</button>';
    }).join("") + "</div>";
    this._energyMount(map, fp.energy);
    this._presKey = null;
    this._fpSt = null;
    if (this._hass) { this._fpRender(); this._renderPresence(); }
  }
  // live state: a room glows while any of its lights is on (`lights` maps a light
  // to its room; unmapped lights light the area's first room), corner dots per
  // area, and the gate drawn open / closed
  _fpRender() {
    var fp = this._fp, map = this._$("fpMap");
    if (!fp) return;
    // same hass object, theme and areas as the last draw: nothing to redraw (load calls this twice)
    var sig = this._hass && this._hass.states;
    if (sig && this._fpSt === sig && this._fpTheme === this._themeName() && this._fpAreas === this._AREAS) return;
    this._fpSt = sig; this._fpTheme = this._themeName(); this._fpAreas = this._AREAS;
    var cfg = this._config.floorplan, lights = cfg.lights || {}, rooms = cfg.rooms || [], lit = {}, self = this;
    var areas = this._AREAS, svg = map.querySelector(".fp-svg");
    var dark = ((FCC_THEMES[this._themeName()] || {}).vars || {})["color-scheme"] === "dark";
    areas.forEach(function (a) {
      var first = rooms.find(function (r) { return r.area === a.id; });
      if (!first) return;
      a.rows.forEach(function (r) {
        if (!r.entity || r.entity.indexOf("light.") !== 0 || !self._isOn(r.entity)) return;
        var id = lights[r.entity] || first.id, st = self._hass.states[r.entity];
        var c = fccLightColour(st, (cfg.light_colours || {})[r.entity], cfg.default_light);
        var room = lit[id] = lit[id] || { white: { r: 0, g: 0, b: 0, w: 0, bri: 0 }, accent: { r: 0, g: 0, b: 0, w: 0, bri: 0 } };
        // white lights light the floor; RGB lights in colour mode add a coloured edge
        var m = fccIsColour(st, c) ? room.accent : room.white;
        m.r += c[0] * c[3]; m.g += c[1] * c[3]; m.b += c[2] * c[3]; m.w += c[3]; m.bri = Math.max(m.bri, c[3]);
      });
    });
    var colour = function (m) { return fccGlowTint([m.r / m.w, m.g / m.w, m.b / m.w], dark); };
    map.querySelectorAll(".f-rm").forEach(function (g) {
      var id = g.getAttribute("data-room"), room = lit[id], key = "--fpg-" + id.replace(/[^a-zA-Z0-9_-]/g, "_");
      g.classList.toggle("lit", !!room);
      g.classList.toggle("acc", !!(room && room.accent.w));
      // by day an indoor room with no light on is dimmed so the lit ones stand out; at night it is dark enough already
      var dim = g.querySelector(".f-dim");
      if (dim) dim.style.opacity = !room && !dark ? Math.max(0, Math.min(0.7, +cfg.dim_unlit || 0)) : 0;
      if (!room) return;
      var base = room.white.w ? room.white : room.accent, glow = g.querySelector(".f-glow");
      svg.style.setProperty(key, colour(base).join(","));
      // a dimmed light glows softer; a strip alone only tints the floor faintly
      glow.style.opacity = ((0.45 + 0.55 * base.bri) * (room.white.w ? 1 : 0.15)).toFixed(2);
      if (room.accent.w) {
        var acc = g.querySelector(".f-accent");
        acc.style.stroke = "rgb(" + colour(room.accent).join(",") + ")";
        // with a white light on, the strip is an accent only
        acc.style.opacity = (room.white.w ? 0.35 + 0.3 * room.accent.bri : 0.35 + 0.3 * room.accent.bri).toFixed(2);
      }
    });
    map.querySelectorAll(".fp-pin").forEach(function (pin) {
      var id = pin.getAttribute("data-area"), a = areas.find(function (x) { return x.id === id; });
      pin.hidden = !a;
      if (!a) return;
      if (pin.getAttribute("data-icon") !== a.icon) { pin.setAttribute("data-icon", a.icon); pin.querySelector(".fp-ic").innerHTML = self._icon(a.icon); pin.setAttribute("aria-label", a.name); }
      var run = self._areaRunning(a);
      Object.keys(run).forEach(function (k) { pin.classList.toggle("run-" + k, run[k]); });
      var am = rooms.filter(function (r) { return r.area === id && lit[r.id]; }).map(function (r) { var x = lit[r.id]; return x.white.w ? x.white : x.accent; });
      pin.classList.toggle("lit", am.length > 0);
      if (am.length) pin.style.setProperty("--fp-glow", colour(am.reduce(function (s, m) { return { r: s.r + m.r, g: s.g + m.g, b: s.b + m.b, w: s.w + m.w }; }, { r: 0, g: 0, b: 0, w: 0 })).join(","));
    });
    // an RGB edge runs along open-plan dividers; the dashed line would clash with it
    map.querySelectorAll(".f-div").forEach(function (d) {
      d.classList.toggle("off", (d.getAttribute("data-rooms") || "").split(" ").some(function (id) { return lit[id] && lit[id].accent.w; }));
    });
    if (svg && cfg.gate) svg.classList.toggle("gate-open", this._isOn(cfg.gate.entity));
    this._energyRender(map, cfg.energy);
  }

  // ---- energy panel (`floorplan.energy`) ----------------------------------
  // Small panel in the map's bottom-left corner (`position: side`: a column right of
  // the map): solar, house load, grid, battery and the current tariff. Tapping it
  // opens the Energy dashboard, unless `path: false` (kiosks with no way back).
  _energyMount(map, en) {
    var wrap = map.parentElement, side = !!en && en.position === "side";
    if (this._enSize) { this._enSize.disconnect(); this._enSize = null; }
    if (this._enBox) { this._enBox.remove(); this._enBox = null; }
    wrap.classList.toggle("en-side", side);
    if (!en) return;
    var self = this, box = document.createElement("button");
    var ic = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>"; };
    var cell = function (k, d) { return en[k] ? '<span class="en-' + k + '">' + ic(d) + "<b></b><small></small></span>" : ""; };
    box.className = "fp-en";
    box.setAttribute("aria-label", this._t("en_open"));
    box.innerHTML =
      cell("solar", '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>') +
      cell("load", '<path d="M4 11l8-7 8 7M6 10v10h12V10"/>') +
      cell("grid", '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>') +
      cell("soc", '<rect x="7" y="5" width="10" height="16" rx="2"/><path d="M10 2.5h4M10 17h4"/>') +
      (en.price ? '<span class="en-price"><em></em><b></b></span>' : "") +
      (en.fossil && en.grid && en.load ? '<span class="en-clean" hidden><small></small><i><u></u></i><b></b></span>' : "");
    box.addEventListener("click", function (e) {
      e.stopPropagation();
      if (en.path === false) return;
      history.pushState(null, "", en.path || "/energy");
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    });
    box.classList.toggle("static", en.path === false);
    this._enBox = box;
    (side ? wrap : map).appendChild(box);
    // shrink with the map (`fit: viewport` on short screens) so it never grows over the rooms
    if (!side && window.ResizeObserver) {
      this._enSize = new ResizeObserver(function () {
        if (map.clientWidth) box.style.transform = "scale(" + Math.min(1, map.clientWidth / 374).toFixed(3) + ")";
      });
      this._enSize.observe(map);
    }
    if (this._hass) self._energyRender(map, en);
  }
  _energyRender(map, en) {
    var box = en && this._enBox;
    if (!box || !this._hass) return;
    var states = this._hass.states, self = this;
    var num = function (id) { var st = states[id], v = st ? parseFloat(st.state) : NaN; return isFinite(v) ? v : null; };
    var watts = function (id) { var v = num(id); return v === null ? null : /^kW$/i.test((states[id].attributes || {}).unit_of_measurement || "") ? v * 1000 : v; };
    var put = function (k, value, note) {
      var el = box.querySelector(".en-" + k);
      if (!el) return;
      el.querySelector("b").textContent = value;
      el.querySelector("small").textContent = note;
    };
    var kw = function (w) { return w === null ? "–" : (Math.abs(w) / 1000).toFixed(1); };
    put("solar", kw(watts(en.solar)), "kW");
    put("load", kw(watts(en.load)), "kW");
    // grid: positive = importing. battery: positive = discharging.
    var g = watts(en.grid), bp = watts(en.battery), soc = num(en.soc);
    put("grid", kw(g), "kW");
    // grid icon: power tower while buying, dollar sign while exporting, lightning when idle
    var gridCell = box.querySelector(".en-grid");
    if (gridCell) {
      var mode = g === null || Math.abs(g) < 50 ? "idle" : g > 0 ? "buy" : "sell";
      if ((gridCell.dataset.mode || "idle") !== mode) {
        gridCell.dataset.mode = mode;
        gridCell.querySelector("svg").innerHTML = {
          idle: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
          buy: '<path d="M7 22l4-19h2l4 19M5 8h14M9 12.5l7 6M15 12.5l-7 6"/>',
          sell: '<path d="M12 2v20M17 5.5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'
        }[mode];
      }
    }
    put("soc", soc === null ? "–" : Math.round(soc) + "%", bp === null || Math.abs(bp) < 50 ? "" : self._t(bp > 0 ? "en_discharge" : "en_charge"));
    // battery icon fill in quarters; full only above 90%
    var batt = box.querySelector(".en-soc svg");
    if (batt) {
      var quarters = soc === null ? 0 : soc > 90 ? 4 : soc >= 63 ? 3 : soc >= 38 ? 2 : soc >= 10 ? 1 : 0, h = 11 * quarters / 4;
      if (batt.dataset.q !== String(quarters)) {
        batt.dataset.q = quarters;
        batt.innerHTML = '<rect x="7" y="5" width="10" height="16" rx="2"/><path d="M10 2.5h4"/>' +
          (h ? '<rect x="9.5" y="' + (18.5 - h) + '" width="5" height="' + h + '" fill="currentColor" stroke="none"/>' : "");
      }
    }
    // low-carbon share of the house load right now: only the fossil part of what comes
    // from the grid counts against it (solar and battery count as low-carbon); a draw
    // under 50 W is the inverter's idle trickle and counts as none
    var clean = box.querySelector(".en-clean");
    if (clean) {
      var fossil = num(en.fossil), load = watts(en.load), ok = fossil !== null && g !== null && load > 0;
      clean.hidden = !ok;
      if (ok) {
        var pct = Math.round(100 - Math.min(1, (g < 50 ? 0 : g) / load) * Math.min(100, Math.max(0, fossil)));
        clean.querySelector("small").textContent = self._t("en_lowcarbon");
        clean.querySelector("u").style.width = pct + "%";
        clean.querySelector("b").textContent = pct + "%";
      }
    }
    var price = box.querySelector(".en-price");
    if (price) {
      var v = num(en.price), peak = v !== null && en.peak_from != null && v >= en.peak_from;
      price.classList.toggle("peak", peak);
      price.querySelector("em").textContent = v === null || en.peak_from == null ? "" : self._t(peak ? "en_peak" : "en_offpeak");
      price.querySelector("b").textContent = v === null ? "–" : (en.currency || "") + v.toFixed(2);
    }
  }
  _areaStatus(a) {
    var onRows = a.rows.filter(function (r) { return this._isOn(r.entity); }.bind(this));
    if (!onRows.length) return this._t("all_off");
    return this._t(onRows.length === 1 && onRows[0].gate ? "on_list_gate" : "on_list", { names: onRows.map(function (r) { return r.label; }).join(this._t("sep")) });
  }

  // Appliance (washer / dryer ...) badge: shown while the status sensor is in
  // an active state, with the status text and the time left (`remaining` is a
  // timestamp sensor holding the finish time). `idle` lists the states that
  // count as not running.
  _applianceBadge(a, idx) {
    var st = a.status && this._hass.states[a.status];
    if (!st) return "";
    var idle = a.idle || ["power_off", "initial", "unavailable", "unknown"];
    if (idle.indexOf(st.state) !== -1) return "";
    var key = "s_" + st.state, txt = this._t(key);
    var parts = [a.label, txt === key ? st.state : txt];
    var rem = a.remaining && this._hass.states[a.remaining];
    var t = rem ? Date.parse(rem.state) : NaN;
    if (!isNaN(t) && t > Date.now()) {
      var min = Math.max(1, Math.ceil((t - Date.now()) / 60000));
      parts.push(min >= 60 ? this._t("left_hm", { h: Math.floor(min / 60), m: min % 60 }) : this._t("left_m", { m: min }));
    }
    var tone = st.state === "error" ? "--alert" : "--accent";
    return this._badgeHTML(tone, a.icon || "i-washer", parts.join(" · ")).replace('class="badge"', 'class="badge" data-appl="' + idx + '"');
  }

  // Appliances belonging to an area (config `area`, else the area of the status
  // sensor / its device) become tappable rows at the top of that area's sheet.
  _applianceRows(areaId) {
    var h = this._hass, out = [];
    ((this._config || {}).appliances || []).forEach(function (a, i) {
      var e = a.status && h.entities && h.entities[a.status], dev = e && e.device_id && h.devices && h.devices[e.device_id];
      var aid = a.area || (e && e.area_id) || (dev && dev.area_id);
      if (aid === areaId && h.states[a.status]) out.push({ appliance: i, icon: a.icon || "i-washer", label: a.label, sub: this._applianceSubText(a) });
    }.bind(this));
    return out;
  }
  _applianceSubText(a) {
    var parts = [this._applianceStatusText(a)];
    var rem = a.remaining && this._hass.states[a.remaining], t = rem ? Date.parse(rem.state) : NaN;
    if (!isNaN(t) && t > Date.now()) {
      var min = Math.max(1, Math.ceil((t - Date.now()) / 60000));
      parts.push(min >= 60 ? this._t("left_hm", { h: Math.floor(min / 60), m: min % 60 }) : this._t("left_m", { m: min }));
    }
    return parts.join(" · ");
  }
  _applianceActive(a) {
    var st = a.status && this._hass.states[a.status];
    return !!st && (a.idle || ["power_off", "initial", "unavailable", "unknown"]).indexOf(st.state) === -1;
  }

  _fmtMin(min) {
    return min >= 60 ? this._t("dur_hm", { h: Math.floor(min / 60), m: min % 60 }) : this._t("dur_m", { m: min });
  }
  _applianceStatusText(a) {
    var st = this._hass.states[a.status];
    if (!st) return "";
    var key = "s_" + st.state, txt = this._t(key);
    return txt === key ? st.state : txt;
  }
  _applianceInfoHTML(a) {
    var h = this._hass, lines = [];
    var line = function (k, v) { lines.push('<div class="appl-line"><span>' + k + '</span><b>' + v + '</b></div>'); };
    var rem = a.remaining && h.states[a.remaining];
    var t = rem ? Date.parse(rem.state) : NaN;
    if (!isNaN(t) && t > Date.now()) {
      line(this._t("appl_remaining"), this._fmtMin(Math.max(1, Math.ceil((t - Date.now()) / 60000))));
      line(this._t("appl_finish"), new Date(t).toLocaleTimeString(this._lang() === "zh" ? "zh-CN" : undefined, { hour: "2-digit", minute: "2-digit", hour12: false }));
    }
    var total = a.total && h.states[a.total], tm = total ? parseFloat(total.state) : NaN;
    if (!isNaN(tm) && tm > 0) line(this._t("appl_total"), this._fmtMin(Math.round(tm)));
    var cyc = a.cycles && h.states[a.cycles];
    if (cyc && !isNaN(parseFloat(cyc.state))) line(this._t("appl_cycles"), cyc.state);
    return lines.join("");
  }
  _openApplianceSheet(idx, fromArea) {
    var a = ((this._config || {}).appliances || [])[idx];
    if (!a) return;
    var rows = a.power && this._hass.states[a.power] ? [{ icon: "i-power", label: this._t("power"), sub: "", entity: a.power }] : [];
    this._openSheet({ name: a.label, icon: a.icon || "i-washer", status: this._applianceStatusText(a), rows: rows,
      back: fromArea && this._lastArea ? function () { this._openAreaSheet(this._lastArea); }.bind(this) : false });
    var body = this._$("sheetBody");
    body.insertAdjacentHTML("afterbegin", '<div class="appl-info" id="applInfo">' + this._applianceInfoHTML(a) + '</div>');
    body.insertAdjacentHTML("beforeend", '<div class="master-bar"><button class="master-toggle" id="applMore">' + this._t("appl_more") + '</button></div>');
    this._$("applMore").addEventListener("click", function () { this._moreInfo(a.status); }.bind(this));
    this._applOpen = a;
  }

  _badgeHTML(tone, iconId, label, n, listSensor) {
    var attrs = listSensor ? ' data-list-sensor="' + listSensor + '" data-list-icon="' + iconId + '" data-list-title="' + label + '"' : '';
    return '<span class="badge" style="--tone:var(' + tone + ')"' + attrs + '>' + this._icon(iconId) + '<span>' + label + '</span>' + (n != null ? '<span class="n">' + n + '</span>' : '') + '</span>';
  }

  // "Away" badge: the floor's family members (config `persons`, else every
  // person.* with a known state) on a map, with who is home and since when.
  _personIds() {
    var h = this._hass, list = (this._config || {}).persons;
    if (!list) list = Object.keys(h.states).filter(function (e) { return e.indexOf("person.") === 0 && h.states[e].state !== "unknown"; });
    return list.filter(function (e) { return h.states[e]; });
  }
  _fmtAgo(ms) {
    var min = Math.max(1, Math.floor(ms / 60000));
    return min >= 1440 ? this._t("dur_dh", { d: Math.floor(min / 1440), h: Math.floor(min % 1440 / 60) }) : this._fmtMin(min);
  }
  // "since": a state's last_changed restarts at every HA restart, so read the
  // recorder history instead and ignore unavailable/unknown blips around restarts
  // -> { entity: start of its current state in ms, or null when longer than DAYS }
  _statesSince(ids, DAYS) {
    var h = this._hass, now = Date.now();
    if (!ids.length || !h.callWS) return Promise.resolve({});
    return h.callWS({ type: "history/history_during_period", start_time: new Date(now - DAYS * 864e5).toISOString(), end_time: new Date(now).toISOString(),
      entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false }).then(function (res) {
      var out = {};
      ids.forEach(function (e) {
        var cur = h.states[e].state, rows = ((res || {})[e] || []).filter(function (r) { return r.s !== "unavailable" && r.s !== "unknown"; });
        var i = rows.length - 1;
        while (i >= 0 && rows[i].s === cur) i--;
        // the current state has no row of its own yet: unknown, not "longer than the window"
        if (!rows.length || i === rows.length - 1) return;
        // run of the current state starts after rows[i]; reaching the window's start means "longer than the window"
        if (i < 0) { out[e] = null; return; }
        var lu = rows[i + 1].lu != null ? rows[i + 1].lu * 1000 : Date.parse(rows[i + 1].lc || rows[i + 1].last_changed);
        if (!isNaN(lu)) out[e] = lu;
      });
      return out;
    }).catch(function () { return {}; });
  }
  _personSince(ids, body) {
    var h = this._hass, self = this, DAYS = 7;
    this._statesSince(ids, DAYS).then(function (since) {
      ids.forEach(function (e) {
        var el = body.querySelector('.pp-row[data-pid="' + e + '"] small');
        if (!el || !(e in since)) return;
        var d = since[e] === null ? self._t("dur_over", { d: DAYS }) : self._fmtAgo(Date.now() - since[e]);
        el.textContent = el.getAttribute("data-where") + " · " + self._t(h.states[e].state === "home" ? "p_since_home" : "p_since_left", { d: d });
      });
    });
  }
  _ensureHaMap() {
    if (customElements.get("ha-map")) return Promise.resolve();
    var self = this;
    return window.loadCardHelpers().then(function (helpers) {
      var c = helpers.createCardElement({ type: "map", entities: [{ entity: self._personIds()[0] || "zone.home" }] });
      c.hass = self._hass;
      return Promise.race([customElements.whenDefined("ha-map"), new Promise(function (r) { setTimeout(r, 8000); })]);
    }).catch(function () {});
  }
  _openPersonsSheet() {
    var h = this._hass, ids = this._personIds(), self = this;
    var homeN = ids.filter(function (e) { return h.states[e].state === "home"; }).length;
    this._openSheet({ name: this._t("persons_title"), icon: "i-away", status: this._t("persons_home", { n: homeN, t: ids.length }), rows: [] });
    var body = this._$("sheetBody");
    var html = "";
    var withGps = ids.filter(function (e) { var a = h.states[e].attributes; return a.latitude != null && a.longitude != null; });
    if (withGps.length) html += '<div class="pp-map" id="ppMap"></div>';
    html += '<div class="pp-list">' + ids.map(function (e) {
      var st = h.states[e], at = st.attributes, name = at.friendly_name || e;
      var isHome = st.state === "home";
      var where = isHome ? self._t("p_home") : (st.state === "not_home" ? self._t("p_away") : st.state);
      var av = at.entity_picture ? '<img src="' + at.entity_picture + '" alt="">' : '<span>' + name.trim().charAt(0).toUpperCase() + '</span>';
      return '<div class="pp-row' + (isHome ? ' home' : '') + '" data-pid="' + e + '"><div class="pp-av">' + av + '</div><div class="pp-txt"><b>' + name + '</b><small data-where="' + where + '">' + where + '</small></div></div>';
    }).join("") + '</div>';
    body.innerHTML = html;
    body.querySelectorAll(".pp-row").forEach(function (r) {
      r.addEventListener("click", function () { self._moreInfo(r.getAttribute("data-pid")); });
    });
    this._personSince(ids, body);
    if (withGps.length) {
      // ha-map directly: the map card renders nothing when embedded in this HA version.
      // ha-map is lazy-loaded by HA (undefined on a fresh page), so a throwaway map
      // card is created first to trigger its import.
      var slot = this._$("ppMap");
      var cover = document.createElement("div");
      cover.className = "cam-spin pp-cover";
      slot.appendChild(cover);
      var hideCover = function () { cover.style.opacity = "0"; setTimeout(function () { cover.remove(); }, 250); };
      var ents = withGps.concat(h.states["zone.home"] ? ["zone.home"] : []).map(function (e) { return { entity_id: e }; });
      this._ensureHaMap().then(function () {
        if (!slot.isConnected) return;
        var m = document.createElement("ha-map");
        m.hass = self._hass; m.entities = ents; m.zoom = 14; m.autoFit = true; m.fitZones = true;
        m.style.cssText = "display:block;height:100%;width:100%";
        slot.insertBefore(m, cover);
        self._ppMapEl = m;
        // ha-map marks its inner map element "drawn" once the map is really painted
        var t0 = Date.now(), iv = setInterval(function () {
          var d = m.shadowRoot && m.shadowRoot.getElementById("map");
          if (!slot.isConnected || (d && d.classList.contains("drawn")) || Date.now() - t0 > 20000) { clearInterval(iv); hideCover(); }
        }, 150);
      });
    }
  }

  // Weather badge tap (only with `weather_station`): station and forecast side by side, the one the badge is showing
  // highlighted in the badge's colour. A station that is down collapses to one "offline" row.
  // weather_station: { temperature, humidity, wind_speed, illuminance, uv_index } (all but temperature optional)
  _openWeatherSheet() {
    this._openSheet({ name: this._t("wx_title"), icon: this._wxIcon(this._wxResolve(this._hass.states[this._config.weather]).state), status: "", rows: [] });
    this._wxOpen = true;
    this._wxSheetHTML = this._wxSheetIcon = "";
    this._renderWeatherSheet();
  }

  // icon for a weather state; "partly cloudy" has a day and a night version
  _wxIcon(state) {
    var sun = this._hass.states[this._config.sun_entity || "sun.sun"], night = !!sun && sun.state === "below_horizon";
    if (state === "partlycloudy") return night ? "i-wx-partly-night" : "i-wx-partly";
    if (state === "sunny") return night ? "i-moon" : "i-wx-sun";
    return { "clear-night": "i-moon", rainy: "i-wx-rain", pouring: "i-wx-rain", hail: "i-wx-rain", "snowy-rainy": "i-wx-rain",
      lightning: "i-wx-storm", "lightning-rainy": "i-wx-storm", fog: "i-wx-fog" }[state] || "i-wx-cloud";
  }

  _renderWeatherSheet() {
    var h = this._hass, self = this, cfg = this._config || {}, ws = cfg.weather_station || {};
    var weather = cfg.weather ? h.states[cfg.weather] : null, fa = (weather && weather.attributes) || {};
    var wx = this._wxResolve(weather);
    var cond = function (st) {
      if (!st) return "—";
      if (["clear-night", "sunny", "partlycloudy", "cloudy", "rainy"].indexOf(st) !== -1) return self._t("w_" + st);
      return weather && h.formatEntityState ? h.formatEntityState(weather, st) : st;
    };
    var val = function (v, unit) {
      if (v == null || v === "" || v === "unavailable" || v === "unknown") return "—";
      return unit ? v + (unit === "%" || unit === "°" ? "" : " ") + unit : String(v);
    };
    var sensor = function (id) {
      var st = id ? h.states[id] : null;
      return st ? val(st.state, (st.attributes || {}).unit_of_measurement) : "—";
    };
    var card = function (cls, name, rows) {
      return '<div class="wx-card ' + cls + '"><h4>' + name + '</h4>' + rows.map(function (r) {
        return '<div class="wx-row"><span>' + self._t(r[0]) + '</span><b>' + r[1] + '</b></div>';
      }).join("") + '</div>';
    };
    var forecast = card(wx.station ? "" : "active fcst", this._t("wx_forecast"), [
      ["wx_temp", val(fa.temperature, "°")], ["wx_cond", cond(weather && weather.state)], ["wx_hum", val(fa.humidity, "%")],
      ["wx_wind", val(fa.wind_speed, fa.wind_speed_unit)]].concat(wx.station ? [["wx_lux", "—"]] : [], [["wx_uv", val(fa.uv_index)]]));
    var html = wx.station
      ? '<div class="wx-grid">' + card("active", this._t("wx_station"), [
          ["wx_temp", val(wx.temp, "°")], ["wx_cond", cond(wx.state)], ["wx_hum", sensor(ws.humidity)],
          ["wx_wind", sensor(ws.wind_speed)], ["wx_lux", sensor(ws.illuminance)], ["wx_uv", sensor(ws.uv_index)]]) + forecast + '</div>'
      : '<div class="wx-card wx-off"><b>' + this._t("wx_station") + '</b><span>' + this._t("wx_offline") + '</span></div>' + forecast;
    var ic = this._icon(this._wxIcon(wx.state));
    if (ic !== this._wxSheetIcon) this._$("sheetIcon").innerHTML = this._wxSheetIcon = ic;
    // only touch the DOM when a shown value changed
    if (html !== this._wxSheetHTML) this._$("sheetBody").innerHTML = this._wxSheetHTML = html;
  }

  _openEntityListSheet(sensorId, title, icon) {
    // Grouped by area, same as the demo — not a flat entity list. Matches
    // each "on" entity id back to the area it's defined under in _AREAS;
    // anything unmatched (shouldn't normally happen, curated list) falls
    // into a catch-all "其他" section rather than being silently dropped.
    var st = this._hass.states[sensorId];
    var ids = this._floorIds(st);
    this._openSheet({ name: title, icon: icon, status: this._t("n_devices", { n: ids.length }), rows: [] });
    this._listArgs = [sensorId, title, icon];
    var body = this._$("sheetBody");
    var areas = this._AREAS;
    var matched = {};
    var html = "";
    // Collect each area's matching rows first, so an entity that lives in
    // more than one area (via `add`) can be pulled into a combined
    // "A / B" section instead of showing up twice.
    var secs = [], owners = {};
    areas.forEach(function (a) {
      var rows = [];
      a.rows.forEach(function (r) {
        if (r.entity && ids.indexOf(r.entity) !== -1) rows.push(r.fullLabel ? Object.assign({}, r, { label: r.fullLabel }) : r);
        else if (r.curtain) r.entities.forEach(function (id) {
          if (ids.indexOf(id) === -1) return;
          var es = this._hass.states[id];
          rows.push({ icon: r.icon, label: (es && es.attributes && es.attributes.friendly_name) || id, sub: r.kind, entity: id });
        }.bind(this));
      }.bind(this));
      if (!rows.length) return;
      secs.push({ name: a.name, rows: rows });
      rows.forEach(function (r) { (owners[r.entity] = owners[r.entity] || []).push(a.name); });
    }.bind(this));
    var shared = {}, sharedOrder = [];
    secs.forEach(function (sec) {
      sec.rows = sec.rows.filter(function (r) {
        var o = owners[r.entity];
        if (o.length < 2) return true;
        var key = o.join(" / ");
        if (!shared[key]) { shared[key] = { name: key, rows: [], seen: {}, after: o[0] }; sharedOrder.push(key); }
        if (!shared[key].seen[r.entity]) { shared[key].seen[r.entity] = 1; shared[key].rows.push(r); }
        return false;
      });
    });
    var groups = [];
    secs.forEach(function (sec) {
      var parts = [sec];
      sharedOrder.forEach(function (k) { if (shared[k].after === sec.name) parts.push(shared[k]); });
      parts.forEach(function (x) { if (x.rows.length) groups.push(x); });
    });
    // Two rows per line only if some area actually fills a second column;
    // otherwise every row spans the full sheet width.
    var lineCls = groups.some(function (x) { return x.rows.length > 1; }) ? "row-line" : "row-line solo";
    groups.forEach(function (x) {
      x.rows.forEach(function (r) { matched[r.entity] = true; });
      var rowsH = x.rows.map(this._rowHTML.bind(this));
      var lines = rowsH.filter(function (_, i) { return i % 2 === 0; }).map(function (r, i) { return r + (rowsH[2 * i + 1] || ""); });
      html += '<div class="row-section-label">' + x.name + '</div>' + lines.map(function (l) { return '<div class="' + lineCls + '">' + l + '</div>'; }).join("");
    }.bind(this));
    var leftover = ids.filter(function (id) { return !matched[id]; });
    if (leftover.length) {
      html += '<div class="row-section-label">' + this._t("other") + '</div>' + leftover.map(function (id) {
        var es = this._hass.states[id];
        return this._rowHTML({ icon: icon, label: (es && es.attributes && es.attributes.friendly_name) || id, sub: id, entity: id });
      }.bind(this)).join("");
    }
    body.innerHTML = (html ? '<div class="list-bar"><button class="alloff" id="allOff">' + this._icon("i-power") + '<span>' + this._t("all_off") + '</span><span class="n">' + ids.length + '</span></button></div>' : "") + html || '<div class="note">' + this._t("nothing_on") + '</div>';
    this._wireRows(body);
    var allOff = body.querySelector("#allOff");
    if (allOff) {
      var self = this, armed = null;
      allOff.addEventListener("click", function () {
        var label = allOff.querySelector("span");
        if (!armed) {
          // two taps: the first arms the button, the second turns everything off
          label.textContent = self._t("all_off_confirm");
          allOff.classList.add("armed");
          armed = setTimeout(function () { armed = null; label.textContent = self._t("all_off"); allOff.classList.remove("armed"); }, 3000);
          return;
        }
        clearTimeout(armed);
        var by = {};
        ids.forEach(function (id) { var d = id.split(".")[0]; (by[d] = by[d] || []).push(id); });
        Object.keys(by).forEach(function (d) {
          var svc = { cover: "close_cover", vacuum: "return_to_base" }[d] || "turn_off";
          self._svc(d, svc, by[d]);
        });
        self._closeSheet();
      });
    }
  }

  _rowHTML(r) {
    if (r.master) {
      // Compact chip (no switch) — all masters share one line, see _openSheet.
      var kind = { light: ["i-bulb", this._t("all_lights")], fan: ["i-fan", this._t("all_fans")], climate: ["i-ac", this._t("all_ac")] }[r.kind];
      var anyOn = r.ids.some(function (id) { return this._isOn(id); }.bind(this));
      return '<button class="master-toggle' + (anyOn ? " on" : "") + '" data-group="' + r.ids.join(",") + '" data-domain="' + r.kind + '">' + this._icon(kind[0]) + '<span>' + kind[1] + '</span><span class="n">' + r.ids.length + '</span></button>';
    }
    if (r.curtain) {
      // 窗帘 / 纱帘 tile: one tap opens or closes every cover in the group.
      var n = r.entities.length;
      var nOpen = r.entities.filter(function (id) { return this._isOn(id); }.bind(this)).length;
      return '<div class="master-toggle curtain-tile' + (nOpen ? " on" : "") + '" data-entities="' + r.entities.join(",") + '" data-kind="' + r.kind + '"' + (r.sheer ? " data-sheer" : "") + '><button class="cmain">' + this._icon(r.icon) +
        '<span>' + r.kind + '</span><span class="n ds">' + this._curtainText(nOpen, n) + '</span></button>' +
        '<button class="dev-more cmore" aria-label="' + this._t("details") + '">⋯</button></div>';
    }
    if (r.camera) {
      // Cameras are round buttons in their own bar (see _openSheet), so
      // they read differently from the switch rows (controls).
      return '<button class="cam-btn" data-camera="' + r.camera + '" data-label="' + r.label + '"><span class="circle">' + this._icon(r.icon) + '</span><span class="l">' + r.label + '</span></button>';
    }
    if (r.appliance != null) {
      // Washer / dryer: a tile like the fan / air-con ones; tap opens its sheet.
      var ap = ((this._config || {}).appliances || [])[r.appliance];
      return '<div class="dev-tile appl-tile' + (ap && this._applianceActive(ap) ? " on" : "") + '" data-appl-row="' + r.appliance + '"><button class="dev-main">' + this._icon(r.icon) +
        '<span class="dl"><b>' + r.label + '</b><span class="ds">' + r.sub + '</span></span></button></div>';
    }
    if (r.cgroup) {
      var gids = r.rows.map(function (x) { return x.entity; }), gon = gids.filter(function (id) { return this._isOn(id); }.bind(this)).length;
      return '<div class="cgroup" data-ids="' + gids.join(",") + '"><div class="row cg-head' + (gon ? " on" : "") + '"><div class="ricon">' + this._icon(r.icon) + '</div>' +
        '<div class="rlabel"><b>' + r.label + '</b><span class="cs">' + this._groupStatus(gon) + '</span></div>' +
        '<svg class="chev cg-chev" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></div>' +
        '<div class="cg-body" hidden>' + r.rows.map(this._rowHTML.bind(this)).join("") + '</div></div>';
    }
    var on = this._isOn(r.entity);
    if (r.lock) {
      // Door lock: tap only ever LOCKS (never unlocks); "⋯" opens more-info.
      var lst = this._lockState(r.entity);
      return '<div class="dev-tile lock-tile' + (lst === "locked" ? "" : " unlk") + (this._lockUnknown(r.entity) ? " unk" : "") + '" data-entity="' + r.entity + '" data-lock="1"><button class="dev-main">' + this._icon(lst === "locked" ? "i-lock" : "i-unlock") +
        '<span class="dl"><b>' + r.label + '</b><span class="ds">' + this._lockText(lst, r.entity) + '</span></span></button>' +
        '<button class="lock-btn"' + (lst === "locked" || lst === "locking" || lst === "unavailable" ? " hidden" : "") + '>' + this._t("lock_btn") + '</button>' +
        '<button class="dev-more" aria-label="' + this._t("details") + '">⋯</button></div>';
    }
    if (r.dev) {
      // Fan / air-con pulled out of the list: tap toggles, "⋯" opens more-info.
      return '<div class="dev-tile' + (on ? " on" : "") + '" data-entity="' + r.entity + '"><button class="dev-main">' + this._icon(r.icon) +
        '<span class="dl"><b>' + r.devLabel + '</b><span class="ds">' + this._devStatus(r.entity) + '</span></span></button>' +
        '<button class="dev-more" aria-label="' + this._t("details") + '">⋯</button></div>';
    }
    if (r.gate && r.card) {
      // Area sheet: the gate gets a card of its own on top, with a drawing of it.
      // Same wiring as the gate row below; `doorbell` puts that camera beside the
      // open button, and the confirm step swaps both buttons in place.
      return '<div class="gate-wrap"><div class="row gate gate-card" data-entity="' + r.entity + '" data-trigger="' + (r.trigger || r.entity) + '" data-gatecam="' + (r.cam || "") + '"' + (r.keepOpen ? ' data-keepopen="' + r.keepOpen + '"' : "") + '>' +
        '<div class="gc-scene"><i class="gc-house"></i><i class="gc-ground"></i><i class="gc-leaf l"><u></u><u></u></i><i class="gc-leaf r"><u></u><u></u></i><i class="gc-post l"></i><i class="gc-post r"></i></div>' +
        '<div class="gc-info"><div class="rlabel"><b>' + r.label + '</b><span class="gs"></span></div><div class="gc-acts">' +
        (r.doorbell ? '<button class="gate-bell" data-cam="' + r.doorbell + '" data-label="' + r.bellLabel + '">' + this._icon("i-cctv") + '<span>' + this._t("gate_bell") + '</span></button>' : "") +
        (r.keepOpen ? '<button class="gate-keep"><span class="gl">' + this._t("gate_keep") + '</span></button>' : "") +
        '<button class="gate-btn"><span class="gl"></span></button></div></div></div></div>';
    }
    if (r.gate) {
      // Gate control: the row shows the entity's state (icon highlight +
      // status text); the button toggles `trigger` (defaults to `entity`,
      // e.g. a template switch that pulses the relay). Only the button
      // toggles; tapping the name opens the gate camera.
      return '<div class="row gate' + (on ? " on" : "") + '" data-entity="' + r.entity + '" data-trigger="' + (r.trigger || r.entity) + '" data-gatecam="' + (r.cam || "") + '"' + (r.nonav ? ' data-nonav="1"' : "") + (r.keepOpen ? ' data-keepopen="' + r.keepOpen + '"' : "") + '><div class="ricon">' + this._icon(r.icon) + '</div>' +
        '<div class="rlabel"><b>' + r.label + '</b><span class="gs">' + this._t(on ? "gate_on" : "gate_off") + '</span></div>' +
        (r.keepOpen ? '<button class="gate-keep"><span class="gl">' + this._t("gate_keep") + '</span></button>' : "") +
        '<button class="gate-btn"><span class="gl">' + this._t(on ? "gate_btn_on" : "gate_btn_off") + '</span></button></div>';
    }
    return '<div class="row' + (on ? " on" : "") + '" data-entity="' + r.entity + '"><div class="ricon' + (r.exhaust ? " exh" : "") + '">' + this._icon(r.icon) + '</div>' +
      '<div class="rlabel"><b>' + r.label + '</b><span>' + r.sub + '</span></div>' +
      '<ha-switch></ha-switch></div>';
  }

  _curtainText(nOpen, n) {
    return nOpen === 0 ? this._t("c_closed") : (nOpen === n ? this._t("c_open") : this._t("c_part", { a: nOpen, b: n }));
  }

  // Device sheets (air-con, fan, light, speaker, TV): the few controls used every day, drawn large; everything else
  // stays in HA's dialog behind the header's "⋯". A device without such controls (an on / off light) opens HA's dialog.
  _devKind(id) {
    var st = this._hass.states[id], d = id.split(".")[0], a = (st && st.attributes) || {}, f = a.supported_features || 0;
    if (!st) return "";
    if (d === "climate") return "ac";
    if (d === "fan") return f & 1 ? "fan" : "";
    if (d === "light") return (a.supported_color_modes || []).some(function (m) { return m !== "onoff" && m !== "unknown"; }) ? "light" : "";
    if (d !== "media_player") return "";
    var e = (this._hass.entities || {})[id];
    if (e && e.platform === "webostv") return "tv";
    return f & (1 | 4 | 1024 | 16384) ? "media" : "";
  }
  _details(id) {
    if (id.indexOf("vacuum.") === 0 && this._currentArea) this._openVacuumSheet(id);
    else if (this._devKind(id)) this._openDevSheet(id);
    else this._moreInfo(id);
  }
  _openDevSheet(id) {
    var o = (((this._config || {}).entities || {})[id]) || {}, st = this._hass.states[id], self = this;
    var area = this._currentArea, list = this._listArgs, d = id.split(".")[0];
    var back = area ? function () { self._openAreaSheet(area); } : list ? function () { self._openEntityListSheet(list[0], list[1], list[2]); } : false;
    this._openSheet({ name: o.name || this._cleanName(st.attributes.friendly_name) || id, icon: o.icon || this._iconFor(id, d, this._config || {}), status: "", rows: [], back: back });
    var el = document.createElement("div");
    el.className = "dv";
    el.innerHTML = '<div></div><div></div>';
    this._$("sheetBody").innerHTML = "";
    this._$("sheetBody").appendChild(el);
    this._dev = { id: id, kind: this._devKind(id), el: el, want: {}, html: [] };
    this._$("sheetMore").hidden = false;
    this._wireDev(this._dev);
    this._fillDevSheet();
  }
  // what to show for one value: the finger while dragging, then what was asked for until the device reports it (8 s at most)
  _dv(key, actual) {
    var w = this._dev.want[key];
    if (!w) return actual;
    if (!w.hold && (typeof w.v === "number" && typeof actual === "number" ? Math.abs(w.v - actual) <= (w.tol || 0) : w.v === actual)) { delete this._dev.want[key]; return actual; }
    return w.v;
  }
  _devHold(key, v) { this._dev.want[key] = { v: v, hold: true }; this._fillDevSheet(); }
  _devCall(want, domain, service, data, tol) {
    var self = this, dev = this._dev, mine = {}, keys = Object.keys(want || {}), r;
    keys.forEach(function (k) { dev.want[k] = mine[k] = { v: want[k], tol: tol }; });
    var drop = function (fail) {
      keys.forEach(function (k) { if (dev.want[k] === mine[k]) delete dev.want[k]; });
      if (fail) { dev.fail = true; clearTimeout(dev.failT); dev.failT = setTimeout(function () { dev.fail = false; if (self._dev === dev) self._fillDevSheet(); }, 4000); }
      if (self._dev === dev) self._fillDevSheet();
    };
    r = this._hass.callService(domain, service, Object.assign({ entity_id: dev.id }, data || {}));
    if (r && r.catch) r.catch(function () { drop(true); });
    if (keys.length) setTimeout(function () { drop(false); }, 8000);
    this._fillDevSheet();
  }
  _devInfo() {
    var dev = this._dev, id = dev.id, st = this._hass.states[id] || { state: "unavailable", attributes: {} }, a = st.attributes, f = a.supported_features || 0, self = this;
    var gone = st.state === "unavailable" || st.state === "unknown", v = { a: a, f: f, gone: gone }, dv = this._dv.bind(this);
    if (dev.kind === "ac") {
      v.mode = dv("mode", st.state);
      v.on = !gone && dv("on", v.mode !== "off");
      v.temp = dv("temp", a.temperature);
      v.fan = dv("fan", a.fan_mode);
      v.levels = (a.fan_modes || []).filter(function (m) { return m !== "auto"; });
      v.modes = ["cool", "dry", "fan_only", "heat", "heat_cool", "auto"].filter(function (m) { return (a.hvac_modes || []).indexOf(m) !== -1; }).slice(0, 3);
    } else if (dev.kind === "fan") {
      v.step = a.percentage_step || 100;
      v.n = Math.max(1, Math.round(100 / v.step));
      v.on = !gone && dv("on", st.state === "on");
      v.speed = dv("speed", Math.round((a.percentage || 0) / v.step));
      v.preset = dv("preset", a.preset_mode || "");
      v.rev = dv("rev", a.direction === "reverse");
      v.presets = [["nature", /^natur/i], ["sleep", /^sleep/i]].map(function (p) { return [p[0], (a.preset_modes || []).filter(function (m) { return p[1].test(m); })[0]]; }).filter(function (p) { return p[1]; });
    } else if (dev.kind === "light") {
      v.on = !gone && dv("on", st.state === "on");
      v.bright = dv("bright", st.state === "on" ? a.brightness == null ? 100 : Math.max(1, Math.round(a.brightness / 2.55)) : 0);
      v.ct = (a.supported_color_modes || []).indexOf("color_temp") !== -1;
      v.min = a.min_color_temp_kelvin || 2700;
      v.max = a.max_color_temp_kelvin || 6500;
      v.kelvin = dv("kelvin", st.state === "on" && a.color_mode === "color_temp" && a.color_temp_kelvin ? a.color_temp_kelvin : null);
    } else {
      v.playing = dv("playing", dev.kind === "tv" ? st.state === "playing" : st.state === "playing" && !this._tvIdle(id));
      v.on = dv("on", !gone && st.state !== "off" && st.state !== "standby");
      v.vol = dv("vol", a.volume_level == null ? null : Math.round(a.volume_level * 100));
      v.mute = dv("mute", !!a.is_volume_muted);
      if (dev.kind === "tv") {
        var ents = this._hass.entities || {}, me = ents[id] || {};
        v.scr = me.device_id && Object.keys(ents).filter(function (x) { return ents[x].device_id === me.device_id && /^switch\..*_screen$/.test(x); })[0];
        var ss = v.scr && self._hass.states[v.scr];
        if (!ss || ss.state === "unavailable") v.scr = null;
        v.dark = !!v.scr && dv("dark", ss.state === "off");
      }
    }
    return v;
  }
  _kelvinColor(k) {
    var t = Math.max(0, Math.min(1, (k - 2700) / 3800)), a = [255, 179, 92], m = [255, 238, 214], b = [214, 228, 255];
    var mix = function (p, q, u) { return p.map(function (x, i) { return Math.round(x + (q[i] - x) * u); }); };
    return "rgb(" + (t < 0.5 ? mix(a, m, t * 2) : mix(m, b, t * 2 - 1)).join(",") + ")";
  }
  _fillDevSheet() {
    var dev = this._dev, self = this, t = this._t.bind(this), esc = function (x) { return String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
    if (!dev) return;
    var v = this._devInfo(), a = v.a, top = "", h = "", sub;
    var svg = function (d, fill) { return '<svg viewBox="0 0 24 24" ' + (fill ? 'class="fl"' : 'fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"') + '>' + d + '</svg>'; };
    var tile = function (act, val, label, on, ic) { return '<button class="vm' + (on ? " on" : "") + '" data-act="' + act + '" data-val="' + esc(val) + '" aria-pressed="' + !!on + '">' + svg(FCC_DEV_ICON[ic || val] || "") + '<b>' + esc(label) + '</b></button>'; };
    var row = function (tiles) { return tiles.length ? '<div class="vm-row dv-row" style="grid-template-columns:repeat(' + tiles.length + ',1fr)">' + tiles.join("") + '</div>' : ""; };
    var head = function (l, x) { return '<div class="dv-h"><b>' + l + '</b><span>' + esc(x) + '</span></div>'; };
    var steps = function (n, k) { var o = ""; for (var i = 1; i <= n; i++) o += '<i class="' + (i <= k ? "on" : "") + '" style="height:' + (26 + 74 * i / n) + '%"></i>'; return '<div class="dv-steps" data-bar="speed">' + o + '</div>'; };
    var go = function (on, lon, loff) { return '<div class="vm-acts"><button class="vm-go' + (on ? " off" : "") + '" data-act="power">' + t(on ? loff : lon) + '</button></div>'; };
    var bar = function (key, p, color, cls) { return '<div class="dv-bar' + (cls || "") + '" data-bar="' + key + '">' + (color ? '<div class="fi" style="width:' + p + '%;background:' + color + '"></div>' : "") + (p == null ? "" : '<div class="kn" style="left:' + (color ? 'max(16px,' + p + '%)' : 'clamp(10px,' + p + '%,calc(100% - 10px))') + '"></div>') + '</div>'; };
    var volume = function () {
      if (v.f & 4 && dev.kind === "media") return head(t("mp_volume"), v.mute ? t("mp_mute") : (v.vol || 0) + "%") + bar("vol", v.vol || 0, "var(--accent)", " s");
      if (!(v.f & (4 | 1024))) return "";
      return '<div class="dv-vol"><button data-act="vol" data-val="down" aria-label="' + t("mp_softer") + '">−</button><span>' + t("mp_volume") + ' <b>' + (v.mute ? t("mp_mute") : v.vol == null ? "" : v.vol) + '</b></span><button data-act="vol" data-val="up" aria-label="' + t("mp_louder") + '">+</button></div>';
    };
    if (dev.kind === "ac") {
      var lv = v.levels.indexOf(v.fan), fl = function (m) { var k = "fm_" + m, x = t(k); return x === k ? m : x; };
      sub = v.on ? t(v.mode === "off" ? "dv_on" : "ac_" + v.mode) : t("dv_off");
      if (a.current_temperature != null) sub += " · " + t("dv_room", { n: a.current_temperature });
      if (v.temp != null) h += '<div class="dv-temp' + (v.on ? "" : " dim") + '"><button data-act="temp" data-val="-1" aria-label="-"' + (v.on ? "" : " disabled") + '>−</button><div>' + v.temp + '<sup>°</sup></div><button data-act="temp" data-val="1" aria-label="+"' + (v.on ? "" : " disabled") + '>+</button></div>';
      h += row(v.modes.map(function (m) { return tile("mode", m, t("ac_" + m), v.on && v.mode === m); }));
      if (v.levels.length) h += '<div class="' + (v.on ? "" : "dv-off") + '">' + head(t("dv_speed"), v.fan === "auto" ? t("dv_auto") : lv < 0 ? "" : fl(v.fan)) + '<div class="dv-st">' + ((a.fan_modes || []).indexOf("auto") !== -1 ? '<button class="dv-auto' + (v.fan === "auto" ? " on" : "") + '" data-act="fanauto">' + t("dv_auto") + '</button>' : "") + steps(v.levels.length, lv + 1) + '</div></div>';
      h += go(v.on, "ac_on", "ac_off");
    } else if (dev.kind === "fan") {
      var pr = v.presets.filter(function (p) { return p[1] === v.preset; })[0];
      sub = !v.on ? t("dv_off") : (pr ? t("fn_" + pr[0]) : t("dv_level", { n: v.speed })) + (v.rev ? " · " + t("fn_reverse") : "");
      top = '<div class="dv-fan"><button data-act="power" aria-label="' + t(v.on ? "fn_off" : "fn_on") + '"><svg viewBox="0 0 120 120" class="' + (v.on ? "" : "off") + '"><circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" stroke-opacity=".2"/><g class="bl">' +
        [0, 120, 240].map(function (d) { return '<path transform="rotate(' + d + ' 60 60)" d="M55 53C47 38 46 19 53 7c9-3 18 1 19 8 1 14-3 27-8 38z" fill="currentColor" fill-opacity=".75"/>'; }).join("") + '</g><circle cx="60" cy="60" r="10" fill="currentColor"/></svg></button></div>';
      h = head(t("dv_speed"), v.on ? t("dv_level", { n: v.speed }) : t("dv_off")) + steps(v.n, v.on ? v.speed : 0);
      var ft = v.presets.map(function (p) { return tile("preset", p[1], t("fn_" + p[0]), v.on && v.preset === p[1], p[0]); });
      if (v.f & 4) ft.push(tile("rev", "reverse", t("fn_reverse"), v.rev));
      h += row(ft) + go(v.on, "fn_on", "fn_off");
    } else if (dev.kind === "light") {
      var col = v.kelvin ? this._kelvinColor(v.kelvin) : Array.isArray(a.rgb_color) ? "rgb(" + a.rgb_color.join(",") + ")" : "#ffd9a0";
      sub = t(v.on ? "dv_on" : "dv_off");
      h = head(t("lt_bright"), v.on ? v.bright + "%" : t("dv_off")) + bar("bright", v.on ? v.bright : 0, col);
      if (v.ct) h += head(t("lt_temp"), !v.on || !v.kelvin ? "" : t(v.kelvin < 3300 ? "lt_warm" : v.kelvin < 4800 ? "lt_neutral" : "lt_cold")) + bar("kelvin", v.kelvin ? Math.max(0, Math.min(100, (v.kelvin - v.min) / (v.max - v.min) * 100)) : null, "", " s ct" + (v.on ? "" : " dim"));
      h += go(v.on, "lt_on", "lt_off");
    } else if (dev.kind === "tv") {
      var tk = function (val, label, d, cls) { return '<button class="' + cls + '" data-act="key" data-val="' + val + '" aria-label="' + t(label) + '">' + svg(d) + '</button>'; };
      sub = !v.on ? t("dv_off") : v.dark ? t("tv_dark") : [a.source, v.playing ? t("sp_playing") : self._hass.states[dev.id].state === "paused" ? t("sp_paused") : ""].filter(Boolean).join(" · ") || t("dv_on");
      if (!v.on) h = v.f & 128 ? go(false, "tv_on", "tv_off") : '<p class="vm-note dv-tvoff">' + t("tv_is_off") + '</p>';
      else {
        h = '<div class="dv-rc"><div class="sd">' + tk("BACK", "tv_back", '<path d="M9 7 4 12l5 5M4 12h11a5 5 0 0 1 0 10h-2"/>', "rb") + '<span>' + t("tv_back") + '</span></div><div class="pad">' +
          tk("UP", "tv_up", '<path d="m6 15 6-6 6 6"/>', "u") + tk("LEFT", "tv_left", '<path d="m15 6-6 6 6 6"/>', "l") + '<button class="ok" data-act="key" data-val="ENTER">OK</button>' + tk("RIGHT", "tv_right", '<path d="m9 6 6 6-6 6"/>', "r") + tk("DOWN", "tv_down", '<path d="m6 9 6 6 6-6"/>', "d") +
          '</div><div class="sd">' + tk("HOME", "tv_home", '<path d="M4 11.5 12 4l8 7.5M6.5 10v9.5h11V10"/>', "rb") + '<span>' + t("tv_home") + '</span></div></div>' + volume();
        var tt = [tile("play", "play", t(v.playing ? "mp_pause" : "mp_play"), false, v.playing ? "pause" : "play"), tile("mute", "mute", t("mp_mute"), v.mute)];
        if (v.scr) tt.push(tile("screen", "screen", t("tv_screen"), v.dark));
        h += row(tt) + go(true, "tv_on", "tv_off");
      }
    } else {
      var live = v.playing || this._hass.states[dev.id].state === "paused";
      sub = !v.on ? t("dv_off") : v.playing ? t("sp_playing") : live ? t("sp_paused") : t("mp_idle");
      if (v.on) {
        h = '<div class="dv-np"><b>' + esc(live && (a.media_title || a.source) || t("mp_idle")) + '</b><span>' + esc(live ? a.media_artist : "") + '</span></div><div class="dv-tr">' +
          (v.f & 16 ? '<button data-act="prev" aria-label="' + t("mp_prev") + '">' + svg('<path d="M6 5h2.5v14H6zM20 5v14L9.5 12z"/>', 1) + '</button>' : "") +
          (v.f & (1 | 16384) ? '<button class="pl" data-act="play" aria-label="' + t(v.playing ? "mp_pause" : "mp_play") + '">' + svg(v.playing ? '<path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/>' : '<path d="M8 4.5v15L20 12z"/>', 1) + '</button>' : "") +
          (v.f & 32 ? '<button data-act="next" aria-label="' + t("mp_next") + '">' + svg('<path d="M15.5 5H18v14h-2.5zM4 5v14l10.5-7z"/>', 1) + '</button>' : "") + '</div>' + volume();
      }
      // a speaker has no real off, and a Sonos reports none
      if (v.on ? v.f & 256 : v.f & 128) h += go(v.on, "mp_on", "mp_off");
    }
    var gone = v.gone && dev.kind !== "tv";
    if (gone) sub = t("vm_offline");
    dev.el.classList.toggle("gone", gone);
    var subH = '<span' + (dev.fail ? ' class="vm-alert"' : "") + '>' + esc(dev.fail ? t("dv_failed") : sub) + '</span>';
    if (dev.sub !== subH || !this._$("sheetSub").firstChild) { dev.sub = subH; this._$("sheetSub").innerHTML = subH; }
    [top, h].forEach(function (x, i) { if (dev.html[i] !== x) { dev.html[i] = x; dev.el.children[i].innerHTML = x; } });
    if (dev.kind === "fan") {
      var bl = dev.el.querySelector(".bl"), dur = (2.6 - 2.1 * v.speed / v.n).toFixed(2) + "s", dir = v.rev ? "normal" : "reverse";
      if (bl.style.animationDuration !== dur) bl.style.animationDuration = dur;
      if (bl.style.animationDirection !== dir) bl.style.animationDirection = dir;
    }
  }
  _wireDev(dev) {
    var self = this, el = dev.el, drag = null;
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]");
      if (!b || b.disabled || self._dev !== dev || el.classList.contains("gone")) return;
      self._devAct(b.getAttribute("data-act"), b.getAttribute("data-val"));
    });
    // bars: follow the finger, send once on release; a vertical scroll cancels
    var at = function (e) { return Math.max(0, Math.min(1, (e.clientX - drag.r.left) / (drag.r.width || 1))); };
    var move = function (e) {
      var v = self._devInfo(), x = at(e), k = drag.key;
      drag.v = k === "speed" ? Math.max(1, Math.ceil(x * drag.n)) : k === "kelvin" ? Math.round((v.min + x * (v.max - v.min)) / 50) * 50 : k === "bright" ? Math.max(1, Math.round(x * 100)) : Math.round(x * 100);
      if (k === "speed" && dev.kind === "ac") { self._devHold("fan", v.levels[drag.v - 1]); return; }
      if (k !== "vol") dev.want.on = { v: true, hold: true };
      if (k === "speed") dev.want.preset = { v: "", hold: true };
      self._devHold(k, drag.v);
    };
    var clear = function () { ["speed", "fan", "bright", "kelvin", "vol", "on", "preset"].forEach(function (k) { if (dev.want[k] && dev.want[k].hold) delete dev.want[k]; }); };
    el.addEventListener("pointerdown", function (e) {
      var b = e.target.closest("[data-bar]");
      if (!b || drag || e.button > 0 || self._dev !== dev || el.classList.contains("gone") || b.closest(".dv-off")) return;
      drag = { id: e.pointerId, r: b.getBoundingClientRect(), key: b.getAttribute("data-bar"), n: b.children.length };
      try { el.setPointerCapture(e.pointerId); } catch (x) { /* synthetic event */ }
      move(e);
    });
    el.addEventListener("pointermove", function (e) { if (drag && e.pointerId === drag.id && self._dev === dev) move(e); });
    var end = function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var q = drag;
      drag = null;
      clear();
      if (self._dev !== dev) return;
      if (e.type === "pointercancel") self._fillDevSheet(); else self._devAct(q.key, q.v);
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }
  _devAct(act, val) {
    var dev = this._dev, v = this._devInfo(), a = v.a, k = dev.kind, self = this, call = this._devCall.bind(this);
    if (act === "power") {
      if (k === "ac") call(v.on ? { mode: "off", on: false } : { on: true }, "climate", v.on ? "turn_off" : "turn_on");
      else call({ on: !v.on }, dev.id.split(".")[0], v.on ? "turn_off" : "turn_on");
    } else if (act === "mode") { if (v.mode !== val) call({ mode: val, on: true }, "climate", "set_hvac_mode", { hvac_mode: val }); }
    else if (act === "temp") {
      // several quick taps become one command
      var st = a.target_temp_step || 1, n = Math.round((v.temp + val * st) / st) * st;
      n = Math.max(a.min_temp == null ? 16 : a.min_temp, Math.min(a.max_temp == null ? 30 : a.max_temp, +n.toFixed(1)));
      clearTimeout(dev.tempT);
      this._devHold("temp", n);
      dev.tempT = setTimeout(function () {
        if (self._dev === dev) call({ temp: n }, "climate", "set_temperature", { temperature: n });
        else self._svc("climate", "set_temperature", dev.id, { temperature: n });
      }, 600);
    } else if (act === "fanauto") { if (v.on) call({ fan: "auto" }, "climate", "set_fan_mode", { fan_mode: "auto" }); }
    else if (act === "speed" && k === "ac") call({ fan: v.levels[val - 1] }, "climate", "set_fan_mode", { fan_mode: v.levels[val - 1] });
    else if (act === "speed") {
      // rounded down: HA rounds a percentage up to the next speed, so 17 % would already be speed 2 of 6
      var pct = Math.min(100, Math.floor(val * v.step + 1e-6));
      call({ speed: val, on: true, preset: a.preset_mode && v.presets.some(function (p) { return p[1] === a.preset_mode; }) ? "" : a.preset_mode || "" }, "fan", v.on ? "set_percentage" : "turn_on", { percentage: pct });
    } else if (act === "preset") {
      if (v.on && v.preset === val) this._devAct("speed", Math.max(1, v.speed));
      else call({ preset: val, on: true }, "fan", v.on ? "set_preset_mode" : "turn_on", { preset_mode: val });
    } else if (act === "rev") call({ rev: !v.rev }, "fan", "set_direction", { direction: v.rev ? "forward" : "reverse" });
    else if (act === "bright") call({ bright: val, on: true }, "light", "turn_on", { brightness_pct: val }, 2);
    else if (act === "kelvin") call({ kelvin: val, on: true }, "light", "turn_on", { color_temp_kelvin: val }, 60);
    else if (act === "vol" && typeof val === "string") call({}, "media_player", "volume_" + val);
    else if (act === "vol") call({ vol: val }, "media_player", "volume_set", { volume_level: val / 100 }, 1);
    else if (act === "mute") call({ mute: !v.mute }, "media_player", "volume_mute", { is_volume_muted: !v.mute });
    else if (act === "play") call({ playing: !v.playing }, "media_player", v.playing ? "media_pause" : "media_play");
    else if (act === "prev" || act === "next") call({}, "media_player", act === "prev" ? "media_previous_track" : "media_next_track");
    else if (act === "key") call({}, "webostv", "button", { button: val });
    else if (act === "screen" && v.scr) call({ dark: !v.dark }, "switch", v.dark ? "turn_on" : "turn_off", { entity_id: v.scr });
  }

  // Curtain sheet ("⋯" on a curtain tile): every curtain of the area drawn as a window. Drag the fabric to set the
  // position, tap a window to open / close it. groups: [{ label, sheer, covers: [{ id, side }] }], side = where the
  // fabric gathers when open: entities.<cover>.side, else a left / right in the name, else left.
  _curtainSide(id) {
    var o = (((this._config || {}).entities || {})[id]) || {}, st = this._hass.states[id];
    if (o.side === "left" || o.side === "right") return o.side;
    var m = /(左|右|left|right|zuo|you)$/i.exec(((st && st.attributes.friendly_name) || "").trim()) || /_(zuo|you|left|right)$/.exec(id);
    return m && /右|right|you/i.test(m[1]) ? "right" : "left";
  }
  _openCurtainSheet(groups) {
    var area = this._lastArea, self = this, t = this._t.bind(this);
    groups = groups.map(function (g) {
      var cs = g.ids.map(function (id) { return { id: id, side: self._curtainSide(id) }; });
      cs.sort(function (a, b) { return (a.side === "right") - (b.side === "right"); });
      return { label: g.label, sheer: g.sheer, covers: cs };
    });
    this._openSheet({ name: area ? t("cw_title", { a: area.name }) : t("curtain"), icon: "i-curtain", status: "", rows: [], back: area ? function () { this._openAreaSheet(area); }.bind(this) : false });
    var body = this._$("sheetBody"), sun = this._hass.states[this._config.sun_entity || "sun.sun"], night = !!sun && sun.state === "below_horizon";
    body.innerHTML = groups.map(function (g) {
      return '<div class="cw"><div class="cw-top"><b>' + g.label + '</b><span></span></div><div class="cw-wins' + (g.covers.length > 1 ? " two" : "") + '">' + g.covers.map(function (c) {
        return '<div class="cw-win' + (night ? " night" : "") + '" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"><div class="cf ' + (c.side === "left" ? "l" : "r") + (g.sheer ? " sheer" : "") + '"><i></i></div></div>';
      }).join("") + '</div></div>';
    }).join("") + '<p class="cw-hint"></p><div class="cw-acts"><button data-all="100">' + t("cw_open_all") + '</button><button data-all="0">' + t("cw_close_all") + '</button></div>';
    this._cwSheet = groups;
    var els = body.querySelectorAll(".cw");
    groups.forEach(function (g, i) {
      g.el = els[i];
      var wins = g.el.querySelectorAll(".cw-win");
      g.covers.forEach(function (c, k) { c.win = wins[k]; c.win.setAttribute("aria-label", self._cwName(c.id, g.label)); self._wireCurtain(c); });
    });
    body.querySelectorAll("[data-all]").forEach(function (b) {
      b.addEventListener("click", function () {
        var ids = [];
        groups.forEach(function (g) { g.covers.forEach(function (c) { if (!self._cwInfo(c.id).off) ids.push(c.id); }); });
        if (ids.length) self._cwMove(ids, +b.getAttribute("data-all"));
      });
    });
    this._fillCurtainSheet();
  }
  _cwName(id, fallback) { var st = this._hass.states[id]; return (st && st.attributes.friendly_name) || fallback; }
  // pos = what to draw: where it is heading while it moves, otherwise where it is
  _cwInfo(id) {
    var st = this._hass.states[id], s = st ? st.state : "unavailable", a = (st && st.attributes) || {}, p = (this._cwPend || {})[id];
    var at = a.current_position != null ? +a.current_position : s === "open" || s === "opening" ? 100 : 0;
    var to = p ? p.to : s === "opening" ? 100 : s === "closing" ? 0 : at;
    return { off: s === "unavailable" || s === "unknown", moving: s === "opening" || s === "closing", at: at, pos: to, dir: p ? (p.to >= p.from ? 1 : -1) : s === "opening" ? 1 : s === "closing" ? -1 : 0, setPos: !!((a.supported_features || 0) & 4) };
  }
  // Curtain motors report their position only when they stop (and the old one again just before that), so the
  // target is kept until the cover is there, or for 45 s.
  _cwMove(ids, to) {
    var self = this, all = this._cwPend = this._cwPend || {}, p = {}, r;
    this._cwFail = false;
    ids.forEach(function (id) {
      var v = self._cwInfo(id);
      if (Math.abs(v.at - to) <= 1 && !v.moving && !all[id]) return;
      all[id] = p[id] = { to: to, from: v.pos };
    });
    var drop = function (fail) {
      var hit = false;
      Object.keys(p).forEach(function (id) { if (all[id] === p[id]) { delete all[id]; hit = true; } });
      if (!hit) return;
      if (fail) { self._cwFail = true; setTimeout(function () { self._cwFail = false; if (self._cwSheet) self._fillCurtainSheet(); }, 4000); }
      if (self._cwSheet) self._fillCurtainSheet();
    };
    r = to === 100 || to === 0 ? this._hass.callService("cover", to ? "open_cover" : "close_cover", { entity_id: ids }) : this._hass.callService("cover", "set_cover_position", { entity_id: ids, position: to });
    if (r && r.catch) r.catch(function () { drop(true); });
    setTimeout(function () { drop(false); }, 45000);
    this._fillCurtainSheet();
  }
  _wireCurtain(c) {
    var self = this, win = c.win, d = null;
    win.addEventListener("pointerdown", function (e) {
      var v = self._cwInfo(c.id);
      if (v.off || d || e.button > 0) return;
      d = { id: e.pointerId, x: e.clientX, w: win.getBoundingClientRect().width || 1, p0: v.pos, moved: false };
      try { win.setPointerCapture(e.pointerId); } catch (x) { /* synthetic event */ }
    });
    win.addEventListener("pointermove", function (e) {
      if (!d || e.pointerId !== d.id) return;
      var dx = e.clientX - d.x;
      if (!d.moved && Math.abs(dx) < 6) return;
      d.moved = true;
      win.classList.add("drag");
      var p = Math.round(d.p0 + (c.side === "left" ? -1 : 1) * dx / d.w * 100);
      c.drag = p < 4 ? 0 : p > 96 ? 100 : p;
      self._fillCurtainSheet();
    });
    var end = function (e) {
      if (!d || e.pointerId !== d.id) return;
      var q = d, p = c.drag, v = self._cwInfo(c.id);
      d = null; c.drag = null;
      win.classList.remove("drag");
      if (e.type === "pointercancel" || v.off) { self._fillCurtainSheet(); return; }
      if (!q.moved) p = v.pos > 0 ? 0 : 100;
      else if (!v.setPos) p = p >= 50 ? 100 : 0;
      if (q.moved && p === v.pos) { self._fillCurtainSheet(); return; }
      self._cwMove([c.id], p);
    };
    win.addEventListener("pointerup", end);
    win.addEventListener("pointercancel", end);
    win.addEventListener("keydown", function (e) {
      var v = self._cwInfo(c.id), step = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10 }[e.key];
      if (v.off || (!step && e.key !== "Enter" && e.key !== " ")) return;
      e.preventDefault();
      var p = !step ? (v.pos > 0 ? 0 : 100) : v.setPos ? Math.max(0, Math.min(100, v.pos + step)) : step > 0 ? 100 : 0;
      if (p !== v.pos) self._cwMove([c.id], p);
    });
  }
  _fillCurtainSheet() {
    var self = this, t = this._t.bind(this), all = this._cwPend || {}, set = function (el, k, v) { if (el[k] !== v) el[k] = v; };
    if (!this._cwSheet) return;
    this._cwSheet.forEach(function (g) {
      var n = g.covers.length, txt = g.covers.map(function (c) {
        var p = all[c.id], v = self._cwInfo(c.id);
        if (p && !v.moving && Math.abs(v.at - p.to) <= 6) { delete all[c.id]; v = self._cwInfo(c.id); }
        var drag = c.drag != null, pos = drag ? c.drag : v.pos, min = n > 1 ? 14 : 10, f = c.win.firstChild;
        var s = v.off ? t("vm_offline") : !drag && v.dir ? t(v.dir > 0 ? "cw_opening" : "cw_closing") : pos === 0 ? t("c_closed") : pos === 100 ? t("c_open") : t("cw_pct", { n: pos });
        f.style.width = (min + (100 - min) * (100 - pos) / 100) + "%";
        f.style.setProperty("--n", n > 1 ? 6 : 11);
        c.win.classList.toggle("off", v.off);
        c.win.setAttribute("aria-valuenow", pos);
        c.win.setAttribute("aria-valuetext", s);
        c.win.setAttribute("aria-disabled", v.off);
        return s;
      });
      var same = txt.every(function (x) { return x === txt[0]; });
      set(g.el.querySelector(".cw-top span"), "textContent", same ? txt[0] : n === 2 ? t("cw_sides", { a: txt[0], b: txt[1] }) : txt.join(" · "));
    });
    set(this._root.querySelector(".cw-hint"), "textContent", t(this._cwFail ? "cw_failed" : "cw_hint"));
  }

  _moreInfo(entity_id) {
    // Standard HA convention: dispatch a composed hass-more-info event from
    // a light-DOM node (the card element itself) so it bubbles straight up
    // to the dashboard's dialog manager without needing to cross our own
    // shadow boundary a second time.
    var event = new Event("hass-more-info", { bubbles: true, cancelable: false, composed: true });
    event.detail = { entityId: entity_id };
    this.dispatchEvent(event);
  }

  _groupStatus(n) { return n ? this._t("group_n_on", { n: n }) : this._t("group_none_on"); }

  // THE gate button logic, shared by every place that has one (area list, camera
  // pop-ups, whatever comes next): opening takes a second tap (the button turns
  // red and reads "tap again" for 4 s), closing is one tap. With
  // entities.<gate>.keep_open = an input_boolean, the armed state also shows a
  // "keep open" button next to the red one: it turns that boolean on before
  // opening (an automation skips its auto-close while it is on), the red one
  // turns it off, so a normal open always auto-closes.
  _gateBtnText(row, on) {
    var card = row.classList.contains("gate-card");
    return this._t(on ? (card ? "gate_close_btn" : "gate_btn_on") : (card ? "gate_open_btn" : "gate_btn_off"));
  }
  // Gate card: status line, drawing and button. The gate only reports open or
  // closed (a closing gate reads open until it is shut), so no "moving" state.
  _paintGateCard(row, entity) {
    var st = (this._hass.states[entity] || {}).state, gone = !st || st === "unavailable" || st === "unknown", on = this._isOn(entity);
    var keepId = row.getAttribute("data-keepopen"), s = this._gateSince, txt = this._t(gone ? "lock_unavailable" : on ? "gate_on" : "gate_off");
    // changed while on screen: the new state starts now
    if (s && s.entity === entity && !gone && s.state !== st) { s.state = st; s.t = Date.now(); }
    if (on && keepId && this._isOn(keepId)) txt += " · " + this._t("gate_paused");
    else if (!gone && s && s.entity === entity && s.t !== undefined) {
      var ms = Date.now() - s.t;
      txt += " · " + (s.t === null ? this._t("dur_over", { d: 7 }) : ms < 60000 ? this._t("just_now") : this._fmtAgo(ms));
    }
    row.classList.toggle("on", on);
    row.classList.toggle("gone", gone);
    row.classList.toggle("night", ((FCC_THEMES[this._themeName()] || {}).vars || {})["color-scheme"] === "dark");
    var gs = row.querySelector(".gs"), btn = row.querySelector(".gate-btn"), gl = btn.querySelector(".gl"), want = this._gateHoldT ? this._t("gate_sent") : this._gateBtnText(row, on);
    if (gs.textContent !== txt) gs.textContent = txt;
    btn.disabled = gone || !!this._gateHoldT;
    if (!row._armed && gl.textContent !== want) gl.textContent = want;
  }
  // After a close command: 3 s in which neither the gate card nor the home alert sends another
  _holdGate() {
    var self = this, paint = function () {
      var card = self._root.querySelector(".gate-card"), al = self._root.querySelector(".gatebtn .gclose");
      if (card) self._paintGateCard(card, card.getAttribute("data-entity"));
      if (al) al.textContent = self._t(self._gateHoldT ? "gate_sent" : "gate_btn_on");
    };
    clearTimeout(this._gateHoldT);
    this._gateHoldT = setTimeout(function () { self._gateHoldT = null; paint(); }, 3000);
    paint();
  }
  _initGateCard(container) {
    var row = container.querySelector(".gate-card"), self = this;
    if (!row) return;
    var entity = row.getAttribute("data-entity"), rec = this._gateSince = { entity: entity, state: (this._hass.states[entity] || {}).state, t: undefined };
    this._paintGateCard(row, entity);
    if (!this._hass.states[entity]) return;
    var asked = rec.state;
    this._statesSince([entity], 7).then(function (since) {
      if (self._gateSince !== rec || rec.state !== asked || !(entity in since)) return;
      rec.t = since[entity];
      self._paintGateCard(row, entity);
    });
  }
  _gateToggle(row, entity, trigger, keep) {
    var self = this, gl = row.querySelector(".gate-btn .gl"), keepId = row.getAttribute("data-keepopen");
    if (!this._isOn(entity)) {
      if (!row._armed) {
        row._armed = true;
        gl.textContent = this._t(keepId ? "gate_confirm_short" : "gate_confirm");
        row.classList.add("armed");
        clearTimeout(row._armT);
        row._armT = setTimeout(function () { row._armed = false; row.classList.remove("armed"); gl.textContent = self._gateBtnText(row, self._isOn(entity)); }, 4000);
        return;
      }
      row._armed = false;
      row.classList.remove("armed");
      clearTimeout(row._armT);
      gl.textContent = this._gateBtnText(row, false);
      if (keepId) this._svc("input_boolean", keep ? "turn_on" : "turn_off", keepId);
    }
    var opening = !this._isOn(entity);
    // a second pulse stops a closing gate, so a double tap must not send one
    if (!opening && row.classList.contains("gate-card")) {
      if (this._gateHoldT) return;
      this._holdGate();
    }
    this._toggle(trigger);
    // opened from a list (no video of its own): the home screen's alert card
    // shows the gate camera now, so just get out of the way. The gate card does
    // the same on close: the alert stays, with its video, until the gate is shut
    if ((opening || row.classList.contains("gate-card")) && !row.hasAttribute("data-nonav")) this._closeSheet();
  }

  // expandable control: tap the header to open / close
  _wireGroups(container) {
    var self = this;
    container.querySelectorAll(".cgroup").forEach(function (g) {
      g.querySelector(".cg-head").addEventListener("click", function () {
        var body = g.querySelector(".cg-body"), open = body.hidden;
        body.hidden = !open;
        g.classList.toggle("open", open);
        // members are wired with the sheet; just bring them into view
        if (open && body.lastElementChild) body.lastElementChild.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    });
  }

  _wireRows(container) {
    var self = this;
    container.querySelectorAll(".row, .master-toggle, .cam-btn, .dev-tile, .curtain-tile").forEach(function (row) {
      if (row.classList.contains("curtain-tile")) {
        var cids = row.getAttribute("data-entities").split(",");
        row.querySelector(".cmain").addEventListener("click", function () {
          var anyOpen = cids.some(function (id) { return self._isOn(id); });
          self._svc("cover", anyOpen ? "close_cover" : "open_cover", cids);
        });
        row.querySelector(".cmore").addEventListener("click", function (ev) {
          ev.stopPropagation();
          self._openCurtainSheet(Array.prototype.map.call(container.querySelectorAll(".curtain-tile"), function (x) {
            return { label: x.getAttribute("data-kind"), sheer: x.hasAttribute("data-sheer"), ids: x.getAttribute("data-entities").split(",") };
          }));
        });
        return;
      }
      if (row.hasAttribute("data-appl-row")) {
        row.addEventListener("click", function () { self._openApplianceSheet(parseInt(row.getAttribute("data-appl-row"), 10), true); });
        return;
      }
      if (row.classList.contains("dev-tile")) {
        var devEntity = row.getAttribute("data-entity");
        if (row.hasAttribute("data-lock")) {
          // lock only: never call unlock / open from here
          var doLock = function () {
            var ls = self._lockState(devEntity);
            if (ls === "unlocked" || ls === "open" || ls === "jammed") self._svc("lock", "lock", devEntity);
          };
          row.querySelector(".dev-main").addEventListener("click", doLock);
          row.querySelector(".lock-btn").addEventListener("click", doLock);
        } else row.querySelector(".dev-main").addEventListener("click", function () { self._toggle(devEntity); });
        // a lock never opens HA's more-info (its dialog carries an unlock control): own lock-only sheet instead
        row.querySelector(".dev-more").addEventListener("click", function () { if (row.hasAttribute("data-lock")) self._openLockSheet(devEntity); else self._details(devEntity); });
        return;
      }
      var lightsAttr = row.getAttribute("data-group");
      if (lightsAttr) {
        var ids = lightsAttr.split(",");
        var domain = row.getAttribute("data-domain");
        row.addEventListener("click", function () {
          var anyOn = ids.some(function (id) { return self._isOn(id); });
          self._svc(domain, anyOn ? "turn_off" : "turn_on", ids);
        });
        return;
      }
      var cam = row.getAttribute("data-camera");
      if (cam) {
        row.addEventListener("click", function () { self._openCameraSheet(cam, row.getAttribute("data-label")); });
        return;
      }
      var trigger = row.getAttribute("data-trigger");
      if (trigger) {
        var gateEntity = row.getAttribute("data-entity");
        row.querySelector(".gate-btn").addEventListener("click", function (e) {
          e.stopPropagation();
          self._gateToggle(row, gateEntity, trigger);
        });
        var keepBtn = row.querySelector(".gate-keep");
        if (keepBtn) keepBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          if (row._armed) self._gateToggle(row, gateEntity, trigger, true);
        });
        var bell = row.querySelector(".gate-bell");
        if (bell) bell.addEventListener("click", function (e) {
          e.stopPropagation();
          self._openCameraSheet(bell.getAttribute("data-cam"), bell.getAttribute("data-label"));
        });
        row.addEventListener("click", function () {
          if (row.hasAttribute("data-nonav")) return;
          // name area: live camera view (the visitor sheet already embeds it)
          var gc = row.getAttribute("data-gatecam");
          if (!gc) self._moreInfo(gateEntity);
          else if (!self._visitorSheetOpen) self._openCameraSheet(gc, row.querySelector(".rlabel b").textContent);
        });
        return;
      }
      var entity = row.getAttribute("data-entity");
      if (!entity) return;
      var sw = row.querySelector("ha-switch");
      if (!sw) return;
      sw.checked = self._isOn(entity);
      sw.addEventListener("change", function () {
        self._toggle(entity);
      });
      row.addEventListener("click", function (e) {
        if (e.target === sw || sw.contains(e.target)) return;
        self._details(entity);
      });
    });
  }

  _openSheet(a) {
    this._idleReset();
    var wasOpen = this._$("scrim").classList.contains("open");
    var sheetEl = this._$("sheet");
    if (this._hAnim) { this._hAnim.cancel(); this._hAnim = null; sheetEl.classList.remove("morphing"); }
    var h0 = wasOpen ? sheetEl.getBoundingClientRect().height : 0;
    this._currentArea = null;
    this._applOpen = null;
    this._lockSheet = null;
    this._vacSheet = null;
    this._cwSheet = null;
    this._dev = null;
    this._listArgs = null;
    this._$("sheetMore").hidden = true;
    this._wxOpen = false;
    var $ = this._$;
    $("sheetBack").hidden = !a.back;
    this._backFn = a.back ? (typeof a.back === "function" ? a.back : this._openAreaList.bind(this)) : null;
    $("sheetIcon").innerHTML = this._icon(a.icon);
    $("sheetTitle").textContent = a.name;
    $("sheetSub").textContent = a.roman ? (a.roman + " · " + a.status) : a.status;
    var html = "";
    // a gate row next to a video doesn't need a camera of its own, and its name doesn't navigate
    var withVideo = function (r) { return r.gate && a.embed ? Object.assign({}, r, { cam: "", nonav: true }) : r.cgroup ? Object.assign({}, r, { rows: r.rows.map(withVideo) }) : r; };
    var allRows = (a.rows || []).map(withVideo);
    // the watch / talk switch sits on the bottom edge of the video, so the video
    // card carries it and the rows below keep the room
    var tb = a.talk ? '<div class="talkbar"><button class="talk-opt on" data-mode="watch">' + this._t("watch") + '</button><button class="talk-opt" data-mode="talk">' + this._t("talk") + '</button></div>' : "";
    if (a.embed) html += '<div class="embedwrap"><div class="sheet-embed' + (a.embed.streams ? '' : ' themed') + '" id="sheetEmbed"' + (a.ratio ? ' style="aspect-ratio:' + a.ratio + ';background:#000"' : '') + '></div>' + tb + '</div>';
    else html += tb;
    // area sheet: the gate leaves the list for a card on top, and takes its doorbell camera along
    var gateRow = a.pullout && allRows.filter(function (r) { return r.gate; })[0];
    if (gateRow) {
      var hs = this._hass.states, bellId = hs[gateRow.doorbell] ? gateRow.doorbell : "", bellRow = allRows.filter(function (r) { return bellId && r.camera === bellId; })[0];
      allRows = allRows.filter(function (r) { return r !== gateRow && r !== bellRow; });
      html += this._rowHTML(Object.assign({}, gateRow, { card: true, doorbell: bellId, bellLabel: bellRow ? bellRow.label : (bellId && hs[bellId].attributes.friendly_name) || this._t("gate_bell") }));
    }
    var masterRows = allRows.filter(function (r) { return r.master; });
    var isDev = function (r) { return a.pullout && r.entity && (r.entity.indexOf("fan.") === 0 || r.entity.indexOf("climate.") === 0 || r.entity.indexOf("media_player.") === 0 || r.entity.indexOf("vacuum.") === 0); };
    var tt = this._t.bind(this);
    var self = this;
    var devRows = allRows.filter(isDev).map(function (r) {
      return Object.assign({}, r, { dev: true, devLabel: r.entity.indexOf("vacuum.") === 0 || allRows.filter(function (x) { return x.entity && x.entity.split(".")[0] === r.entity.split(".")[0]; }).length > 1 ? r.label : ({ fan: tt("fan"), climate: tt("dev_ac"), media_player: self._isSpeaker(r.entity) ? tt("speaker") : tt("tv") }[r.entity.split(".")[0]]) });
    });
    var applRows = allRows.filter(function (r) { return r.appliance != null; });
    var plainRows = allRows.filter(function (r) { return !r.master && !r.camera && !r.curtain && !isDev(r) && r.appliance == null; });
    var curtainRows = allRows.filter(function (r) { return r.curtain; });
    var camRows = allRows.filter(function (r) { return r.camera; });
    if (masterRows.length || curtainRows.length) html += '<div class="master-bar">' + masterRows.concat(curtainRows).map(this._rowHTML.bind(this)).join("") + '</div>';
    if (devRows.length) html += '<div class="dev-bar" style="--dev-cols:' + (a.devCols || 3) + '">' + devRows.map(this._rowHTML.bind(this)).join("") + '</div>';
    if (applRows.length) html += '<div class="dev-bar appl-bar">' + applRows.map(this._rowHTML.bind(this)).join("") + '</div>';
    if (a.pullout && plainRows.length) {
      // an area sheet lists its rows under small headings, two per line, like the
      // badge lists: the area's own name for its main rows, then one heading per
      // `section` (a toilet, a balcony). Gate and expandable rows take a line each.
      var secs = [{ name: a.name, rows: [] }], bySec = {};
      plainRows.forEach(function (r) {
        if (!r.section) { secs[0].rows.push(r); return; }
        var sec = bySec[r.section];
        if (!sec) { sec = bySec[r.section] = { name: r.section, rows: [] }; secs.push(sec); }
        sec.rows.push(r);
      });
      var wide = function (r) { return r.gate || r.cgroup || r.lock; };
      var paired = plainRows.some(function (r, i) { return !wide(r) && plainRows.some(function (q, j) { return j !== i && !wide(q) && (q.section || "") === (r.section || ""); }); });
      var self3 = this;
      // headings only tell groups apart, so an area with a single group has none
      var heads = secs.filter(function (x) { return x.rows.length; }).length > 1;
      secs.forEach(function (x) {
        if (!x.rows.length) return;
        var lines = [], pend = null;
        x.rows.forEach(function (r) {
          if (wide(r)) { if (pend) { lines.push([pend]); pend = null; } lines.push([r, true]); return; }
          if (pend) { lines.push([pend, r]); pend = null; } else pend = r;
        });
        if (pend) lines.push([pend]);
        html += (heads ? '<div class="row-section-label">' + x.name + '</div>' : "") + lines.map(function (l) {
          var solo = l[1] === true || (!paired && l.length === 1);
          return '<div class="row-line' + (solo ? " solo" : "") + '">' + self3._rowHTML(l[0]) + (l[1] && l[1] !== true ? self3._rowHTML(l[1]) : "") + '</div>';
        }).join("");
      });
    } else html += plainRows.map(this._rowHTML.bind(this)).join("");
    if (camRows.length) html += '<div class="cam-bar">' + camRows.map(this._rowHTML.bind(this)).join("") + '</div>';
    $("sheetBody").innerHTML = html;
    this._wireRows($("sheetBody"));
    this._wireGroups($("sheetBody"));
    this._initGateCard($("sheetBody"));
    if (a.embed) this._mountEmbed($("sheetEmbed"), a.embed);
    this._setVideoSheet(!!(a.embed && a.embed.streams));
    if (a.talk) {
      var self = this;
      var opts = $("sheetBody").querySelectorAll(".talk-opt");
      opts.forEach(function (btn) {
        btn.addEventListener("click", function () {
          opts.forEach(function (o) { o.classList.toggle("on", o === btn); });
          self._mountEmbed($("sheetEmbed"), self._camEmbed(a.talk, btn.getAttribute("data-mode") === "talk"), btn.getAttribute("data-mode") === "talk");
        });
      });
    }
    $("scrim").classList.add("open");
    this._rainHold();
    if (wasOpen) {
      // sheet-to-sheet switch: slide the new content in from the side it
      // navigated from (right when going deeper, left when going back)
      var dir = this._navBack ? "swap-back" : "swap-fwd";
      [this._root.querySelector(".sheet-head"), $("sheetBody")].forEach(function (el) {
        el.classList.remove("swap-fwd", "swap-back");
        void el.offsetWidth;
        el.classList.add(dir);
      });
      // animate the sheet's height from the old content's to the new content's.
      // Measured in a microtask: some callers (area list, badge lists) fill
      // the body right after _openSheet returns, before anything is painted.
      var self2 = this;
      Promise.resolve().then(function () {
        var h1 = sheetEl.getBoundingClientRect().height;
        if (Math.abs(h1 - h0) <= 1) return;
        if (self2._hAnim) self2._hAnim.cancel();
        sheetEl.classList.add("morphing");
        var anim = self2._hAnim = sheetEl.animate([{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
        var done = function () { if (self2._hAnim === anim) { sheetEl.classList.remove("morphing"); self2._hAnim = null; } };
        anim.onfinish = done;
        anim.oncancel = done;
      });
    }
  }

  _setVideoSheet(v) {
    if (!!this._videoSheet === v) return;
    this._videoSheet = v;
    this._renderOccupancy();
  }

  _closeSheet() {
    this._setVideoSheet(false);
    this._$("scrim").classList.remove("open");
    this._rainHold();
    this._visitorSheetOpen = false;
    this._currentArea = null;
    this._applOpen = null;
    this._lockSheet = null;
    this._vacSheet = null;
    this._cwSheet = null;
    this._dev = null;
    this._listArgs = null;
    this._$("sheetMore").hidden = true;
    this._wxOpen = false;
  }

  // Loading cover for a camera box until the live stream is really playing:
  // a turning circle over a blurred, dimmed frame from this camera's last
  // view in the same period (day / night, from sun.sun) — never shown sharp,
  // so it can't be mistaken for live. Each time the stream plays, a tiny
  // frame is saved for next time (this browser only). webrtc-camera's own
  // spinner uses ha-circular-progress, which this HA version no longer
  // defines, so it renders as nothing.
  _period() {
    var sun = this._hass && this._hass.states[(this._config || {}).sun_entity || "sun.sun"];
    return sun && sun.state === "below_horizon" ? "night" : "day";
  }
  _spin(container, cardEl, cam) {
    var key = "floor-cam:" + cam + ":" + this._period();
    var sp = document.createElement("div");
    sp.className = "cam-spin";
    var img = null;
    try { img = localStorage.getItem(key); } catch (err) {}
    if (img) {
      var ph = document.createElement("div");
      ph.className = "cam-ph";
      ph.style.backgroundImage = 'url("' + img + '")';
      sp.appendChild(ph);
    }
    container.appendChild(sp);
    var n = 0;
    var iv = setInterval(function () {
      var v = cardEl.video || (cardEl.shadowRoot && cardEl.shadowRoot.querySelector("video"));
      var playing = v && v.currentTime > 0 && !v.paused;
      if (playing) {
        // apply a remembered zoom now that the video has its real size
        v.dispatchEvent(new Event("loadedmetadata"));
        try {
          var w = 96, hgt = Math.max(1, Math.round(w * v.videoHeight / v.videoWidth));
          var cv = document.createElement("canvas");
          cv.width = w; cv.height = hgt;
          cv.getContext("2d").drawImage(v, 0, 0, w, hgt);
          localStorage.setItem(key, cv.toDataURL("image/jpeg", 0.6));
        } catch (err) {}
      }
      if (playing || ++n > 250 || !sp.isConnected) { clearInterval(iv); sp.remove(); }
    }, 100);
  }

  async _mountEmbed(container, cardConfig, unmute) {
    if (!this._helpers) this._helpers = await window.loadCardHelpers();
    var el = this._helpers.createCardElement(cardConfig);
    el.hass = this._hass;
    container.innerHTML = "";
    container.appendChild(el);
    if (cardConfig.type === "custom:webrtc-camera") this._spin(container, el, cardConfig.streams[0].url);
    this._embedEl = el;
    // webrtc-camera's digital zoom measures the video on `loadedmetadata` or
    // when its box resizes. Our box is sized in advance, so if the video's
    // size arrives late, zooming stays dead: measure again as a gesture starts.
    ["touchstart", "mousedown", "wheel"].forEach(function (ev) {
      el.addEventListener(ev, function () {
        if (el.video && el.video.videoWidth) el.video.dispatchEvent(new Event("loadedmetadata"));
      }, { capture: true, passive: true });
    });
    if (unmute) {
      // webrtc-camera starts the <video> muted (browser autoplay policy);
      // the 对讲 tap is a user gesture, so un-muting the speaker is allowed.
      // Keep re-applying for a few seconds since the card re-creates the
      // video / re-mutes it while the stream is connecting.
      var ticks = 0;
      var iv = setInterval(function () {
        var v = el.video || (el.shadowRoot && el.shadowRoot.querySelector("video")) || el.querySelector("video");
        if (v) { try { v.muted = false; v.volume = 1; } catch (err) {} }
        if (++ticks >= 32 || !el.isConnected) clearInterval(iv);
      }, 250);
    }
  }

  _openAreaList() {
    var self = this;
    var areas = this._AREAS;
    var cats = [{ key: "common", label: this._t("cat_common") }, { key: "function", label: this._t("cat_function") }, { key: "room", label: this._t("cat_room") }];
    this._openSheet({ name: this._t("pick_area"), icon: "i-door", status: this._t("n_areas", { n: areas.length }), rows: [] });
    var body = this._$("sheetBody");
    function cellHTML(a) {
      return '<button class="area-cell' + (a.common ? " is-common" : "") + '" data-id="' + a.id + '">' +
        '<div class="icon">' + self._icon(a.icon) + (self._areaLive(a) ? '<span class="livedot"></span>' : '') + '</div>' +
        '<div class="name">' + a.name + '</div></button>';
    }
    body.innerHTML = cats.map(function (c) {
      var inCat = areas.filter(function (a) { return a.cat === c.key; });
      if (!inCat.length) return "";
      return '<div class="area-section"><div class="area-section-label">' + c.label + '</div><div class="area-grid">' + inCat.map(cellHTML).join("") + '</div></div>';
    }).join("");
    body.querySelectorAll(".area-cell").forEach(function (cell) {
      cell.addEventListener("click", function () {
        var a = areas.find(function (x) { return x.id === cell.getAttribute("data-id"); });
        if (a) self._openAreaSheet(a, false);
      });
    });
  }

  // fromMap: opened from the floor plan, so no back arrow to the area list;
  // re-opens (back from a camera / appliance) keep how it was first reached
  _openAreaSheet(a, fromMap) {
    if (fromMap !== undefined) this._areaFromMap = fromMap;
    // Master toggle only covers this area's own light rows (not switches,
    // and never anything outside this sheet) — built fresh from a.rows
    // every open, so it can't drift from what's actually shown below it.
    var kinds = [["light", "light.", 2], ["fan", "fan.", 2], ["climate", "climate.", 2]];
    var masters = [];
    kinds.forEach(function (k) {
      var ids = a.rows.filter(function (r) { return r.entity && r.entity.indexOf(k[1]) === 0; }).map(function (r) { return r.entity; });
      if (ids.length >= k[2]) masters.push({ master: true, kind: k[0], ids: ids });
    });
    var rows = masters.concat(this._applianceRows(a.id), a.rows);
    this._openSheet({ id: a.id, name: a.name, roman: a.roman, icon: a.icon, common: a.common, status: this._areaStatus(a), rows: rows, back: !this._areaFromMap, pullout: true, devCols: a.devCols });
    this._currentArea = a;
    this._lastArea = a;
  }

  // Every camera pop-up (area camera row, person zone, gate card, doorbell
  // visitor) comes through here, and what it shows depends only on the camera,
  // never on how it was reached: same title, same video, the doorbell's
  // watch / talk switch, and the 大门 control for the gate camera and the
  // doorbell. Only the back arrow follows the path (back to the area list).
  // o.back: function, true = area list, null = none
  _openCameraSheet(stream, label, o) {
    o = o || {};
    var area = this._lastArea;
    this._openSheet({
      name: this._cameraName(stream) || label, roman: "Camera", icon: "i-cctv", status: this._t("live"),
      embed: this._camEmbed(stream), ratio: this._ratio(stream),
      talk: this._canTalk(stream) ? stream || this._doorbell() : null,
      rows: this._cameraControls(stream),
      back: "back" in o ? o.back : (area ? function () { this._openAreaSheet(area); }.bind(this) : true)
    });
  }

  // The controls shown under a camera's video, from the card option
  //   camera_controls: { camera.x: [ "light.a", { entity: switch.gate, gate: true } ] }
  // or { camera.x: { label?, icon?, controls: [ ... ] } }. An entry is an entity id
  // or { entity, label?, icon?, gate? }. One control is a plain row; more than one
  // collapse into a single expandable control (label default "Controls") that
  // shows the individual rows once opened. Without the option, the gate camera and
  // the doorbell get the 大门 row.
  _cameraControls(stream) {
    var cfg = this._config || {}, h = this._hass, self = this, ents = cfg.entities || {};
    if (!cfg.camera_controls) return this._isGateCam(stream) && this._gateRow() ? [this._gateRow()] : [];
    var spec = cfg.camera_controls[stream] || [];
    if (!Array.isArray(spec)) spec = spec.controls || [];
    var meta = Array.isArray(cfg.camera_controls[stream]) ? {} : (cfg.camera_controls[stream] || {});
    var rows = [];
    spec.forEach(function (e) {
      if (typeof e === "string") e = { entity: e };
      var id = e.entity, o = ents[id] || {}, d = id && id.split(".")[0];
      if (!id || !h.states[id]) return;
      var label = e.label || o.name || self._cleanName(h.states[id].attributes.friendly_name || id);
      if (e.gate || o.gate) rows.push({ icon: e.icon || o.icon || "i-gate", label: label, gate: true, entity: id, trigger: o.trigger, keepOpen: e.keep_open || o.keep_open });
      else rows.push({ icon: e.icon || o.icon || self._iconFor(id, d, cfg), label: label, sub: o.sub != null ? o.sub : self._subFor(id, d), entity: id });
    });
    if (rows.length < 2) return rows;
    return [{ cgroup: true, label: meta.label || this._t("controls"), icon: meta.icon || "i-power", rows: rows }];
  }

  // the gate camera and the doorbell are where you decide about the gate
  _isGateCam(stream) {
    var ga = (this._config || {}).gate_alert || {};
    return !!stream && (stream === ga.camera || this._isDoorbell(stream));
  }

  // one name per camera: configured entity name, else the zone it covers, else
  // the area's camera label, else HA's friendly name
  _cameraName(stream) {
    var cfg = this._config || {}, n = ((cfg.entities || {})[stream] || {}).name;
    if (n) return n;
    var z = this._zones().filter(function (x) { return x.camera === stream; })[0];
    if (z) return /监控$/.test(z.label) ? z.label : this._t("zone_cam", { z: z.label });
    var found = null;
    Object.keys(cfg.areas || {}).some(function (k) {
      return ((cfg.areas[k] || {}).cameras || []).some(function (c) { if (c.entity === stream) { found = c.label; return true; } });
    });
    if (found) return found;
    var st = this._hass && this._hass.states[stream];
    return st && st.attributes.friendly_name || "";
  }

  _doorbell() { var v = (this._config || {}).visitor; return v && v.camera; }
  // The embed box is sized from the camera's aspect ratio up front (config
  // `camera_ratios`, default 16/9), so the spinner and the live stream
  // occupy the same box instead of the card resizing when it starts.
  _ratio(stream) {
    var s = this._isDoorbell(stream) ? this._doorbell() : stream;
    return ((this._config || {}).camera_ratios || {})[s] || "16/9";
  }
  _isDoorbell(stream) { var d = this._doorbell(); return !!d && (!stream || stream === d); }
  // cameras with the watch / talk switch: the doorbell, plus `talk_cameras`
  // (their go2rtc stream needs a way to the camera's speaker)
  _canTalk(stream) { return this._isDoorbell(stream) || ((this._config || {}).talk_cameras || []).indexOf(stream) >= 0; }

  _camEmbed(stream, talk) {
    // Same webrtc-camera setup the main dashboard uses for its cctv pop-ups.
    // A talk camera has two modes (muted watch / microphone talk-back); the
    // mode switch is our own control below the video (.talkbar), so the
    // built-in on-video stream selector is hidden for it. No `poster`: only
    // the live stream is shown, with the card's spinner while it connects.
    var doorbell = this._isDoorbell(stream);
    stream = doorbell ? this._doorbell() : stream;
    // `stream_names` maps a camera entity to the go2rtc stream to play (e.g. a
    // small H.264 sub-stream for a wall panel that can't decode the main one)
    stream = ((this._config || {}).stream_names || {})[stream] || stream;
    // `talk` is only ever set from the switch, which only talk cameras have.
    // Watching, only the doorbell skips the MSE fallback.
    var streams = [talk
      ? { url: stream, mode: "webrtc,webrtc/tcp,mse", name: "🎙️", media: "video,audio,microphone" }
      : doorbell ? { url: stream, mode: "webrtc,webrtc/tcp", name: "🎙️🚫", media: "video,audio" }
      : { url: stream, name: "🎙️🚫" }
    ];
    return {
      type: "custom:webrtc-camera",
      mode: "webrtc,webrtc/tcp,mse",
      streams: streams,
      ui: true,
      style: ":host { display: block; height: 100%; } ha-card { height: 100%; } .player, .player * { height: 100%; } video { width: 100%; height: 100%; object-fit: var(--cam-fit, fill); } .header { display: none; } .pictureinpicture { display: none; } .mode { display: none; } .screenshot { display: none; } .fullscreen { display: none; } .stream { font-size: 15px; width: 150px; font-weight: bold; padding-left: 2px;}" + " .stream { display: none; }"
    };
  }

  _openVisitorSheet() {
    this._openCameraSheet(this._doorbell(), this._t("visitor_title"), { back: null });
    this._visitorSheetOpen = true;
  }

  // Frigate zone occupancy sensors (zones named inside_* / outside_*) — the
  // areas the user actually cares about — each mapped to the camera that
  // covers it. Person only by default (car / "all" sensors stay on while cars
  // are parked); a zone may add `vehicle_sensors` that also raise the alert.
  _zones() { return (this._config || {}).zones || []; }

  _openZoneSheet(key) {
    var z = this._zones().filter(function (x) { return x.key === key; })[0];
    if (!z) return;
    this._openCameraSheet(z.camera, this._t("zone_title", { z: z.label }), { back: null });
  }

  _openPowerSheet() {
    var rows = ((this._config || {}).power || []).map(function (r) {
      return { icon: r.icon, label: r.label, sub: r.sub || "", entity: r.entity };
    });
    this._openSheet({ name: this._t("power_title"), roman: "Power", icon: "i-power", status: this._t("n_switches", { n: rows.length }), rows: rows });
  }

  _openAlarmSheet() {
    this._openSheet({
      name: this._t("alarm_title"), roman: "Alarmo", icon: "i-shield",
      status: this._t("alarm_status"),
      embed: {
        type: "custom:alarmo-card",
        entity: ((this._config || {}).alarm || {}).entity,
        // alarmo-card has built-in card-mod support (it renders its own
        // internal <card-mod> slot) — used here to drop its redundant
        // "Alarmo 主警报" branding and corner options menu (our own sheet
        // header already covers both) and recolor its shell to match.
        card_mod: {
          style: ".name{display:none !important}#cornerMenu{display:none !important}" +
            "ha-card{background:var(--surface) !important;border:1px solid var(--line) !important;box-shadow:none !important;border-radius:14px !important}"
        }
      },
      rows: []
    });
  }

  // Sky condition from the station's light sensor. The baseline is what a clear sky gives at the current sun height,
  //   clear_sky_lux * sin(elevation)^1.15
  // so it follows the hour and the season and is never learned from past weather (days of rain cannot make "dark" look normal).
  // The reading is the median of the last 5 min; its share of the baseline picks sunny / partlycloudy / cloudy, with a 5-point
  // margin before leaving the current one. this._sky is null (-> forecast) when the sun is below min_elevation, or when the
  // light sensor has no value or has not changed for 15 min (by day it changes every few seconds, so it is frozen).
  _skyUpdate() {
    var ws = (this._config || {}).weather_station, h = this._hass, now = performance.now();
    var e = ws && ws.illuminance ? h.states[ws.illuminance] : null, v = e ? parseFloat(e.state) : NaN;
    var sun = h.states[(this._config || {}).sun_entity || "sun.sun"], el = sun && sun.attributes ? parseFloat(sun.attributes.elevation) : NaN;
    // no updates for a minute (phone asleep, connection lost): the log has a hole, so start over from history
    var wall = Date.now(), gap = wall - (this._skySeen || wall) > 60000;
    this._skySeen = wall;
    if (gap) { this._skyLog = []; this._skyBackfilled = false; }
    if (isNaN(v)) { this._skyLog = []; this._sky = null; return; }
    var log = this._skyLog = this._skyLog || [];
    if (!log.length || log[log.length - 1].v !== v) log.push({ t: now, v: v });
    while (log.length > 1 && log[1].t <= now - 300000) log.shift();   // keep the value that was current when the window opened
    if (!this._skyBackfilled) this._skyBackfill(ws.illuminance);
    var opt = function (k, d) { var n = parseFloat(ws[k]); return isNaN(n) ? d : n; };
    if (isNaN(el) || el < opt("min_elevation", 10) || now - log[log.length - 1].t > 900000) { this._sky = null; return; }
    var share = this._skyMedian(log, now) / (opt("clear_sky_lux", 120000) * Math.pow(Math.sin(el * Math.PI / 180), 1.15));
    var hi = opt("sunny_above", .7), lo = opt("cloudy_below", .3), m = .05, was = this._sky;
    if (was === "sunny") hi -= m; else if (was) hi += m;
    if (was === "cloudy") lo += m; else if (was) lo -= m;
    this._sky = share >= hi ? "sunny" : share < lo ? "cloudy" : "partlycloudy";
  }
  // median weighted by how long each value lasted within the last 5 min
  _skyMedian(log, now) {
    var from = now - 300000, total = 0;
    var parts = log.map(function (x, i) {
      var w = Math.max(1, (i + 1 < log.length ? log[i + 1].t : now) - Math.max(from, x.t));
      total += w;
      return { v: x.v, w: w };
    }).sort(function (a, b) { return a.v - b.v; });
    for (var i = 0, acc = 0; i < parts.length; i++) { acc += parts[i].w; if (acc >= total / 2) return parts[i].v; }
    return parts[parts.length - 1].v;
  }
  // full light and no rain measured for 10 min: the shower is over even if the moisture sensor is still wet
  _skyCleared(now) { return this._sky === "sunny" && now - (this._rainLastRise || -Infinity) > 600000; }
  // after a page load, fetch the last 15 min so the badge does not start from a single reading
  _skyBackfill(id) {
    var h = this._hass, self = this, nowMs = performance.now(), wall = Date.now() / 1000;
    this._skyBackfilled = true;
    if (!h.callWS) return;
    h.callWS({ type: "history/history_during_period", start_time: new Date(Date.now() - 900000).toISOString(), entity_ids: [id],
      minimal_response: true, no_attributes: true, significant_changes_only: false }).then(function (res) {
      var old = ((res && res[id]) || []).map(function (r) {
        return { t: nowMs - (wall - (r.lu != null ? r.lu : r.lc)) * 1000, v: parseFloat(r.s) };
      }).filter(function (x) { return !isNaN(x.t) && !isNaN(x.v) && x.t < nowMs; });
      if (!old.length || !(self._skyLog || []).length) return;
      // the first live entry is the page-load snapshot: when history ends on the same value, keep history's real time for it
      var live = self._skyLog.slice();
      if (live[0].v === old[old.length - 1].v) live.shift();
      self._skyLog = old.concat(live);
      self._sky = null;
      self._skyUpdate();
      self._render();
      if (self._wxOpen) self._renderWeatherSheet();
    }).catch(function () {});
  }

  // Weather badge values. The forecast entity (`weather`) is the fallback; when `weather_station` is set and its temperature sensor
  // has a numeric state the station wins. A dead station is detected by Zigbee2MQTT availability (enable it and set a short passive
  // timeout): its sensors turn `unavailable`, which sends the badge back to the forecast. No timestamp guessing here.
  //   temperature -> station; raining (the rain overlay's real-rain rule, or moisture on + any rain-total rise within 30 min) -> "rainy";
  //   a forecast "rainy"/"pouring" the station does not confirm -> "cloudy"; a forecast "sunny" after sunset -> "clear-night".
  //   otherwise, by day and with `illuminance`, the measured light decides sunny / partlycloudy / cloudy (see _skyUpdate).
  // weather_station: { temperature (required), illuminance, clear_sky_lux, sunny_above, cloudy_below, min_elevation }
  // With a station configured, the badge turns orange (--fcst) while it is showing the forecast fallback.
  _wxResolve(weather) {
    var h = this._hass, ws = (this._config || {}).weather_station;
    var temp = weather && weather.attributes && weather.attributes.temperature != null ? weather.attributes.temperature : "--";
    var state = weather ? weather.state : "";
    var st = ws && ws.temperature ? h.states[ws.temperature] : null, v = st ? parseFloat(st.state) : NaN;
    if (!st || isNaN(v)) return { temp: temp, state: state, station: false };
    // "raining" for the badge is looser than the overlay's rule: the moisture sensor is on and the total rose (even 0.1 mm) in the last 30 min
    var rc = (this._config || {}).rain, moist = rc && rc.entity ? h.states[rc.entity] : null;
    var drizzle = !!moist && moist.state === "on" && performance.now() - (this._rainLastRise || -Infinity) <= 1800000;
    if (this._rainOn || (drizzle && !this._skyCleared(performance.now()))) state = "rainy";
    else if (this._sky && FCC_SKY_STATES.indexOf(state) !== -1) state = this._sky;
    else if (["rainy", "pouring", "lightning-rainy"].indexOf(state) !== -1) state = "cloudy";
    else if (state === "sunny" && h.states["sun.sun"] && h.states["sun.sun"].state === "below_horizon") state = "clear-night";
    return { temp: v, state: state, station: true };
  }

  _render() {
    var h = this._hass, $ = this._$;
    var get = function (id) { return h.states[id] ? h.states[id].state : "unavailable"; };

    // badges
    var cfg = this._config || {};
    var weather = cfg.weather ? h.states[cfg.weather] : null;
    var wx = this._wxResolve(weather);
    var temp = wx.temp, wst = wx.state;
    var condLabel = ["clear-night", "sunny", "partlycloudy", "cloudy", "rainy"].indexOf(wst) !== -1 ? this._t("w_" + wst) : weather && h.formatEntityState ? h.formatEntityState(weather, wst) : wst;
    var alarm = cfg.alarm && cfg.alarm.entity ? get(cfg.alarm.entity) : "";
    var zoneHome = cfg.home_zone ? parseInt(get(cfg.home_zone), 10) : NaN;
    // "away" = nobody from this floor is home (presence sensor off); falls
    // back to the whole-home zone count when no presence sensor is configured
    var presence = cfg.presence ? h.states[cfg.presence] : null;
    var away = presence && presence.state !== "unavailable" && presence.state !== "unknown" ? presence.state === "off" : (!isNaN(zoneHome) && zoneHome < 1);

    var out = [];
    if (weather) out.push('<span class="badge' + (cfg.weather_station ? '" data-wx="1"' : ' badge-static"') + ' style="--tone:var(' + (cfg.weather_station && !wx.station ? "--fcst" : "--info") + ')">' + this._icon(this._wxIcon(wst)) + '<span>' + temp + '° ' + condLabel + '</span></span>');
    (cfg.badges || []).forEach(function (b) {
      var st = h.states[b.sensor];
      var n = this._floorIds(st).length;
      if (n > 0) out.push(this._badgeHTML("--on", b.icon, b.label, n, b.sensor));
    }.bind(this));
    if (cfg.vacuum) {
      var vacuum = get(cfg.vacuum);
      var vst = h.states[cfg.vacuum];
      var vname = this._vacName(cfg.vacuum);
      var vkey = { cleaning: "vacuum_busy", returning: "vacuum_busy", paused: "vacuum_paused", error: "vacuum_error" }[vacuum];
      // paused/error with a reported fault: show the fault instead of the bare state
      var vp = { name: vname, fault: this._vacFault(vst) };
      if (vp.fault) vkey = "vacuum_fault";
      if (vkey) out.push(this._badgeHTML(vacuum === "error" ? "--alert" : "--on", "i-vacuum", this._t(vkey, vp)).replace('class="badge"', 'class="badge" data-vac="1"'));
    }
    (cfg.appliances || []).forEach(function (a, i) {
      var b = this._applianceBadge(a, i);
      if (b) out.push(b);
    }.bind(this));
    if (away) out.push(this._badgeHTML("--info", "i-away", this._t("away")).replace('class="badge"', 'class="badge" data-persons="1"'));
    // nobody home but a power switch is still on
    if (away) (cfg.power || []).forEach(function (p) {
      if (this._isOn(p.entity)) out.push(this._badgeHTML("--alert", p.icon, this._t("left_on", { label: p.label })).replace('class="badge"', 'class="badge" data-power="1"'));
    }.bind(this));
    // nobody home but a lock is not locked: tap opens its (lock-only) sheet
    if (away) Object.keys(cfg.entities || {}).forEach(function (id) {
      if (id.indexOf("lock.") !== 0 || !h.states[id]) return;
      if (["unlocked", "open", "jammed"].indexOf(this._lockState(id)) === -1) return;
      var ln = cfg.entities[id].name || this._t("lock_title");
      out.push(this._badgeHTML("--alert", "i-unlock", this._t("lock_left", { label: ln })).replace('class="badge"', 'class="badge" data-lock-alert="' + id + '"'));
    }.bind(this));
    var alarmMore = function (html) { return html.replace('class="badge"', 'class="badge" data-more="' + cfg.alarm.entity + '"'); };
    if (alarm === "armed_home") out.push(alarmMore(this._badgeHTML("--alert", "i-shield", this._t("armed_home"))));
    if (alarm === "armed_away") out.push(alarmMore(this._badgeHTML("--alert", "i-shield", this._t("armed_away"))));
    var badgesEl = $("badges");
    var newBadges = out.join("");
    if (badgesEl.innerHTML !== newBadges) badgesEl.innerHTML = newBadges;

    // occupancy buttons — one per zone with a person in it (zone sensors named
    // inside_* / outside_*, not the camera's own whole-frame detection).
    // Debounced (instant-on, delayed-off): the sensors flap on/off within
    // seconds during real activity, and each hide/show reflows the layout
    // below (measured CLS), so a zone stays listed 4s after it clears.
    var occ = this._occ = this._occ || {};
    var zones = this._zones();
    zones.forEach(function (z) {
      var o = occ[z.key] = occ[z.key] || { on: false, timer: null };
      var person = get(z.sensor || ("binary_sensor." + z.key + "_person_occupancy")) === "on";
      var veh = (z.vehicle_sensors || []).some(function (e) { return get(e) === "on"; });
      var active = person || veh;
      if (active) o.veh = veh && !person;
      // one on-event is shown for at most `max_show` seconds (default 120; not for `quiet` zones);
      // it can only show again after the sensor has gone off and back on
      // (quiet zones have no cap: their bubble stays as long as a person is detected)
      if (active && !o.active && !o.on && !o.expired && !this._isQuiet(z)) {
        o.expired = false; clearTimeout(o.exp);
        o.exp = setTimeout(function () { o.exp = null; o.expired = true; o.on = false; this._renderOccupancy(); }.bind(this), (z.max_show != null ? z.max_show : (cfg.zone_max_show != null ? cfg.zone_max_show : 120)) * 1000);
      } else if (!active && o.active && !o.on) {
        // after the cap the sensor must stay off for 4s (same debounce) before a new event can show
        clearTimeout(o.exp); o.exp = null;
        if (o.expired) o.rearm = setTimeout(function () { o.rearm = null; o.expired = false; }, 4000);
      } else if (active && o.rearm) { clearTimeout(o.rearm); o.rearm = null; }
      o.active = active;
      if (active && !o.expired) {
        if (o.timer) { clearTimeout(o.timer); o.timer = null; }
        o.on = true;
      } else if (o.on && !o.timer) {
        o.timer = setTimeout(function () { o.timer = null; o.on = false; this._renderOccupancy(); }.bind(this), 4000);
      }
    }.bind(this));
    this._renderOccupancy();

    // visitor auto-popup (trigger_entity / trigger_state / trigger_close)
    var visitor = cfg.visitor && cfg.visitor.sensor ? get(cfg.visitor.sensor) === "on" : false;
    $("visitorBar").hidden = !visitor;
    if (visitor !== this._prevVisitor) {
      if (visitor && !this._visitorSheetOpen) this._openVisitorSheet();
      else if (!visitor && this._visitorSheetOpen) this._closeSheet();
      this._prevVisitor = visitor;
    }

    // gate alert card: shown while the gate is open, one tap closes it
    var ga = cfg.gate_alert;
    this._gateOpen = !!(ga && ga.entity && get(ga.entity) === "on");
    this._renderOccupancy();

    // power button (opens the switch sheet; lit while any switch is on)
    var pw = cfg.power || [];
    $("powerBtn").hidden = !pw.length;
    $("powerBtn").classList.toggle("on", pw.some(function (r) { return this._isOn(r.entity); }.bind(this)));
    var pwSub = pw.map(function (r) { return r.label; }).join(" · ");
    var pwSubEl = $("powerBtn").querySelector(".sub");
    if (pwSubEl.textContent !== pwSub) pwSubEl.textContent = pwSub;

    // sleep button
    var sl = cfg.sleep || {};
    var sleepIds = sl.entities || (sl.entity ? [sl.entity] : []);
    var sleepOn = sleepIds.some(function (id) { return get(id) === "on"; });
    $("sleepBtn").hidden = !sleepIds.length;
    $("sleepBtn").classList.toggle("on", sleepOn);

    // keep an open area sheet's subtitle live too
    if (this._currentArea) {
      $("sheetSub").textContent = (this._currentArea.roman ? this._currentArea.roman + " · " : "") + this._areaStatus(this._currentArea);
    }

    // appliance rows inside an open area sheet
    this._root.querySelectorAll(".appl-tile").forEach(function (row) {
      var ap = (cfg.appliances || [])[parseInt(row.getAttribute("data-appl-row"), 10)];
      if (!ap) return;
      var sub = row.querySelector(".ds"), txt = this._applianceSubText(ap);
      if (sub.textContent !== txt) sub.textContent = txt;
      row.classList.toggle("on", this._applianceActive(ap));
    }.bind(this));

    // keep an open appliance sheet live too
    if (this._applOpen) {
      var info = $("applInfo"), ahtml = this._applianceInfoHTML(this._applOpen);
      if (info && info.innerHTML !== ahtml) info.innerHTML = ahtml;
      var astat = this._applianceStatusText(this._applOpen);
      if ($("sheetSub").textContent !== astat) $("sheetSub").textContent = astat;
    }

    this._syncRows();
    this._fpRender();
    if (this._embedEl) this._embedEl.hass = h;
    if (this._ppMapEl && this._ppMapEl.isConnected) this._ppMapEl.hass = h;
  }

  // Alert cards, in priority order: the gate alert, then one card per camera
  // with a person detected. A card is its rows (gate, person zones sharing
  // that camera) stacked over one live view. Only the first `max_streams`
  // (default 2) cards stream; the panel's decoder can't take more at once.
  _occGroups() {
    var cfg = this._config || {}, ga = cfg.gate_alert || {}, self = this, groups = [], byCam = {};
    // `quiet` zones only get a small tap-to-view marker (_renderPresence), never an alert card
    var zones = this._zones().filter(function (z) { return !self._isQuiet(z) && self._occ[z.key] && self._occ[z.key].on; });
    if (this._gateOpen) {
      var g = { key: "gate", gate: true, cam: ga.camera || "", label: this._t("gate_cam"), zones: [] };
      groups.push(g);
      if (g.cam) byCam[g.cam] = g;
    }
    zones.forEach(function (z) {
      var g = z.camera && byCam[z.camera];
      if (!g) {
        g = { key: z.camera ? "c:" + z.camera : "z:" + z.key, gate: false, cam: z.camera || "", label: z.label, zones: [] };
        groups.push(g);
        if (z.camera) byCam[z.camera] = g;
      }
      g.zones.push(z);
    });
    var cap = cfg.max_streams != null ? cfg.max_streams : 2;
    // a camera pop-up covers the home screen: its alert streams would only burn resources behind it
    groups.forEach(function (g, n) { g.stream = !!g.cam && n < cap && !self._videoSheet; });
    return groups;
  }

  // A `quiet` zone is quiet unless a stream condition is true: `stream_when` on the zone, else
  // the card's `quiet_stream_when`. One condition or a list (any true streams):
  //   { entity, state?: "on" | ["armed_away", ...], state_not?, attribute? }
  // `state` defaults to "on"; with `attribute` it compares that attribute instead of the state.
  _isQuiet(z) {
    if (!z.quiet) return false;
    var cfg = this._config || {}, h = this._hass, spec = z.stream_when != null ? z.stream_when : cfg.quiet_stream_when;
    if (!spec || !h) return true;
    var conds = Array.isArray(spec) ? spec : [spec];
    var hit = conds.some(function (c) {
      var st = c && c.entity && h.states[c.entity];
      if (!st) return false;
      var v = String(c.attribute ? (st.attributes || {})[c.attribute] : st.state);
      if (c.state_not != null) return [].concat(c.state_not).map(String).indexOf(v) < 0;
      return [].concat(c.state != null ? c.state : "on").map(String).indexOf(v) >= 0;
    });
    return !hit;
  }

  // Quiet zones (`zones[].quiet: true`, e.g. family walking about indoors): instead of
  // an alert card with a live stream, a small camera bubble floats above the room's map
  // pin (`zones[].area` = the pin's area id). A zone without a pin on this map falls back
  // to a "someone in X" chip under the badges. Tapping either opens that zone's camera.
  _renderPresence() {
    var occ = this._occ || {}, self = this;
    var act = this._zones().filter(function (z) { return self._isQuiet(z) && occ[z.key] && occ[z.key].on; });
    var pinsEl = this._root && this._root.querySelector(".fp-pins"), chips = this._$("presChips");
    if (!chips) return;
    var byArea = {}, loose = [];
    act.forEach(function (z) {
      var pin = z.area && pinsEl && pinsEl.querySelector('.fp-pin[data-area="' + z.area + '"]:not([hidden])');
      if (pin) (byArea[z.area] = byArea[z.area] || []).push(z); else loose.push(z);
    });
    var key = JSON.stringify([Object.keys(byArea).map(function (a) { return [a, byArea[a].map(function (z) { return z.key; })]; }), loose.map(function (z) { return z.key; })]);
    if (key === this._presKey) return;
    this._presKey = key;
    if (pinsEl) {
      Array.prototype.slice.call(pinsEl.querySelectorAll(".fp-pres,.fp-prespick")).forEach(function (b) { b.remove(); });
      Object.keys(byArea).forEach(function (a) {
        var pin = pinsEl.querySelector('.fp-pin[data-area="' + a + '"]'), zs = byArea[a], b = document.createElement("button");
        b.className = "fp-pres";
        b.setAttribute("data-pz", zs[0].key);
        b.setAttribute("data-pzs", zs.map(function (z) { return z.key; }).join(","));
        b.setAttribute("aria-label", self._t("zone_present", { z: zs[0].label }));
        b.style.left = pin.style.left; b.style.top = pin.style.top;
        b.innerHTML = self._icon("i-cctv") + (zs.length > 1 ? "<i>" + zs.length + "</i>" : "");
        pinsEl.appendChild(b);
      });
    }
    chips.innerHTML = loose.map(function (z) {
      return self._badgeHTML("--fp-pres", "i-cctv", self._t("zone_present", { z: z.label })).replace('class="badge"', 'class="badge pres-chip" data-pz="' + z.key + '"');
    }).join("");
    this._fitSoon(true);
  }

  _presPickClose() {
    var d = this._root && this._root.querySelector(".fp-prespick");
    clearTimeout(this._presPickT);
    if (d) d.remove();
    return !!d;
  }
  _presPicker(b, keys) {
    var pins = b.parentNode, self = this, zones = this._zones();
    var d = document.createElement("div");
    d.className = "fp-prespick";
    d.style.left = b.style.left; d.style.top = b.style.top;
    d.innerHTML = keys.map(function (k) {
      var z = zones.filter(function (x) { return x.key === k; })[0];
      return '<button data-pz="' + k + '">' + self._icon("i-cctv") + "<span>" + (z ? z.label : k) + "</span></button>";
    }).join("");
    pins.appendChild(d);
    // keep the list inside the map
    var pr = pins.getBoundingClientRect(), r = d.getBoundingClientRect();
    var dx = r.left < pr.left + 4 ? pr.left + 4 - r.left : (r.right > pr.right - 4 ? pr.right - 4 - r.right : 0);
    if (dx) d.style.marginLeft = dx + "px";
    this._presPickT = setTimeout(function () { d.remove(); }, 8000);
  }

  _renderOccupancy() {
    this._renderPresence();
    var groups = this._occGroups(), self = this, tt = this._t.bind(this);
    var key = JSON.stringify(groups.map(function (g) { return [g.key, g.stream, g.zones.map(function (z) { return z.key; })]; }));
    if (key === this._occKey) return;
    this._occKey = key;
    var list = this._$("occupancyList"), have = {}, prev = null, fresh0 = false;
    var chev = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
    var expand = '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
    Array.prototype.forEach.call(list.children, function (c) { if (!c.classList.contains("leaving")) have[c.getAttribute("data-k")] = c; });
    groups.forEach(function (g) {
      var el = have[g.key];
      if (!el) {
        fresh0 = true;
        el = document.createElement("div");
        el.className = "occitem occcard" + (g.gate ? " gatecard" : "");
        el.setAttribute("data-k", g.key);
        if (g.gate) el.innerHTML = '<button class="occupancybtn gatebtn" data-gate="1"><span class="plabel"><b>' + tt("gate_alert_bar") + '</b><span>' + tt("gate_alert_tap") + '</span></span><span class="gclose">' + tt("gate_btn_on") + '</span></button>';
        if (this._occInit) el.classList.add("enter");
      }
      var after = prev ? prev.nextSibling : list.firstChild;
      if (el !== after) list.insertBefore(el, after);
      // person rows (rebuilt only when the set changes; the stream is untouched)
      var zk = g.zones.map(function (z) { return z.key; }).join(",");
      if (el.getAttribute("data-zs") !== zk) {
        if (el.hasAttribute("data-zs") && zk.split(",").length > el.getAttribute("data-zs").split(",").length) fresh0 = true;
        Array.prototype.slice.call(el.querySelectorAll(".zrow")).forEach(function (r) { r.remove(); });
        var anchor = el.querySelector(".occcam");
        g.zones.forEach(function (z) {
          var b = document.createElement("button");
          b.className = "occupancybtn zrow";
          b.setAttribute("data-zone", z.key);
          b.innerHTML = '<span class="plabel"><b>' + tt(self._occ[z.key].veh ? "zone_vehicle" : "zone_detected", { z: z.label }) + '</b><span>' + tt("zone_tap", { z: z.label }) + '</span></span>' + chev;
          el.insertBefore(b, anchor);
        });
        el.setAttribute("data-zs", zk);
      }
      // live view
      var slot = el.querySelector(".occcam");
      if (g.stream && !slot) {
        slot = document.createElement("div");
        slot.className = "occcam";
        slot.innerHTML = '<button class="camexp" data-cam="' + g.cam + '" data-label="' + g.label + '"' + ' aria-label="' + tt("live") + '">' + expand + '</button>';
        el.appendChild(slot);
        this._mountOccCam(slot, g.cam);
      } else if (!g.stream && slot) slot.remove();
      prev = el;
    }.bind(this));
    var want = groups.map(function (g) { return g.key; });
    Object.keys(have).forEach(function (k) {
      if (want.indexOf(k) >= 0) return;
      var el = have[k];
      el.classList.remove("enter");
      el.classList.add("leaving");
      // animationend normally removes it; this is the fallback
      setTimeout(function () { if (el.parentNode) { el.remove(); this._occTidy(); this._fitSoon(true); } }.bind(this), 450);
    }.bind(this));
    if (fresh0 && this._occInit) this._setPage("alerts");
    this._occInit = true;
    this._occTidy();
    this._fitSoon();
  }

  // Two "pages" while the alert list has pushed the clock + 区域 out of the
  // card: the alerts, and the clock + 区域. A further swipe/wheel past the end
  // of the list goes to the clock page; a swipe/wheel back (or the chip)
  // returns. New alerts and 15 s without touch bring the alerts back.
  _pageGestures() {
    var self = this, app = this._root.querySelector(".app"), $ = this._$.bind(this), ts = null;
    var atEnd = function () { var l = $("occupancyList"); return l.scrollTop + l.clientHeight >= l.scrollHeight - 2; };
    var active = function () { return app.classList.contains("compact") && !$("scrim").classList.contains("open"); };
    app.addEventListener("touchstart", function (e) {
      if (self._page === "home") self._pgArm();
      if (!active()) { ts = null; return; }
      ts = { y: e.touches[0].clientY, end: self._page !== "home" && atEnd(), done: false };
    }, { passive: true });
    app.addEventListener("touchmove", function (e) {
      if (!ts || ts.done) return;
      var dy = e.touches[0].clientY - ts.y;
      if (self._page === "home") { if (dy > 36) { ts.done = true; self._setPage("alerts"); } }
      else if (ts.end && dy < -36) { ts.done = true; self._setPage("home"); }
    }, { passive: true });
    app.addEventListener("wheel", function (e) {
      if (!active() || Date.now() - (self._pgAt || 0) < 700) return;
      if (self._page === "home") { self._pgArm(); if (e.deltaY < -10) self._setPage("alerts"); return; }
      // only a NEW scroll counts: the one that reached the end must have settled
      if (e.deltaY > 0 && atEnd() && Date.now() - (self._lastScroll || 0) > 200) {
        self._wheelAcc = (self._wheelAcc || 0) + e.deltaY;
        if (self._wheelAcc > 40) { self._wheelAcc = 0; self._setPage("home"); }
      } else self._wheelAcc = 0;
    }, { passive: true });
  }

  _pgArm() {
    clearTimeout(this._pgTimer);
    this._pgTimer = setTimeout(function () { this._setPage("alerts"); }.bind(this), 15000);
  }

  _setPage(p) {
    var app = this._root && this._root.querySelector(".app");
    if (!app) return;
    if (!app.classList.contains("compact")) { this._page = "alerts"; return; }
    if (p === (this._page || "alerts") || this._pgBusy) return;
    var self = this, up = p === "home";
    this._pgAt = Date.now();
    app.style.setProperty("--pg-out", up ? "-22px" : "22px");
    app.style.setProperty("--pg-in", up ? "22px" : "-22px");
    var outCls = "pg-out-" + (up ? "alerts" : "home"), inCls = "pg-in-" + p;
    this._pgBusy = true;
    app.classList.add(outCls);
    setTimeout(function () {
      self._pgBusy = false;
      app.classList.remove(outCls);
      self._page = p;
      app.classList.toggle("page-home", up);
      app.classList.add(inCls);
      setTimeout(function () { app.classList.remove(inCls); }, 360);
      if (up) self._pgArm(); else clearTimeout(self._pgTimer);
      self._fitSoon(true);
    }, app.classList.contains("lite") ? 0 : 200);
  }

  _occTidy() {
    var list = this._$("occupancyList");
    this._$("occWrap").hidden = !list.children.length;
    var n = list.querySelectorAll(".occcard:not(.leaving) .occupancybtn").length;
    this._$("pgChip").textContent = this._t("alerts_chip", { n: n });
    this._$("mapChip").textContent = this._t((this._config || {}).floorplan ? "map_chip" : "areas_chip");
    this._occMore();
  }

  // Live view under the gate alert: created only while the gate is open
  // (the panel's decoder streams one camera at a time, not all of them).
  _mountOccCam(slot, cam) {
    var self = this;
    slot.style.aspectRatio = this._ratio(cam);
    window.loadCardHelpers().then(function (helpers) {
      // card off screen (another dashboard tab open, or not attached yet at
      // start-up): mount the live view when it is shown (connectedCallback)
      if (slot._fccMounted) return;
      if (!slot.isConnected) { slot._fccCam = cam; return; }
      slot._fccCam = null; slot._fccMounted = true;
      var embed = self._camEmbed(cam);
      var el = helpers.createCardElement(embed);
      el.hass = self._hass;
      slot.appendChild(el);
      self._spin(slot, el, embed.streams[0].url);
    });
  }

  // "… N more" pill + edge fades for the (scrollable) alert list
  _occMore() {
    var list = this._$("occupancyList"), more = this._$("occMore");
    if (!list) return;
    // nothing listed (the usual case, and every load): no layout reads
    if (!list.children.length) { if (!more.hidden) more.hidden = true; return; }
    var bottom = list.scrollTop + list.clientHeight;
    var hasMore = list.scrollHeight - bottom > 2, hasTop = list.scrollTop > 2;
    var n = 0;
    Array.prototype.forEach.call(list.children, function (c) {
      if (!c.classList.contains("leaving") && c.offsetTop + c.offsetHeight > bottom + 2) n++;
    });
    list.style.setProperty("--ft", hasTop ? "16px" : "0px");
    list.style.setProperty("--fb", hasMore ? "30px" : "0px");
    more.hidden = !hasMore;
    more.textContent = n ? this._t("more_items", { n: n }) : "…";
  }

  _syncRows() {
    // ha-switch owns its own rendering (a real HA/LitElement component, the
    // same one every stock HA toggle uses) — we only ever set its `checked`
    // property from truth. No classList/attribute twiddling of our own on
    // the switch itself, so there's no custom code left that can desync.
    if (!this._hass || !this._$("scrim").classList.contains("open")) return;
    this._root.querySelectorAll(".sheet-body .cgroup").forEach(function (g) {
      var ids = g.getAttribute("data-ids").split(","), n = ids.filter(function (id) { return this._isOn(id); }.bind(this)).length;
      var cs = g.querySelector(".cs"), t1 = this._groupStatus(n);
      g.querySelector(".cg-head").classList.toggle("on", n > 0);
      if (cs.textContent !== t1) cs.textContent = t1;
    }.bind(this));
    if (this._lockSheet) this._fillLockSheet();
    if (this._vacSheet) this._fillVacSheet();
    if (this._cwSheet) this._fillCurtainSheet();
    if (this._dev) this._fillDevSheet();
    var openRows = this._root.querySelectorAll(".sheet-body .row, .sheet-body .master-toggle, .sheet-body .dev-tile, .sheet-body .curtain-tile");
    openRows.forEach(function (row) {
      var curtainIds = row.getAttribute("data-entities");
      if (curtainIds) {
        var cl = curtainIds.split(",");
        var nOpen = cl.filter(function (id) { return this._isOn(id); }.bind(this)).length;
        row.classList.toggle("on", nOpen > 0);
        var cds = row.querySelector(".ds");
        var ctext = this._curtainText(nOpen, cl.length);
        if (cds && cds.textContent !== ctext) cds.textContent = ctext;
        return;
      }
      var lightsAttr = row.getAttribute("data-group");
      if (lightsAttr) {
        var ids = lightsAttr.split(",");
        var anyOn = ids.some(function (id) { return this._isOn(id); }.bind(this));
        row.classList.toggle("on", anyOn);
        return;
      }
      var entity = row.getAttribute("data-entity");
      if (!entity) return;
      if (row.hasAttribute("data-lock")) {
        var lk = this._lockState(entity), lds = row.querySelector(".ds"), lt = this._lockText(lk, entity);
        row.classList.toggle("unlk", lk !== "locked");
        row.classList.toggle("unk", this._lockUnknown(entity));
        var lu2 = row.querySelector(".dev-main use"), lhref = lk === "locked" ? "#i-lock" : "#i-unlock";
        if (lu2 && lu2.getAttribute("href") !== lhref) lu2.setAttribute("href", lhref);
        var lb = row.querySelector(".lock-btn");
        if (lb) lb.hidden = lk === "locked" || lk === "locking" || lk === "unavailable";
        if (lds && lds.textContent !== lt) lds.textContent = lt;
        return;
      }
      if (row.classList.contains("gate-card")) { this._paintGateCard(row, entity); return; }
      var on = this._isOn(entity);
      row.classList.toggle("on", on);
      var gbtn = row.querySelector(".gate-btn");
      if (gbtn) {
        var gs = row.querySelector(".gs"), gl = gbtn.querySelector(".gl");
        var gst = this._t(on ? "gate_on" : "gate_off"), gbl = this._t(on ? "gate_btn_on" : "gate_btn_off");
        if (gs && gs.textContent !== gst) gs.textContent = gst;
        if (gl && !row._armed && gl.textContent !== gbl) gl.textContent = gbl;
        return;
      }
      var ds = row.querySelector(".ds");
      if (ds) {
        var dwant = this._devStatus(entity);
        if (ds.textContent !== dwant) ds.textContent = dwant;
        return;
      }
      var sw = row.querySelector("ha-switch");
      if (sw) {
        if (sw.checked !== on) sw.checked = on;
        return;
      }
      var chip = row.querySelector(".statuschip");
      if (chip) {
        chip.classList.toggle("on", on);
        var want = this._t(on ? "on" : "off");
        if (chip.textContent !== want) chip.textContent = want;
      }
    }.bind(this));
  }

  _skeleton() {
    var th = this._theme();
    return th.fonts +
'<style id="themeStyle">' + th.css + '</style>' +
'<style>' +
':host{display:block;height:100%;position:relative;overflow:hidden;touch-action:none;overscroll-behavior:none}' +
'*{box-sizing:border-box}' +
'.app{height:100%;min-height:560px;display:flex;flex-direction:column;overflow:hidden;background:var(--bg);color:var(--fg);font-family:var(--font-body);-webkit-font-smoothing:antialiased;padding-inline:14px;padding-block:10px 10px;gap:8px;' +
'  background-image:radial-gradient(ellipse 120% 50% at 50% 0%, color-mix(in srgb,var(--accent) 10%,transparent), transparent 60%), repeating-linear-gradient(100deg, color-mix(in srgb,var(--fg) 1.2%,transparent) 0px, color-mix(in srgb,var(--fg) 1.2%,transparent) 1px, transparent 1px, transparent 7px);}' +
'img{max-width:100%}' +
'[hidden]{display:none!important}' +
'h1,h2,h3{font-family:var(--font-display);font-weight:600;text-wrap:balance;margin:0}' +
'.badges{flex:none;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;min-height:0}' +
'.badges:empty{display:none}' +
'.badge{display:flex;align-items:center;gap:6px;padding:7px 13px 7px 10px;border-radius:999px;font-size:.8rem;font-weight:600;letter-spacing:.01em;background:color-mix(in srgb, var(--tone) 18%, transparent);border:1px solid color-mix(in srgb, var(--tone) 38%, transparent);color:var(--tone);cursor:pointer}' +
'.badge svg{width:15px;height:15px;stroke:currentColor;flex:none}' +
'.badge .n{font-family:var(--font-mono);font-variant-numeric:tabular-nums}' +
'.badge-static{cursor:default}' +
'.wx-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
'.wx-card{--c:var(--fg-dim);border:1px solid color-mix(in srgb,var(--c) 40%,transparent);border-radius:14px;padding:10px 12px;background:var(--surface-2);min-width:0}' +
'.wx-card.active{--c:var(--info);border-color:var(--c);background:color-mix(in srgb,var(--c) 12%,var(--surface-2))}.wx-card.active.fcst{--c:var(--fcst)}' +
'.wx-card h4{margin:0 0 7px;padding-bottom:8px;border-bottom:1px solid color-mix(in srgb,var(--c) 35%,transparent);font-size:1.1rem;line-height:1.25;font-weight:700;color:var(--fg)}.wx-card.active h4{color:var(--c)}' +
'.wx-row{display:flex;justify-content:space-between;gap:8px;padding:5px 0;font-size:.82rem;color:var(--fg-dim);white-space:nowrap}.wx-row b{color:var(--fg)}' +
'.wx-off{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:.88rem;color:var(--fg-dim)}.wx-off b{font-size:1.1rem;line-height:1.25;color:var(--fg)}' +
'.appl-info{margin-bottom:8px}' +
'.pp-map{height:200px;border-radius:14px;overflow:hidden;margin-bottom:10px;border:1px solid var(--line);isolation:isolate}' +
'.app.panel .pp-map{height:130px}' +
'.pp-map{position:relative;background:color-mix(in srgb,var(--accent-strong) 8%,var(--surface-2))}' +
'.pp-map>ha-map{display:block;height:100%}' +
'.pp-cover{background:inherit;transition:opacity .25s;pointer-events:none;z-index:2}' +
'.pp-list{display:flex;flex-direction:column;gap:6px}' +
'.pp-row{display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:12px;border:1px solid var(--line);cursor:pointer}' +
'.pp-av{width:38px;height:38px;border-radius:50%;overflow:hidden;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb, var(--info) 22%, transparent);color:var(--info);font-weight:700;filter:grayscale(1);opacity:.75}' +
'.pp-row.home .pp-av{filter:none;opacity:1}' +
'.pp-av img{width:100%;height:100%;object-fit:cover}' +
'.pp-txt{display:flex;flex-direction:column;min-width:0}' +
'.pp-txt b{font-size:.9rem;font-weight:600;color:var(--fg)}' +
'.pp-txt small{font-size:.75rem;color:var(--fg-dim)}' +
'.appl-line{display:flex;justify-content:space-between;align-items:baseline;padding:9px 2px;border-bottom:1px solid var(--line);font-size:.85rem}' +
'.appl-line span{color:var(--fg-dim)}' +
'.appl-line b{font-weight:600;color:var(--fg);font-variant-numeric:tabular-nums}' +
'.radialzone{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}' +
'.radialtrigger{width:104px;height:104px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:1px solid var(--accent);background:radial-gradient(circle at 35% 30%, color-mix(in srgb,var(--accent-strong) 22%,transparent), color-mix(in srgb,var(--accent) 8%,transparent) 70%);box-shadow:0 0 0 1px color-mix(in srgb,var(--accent) 12%,transparent), 0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 color-mix(in srgb,var(--accent-strong) 12%,transparent);color:var(--fg);font:inherit;cursor:pointer;touch-action:none;transition:transform .15s ease;}' +
'.radialtrigger:active{transform:scale(0.94)}' +
'.radialtrigger svg{width:30px;height:30px;stroke:var(--accent-strong);color:var(--accent-strong)}' +
'.radialtrigger span{font-size:.78rem;font-weight:600;letter-spacing:.02em}' +
'.radialzone.has-fp{flex-direction:column;align-items:stretch}' +
'.radialzone.has-fp .radialtrigger,.radialzone.has-fp + .radialtrigger-hint{display:none}' +
'.fp{display:none;position:relative;width:100%}' +
'.radialzone.has-fp .fp{display:block}' +
'.fp-map{position:relative;width:100%;margin:0 auto;border-radius:16px;overflow:hidden;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}' +
'.fp-svg{position:absolute;inset:0;width:100%;height:100%;display:block}' +
'.fp-all[hidden]{display:none}.fp-all{position:absolute;top:4px;right:4px;z-index:2;font:inherit;font-size:.7rem;font-weight:600;color:var(--fg);background:color-mix(in srgb,var(--surface) 88%,transparent);border:1px solid var(--line);border-radius:99px;padding:4px 10px;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
'.fp .f-wf{fill:var(--fp-wall-face);stroke:var(--fp-wall-face);stroke-width:.6}.fp .f-ws{fill:var(--fp-wall-side);stroke:var(--fp-wall-side);stroke-width:.6}' +
'.fp .f-wt{fill:var(--fp-wall);stroke:var(--fp-wall);stroke-width:.6;stroke-linejoin:round}' +
'.fp .f-ground{fill:var(--fp-ground)}.fp .f-plinth{fill:var(--fp-plinth)}.fp .f-grass{fill:var(--fp-grass)}.fp .f-verge{fill:var(--fp-verge)}.fp .f-pave{fill:var(--fp-pave)}.fp .f-cast{fill:var(--fp-cast)}' +
'.fp .f-fl.f-room{fill:var(--fp-room)}.fp .f-wet{fill:var(--fp-wet)}.fp .f-wood{fill:var(--fp-wood)}.fp .f-terrace{fill:var(--fp-terrace)}.fp .f-court{fill:var(--fp-court)}.fp .f-stair{fill:var(--fp-stair)}' +
'.fp .f-step{fill:var(--fp-step)}.fp .f-nose{stroke:var(--fp-wall);stroke-width:1.2;opacity:.9}' +
'.fp .f-dim{fill:#1d1812;opacity:0;transition:opacity .45s ease;pointer-events:none}.fp .f-glow{opacity:0;transition:opacity .45s ease;pointer-events:none}.fp .f-rm:not(.lit) .f-glow{opacity:0!important}.fp .f-accent{opacity:0;transition:opacity .45s ease;pointer-events:none}.fp .f-accent polygon{fill:none;stroke-linejoin:round;stroke-opacity:.06}.fp .f-rm:not(.acc) .f-accent{opacity:0!important}.fp .f-rm.lit .f-glow{opacity:1}' +
'.fp .f-dash{fill:none;stroke:var(--fp-line);stroke-width:1.3;stroke-dasharray:4 4}.fp .f-div{stroke:var(--fp-line);stroke-width:1.5;stroke-dasharray:5 5;transition:opacity .3s}.fp .f-div.off{opacity:0}' +
'.fp .f-gp{fill:var(--fp-gate);stroke:var(--fp-gate-frame);stroke-width:1.4;stroke-linejoin:round}.fp .f-gs{stroke:var(--fp-gate-slat);stroke-width:.8}' +
'.fp .f-gate{pointer-events:none}.fp .f-gate-open,.fp .gate-open .f-gate-closed{display:none}.fp .gate-open .f-gate-open{display:inline}' +
'.fp .f-cupt{fill:var(--fp-cup-top);stroke:var(--fp-cup-side);stroke-width:.8}.fp .f-cupf{fill:var(--fp-cup-face)}.fp .f-cups{fill:var(--fp-cup-side)}.fp .f-cupl{stroke:var(--fp-cup-side);stroke-width:1}' +
'.fp .f-na{opacity:.4}.fp .f-hl{stroke:var(--fp-line);stroke-width:2.5}' +
'.fp .f-hit{fill:transparent;cursor:pointer;transition:fill .2s}.fp .f-hit:active{fill:color-mix(in srgb,var(--accent) 18%,transparent)}' +
'.fp-pins{position:absolute;inset:0;z-index:1;pointer-events:none}' +
'.fp-en{position:absolute;left:6px;bottom:6px;z-index:2;transform-origin:left bottom;display:grid;grid-template-columns:auto auto;column-gap:10px;row-gap:3px;margin:0;padding:7px 9px;text-align:left;border-radius:12px;border:1px solid var(--line);background:color-mix(in srgb,var(--surface) 90%,transparent);color:var(--fg);font-family:var(--font-body);font-size:11px;line-height:1.25;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
'.fp-en span{display:flex;align-items:center;gap:4px;white-space:nowrap}.fp-en svg{width:13px;height:13px;flex:none;color:var(--accent)}.fp-en b{font-family:var(--font-mono);font-weight:500;font-size:11.5px}.fp-en small{color:var(--fg-dim);font-size:10px}' +
'.fp-en.static{cursor:default}.radialzone.has-fp .fp.en-side{display:flex;align-items:center;justify-content:center;gap:6px}.fp.en-side .fp-map{margin:0;flex:0 1 auto;width:calc(100% - 98px)}' +
'.fp.en-side .fp-en{position:static;flex:none;box-sizing:border-box;width:92px;grid-template-columns:1fr;row-gap:9px;padding:10px 8px}.fp.en-side .fp-en .en-price{gap:2px;padding-top:7px}' +
'.fp-en .en-clean{grid-column:1/-1;gap:5px}.fp-en .en-clean[hidden]{display:none}.fp-en .en-clean i{flex:1;min-width:20px;height:3px;border-radius:2px;background:var(--line);overflow:hidden}.fp-en .en-clean u{display:block;height:100%;background:var(--accent)}' +
'.fp.en-side .fp-en .en-clean{flex-wrap:wrap;justify-content:space-between;row-gap:4px}.fp.en-side .fp-en .en-clean i{order:3;flex-basis:100%}' +
'.fp-en .en-price{grid-column:1/-1;justify-content:space-between;border-top:1px solid var(--line);padding-top:3px;color:var(--fg-dim)}.fp-en em{font-style:normal}.fp-en .peak em{color:var(--alert);font-weight:700}' +
'.fp-pin{position:absolute;width:28px;height:28px;margin:-14px 0 0 -14px;padding:0;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--fg-dim);display:flex;align-items:center;justify-content:center;cursor:pointer;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,.18);transition:transform .15s,box-shadow .3s,border-color .3s}' +
'.fp-map.pin-only .f-hit{pointer-events:none;cursor:default}.fp-pin::before{content:"";position:absolute;z-index:-1;inset:calc(-1 * var(--fp-tap,0px));border-radius:50%}' +
'.fp-pres{position:absolute;z-index:2;transform:translate(-50%,-100%);margin-top:-19px;min-width:30px;height:22px;padding:0 7px;border-radius:11px;border:1.5px solid var(--fp-pres,#7cc0f0);background:var(--surface);color:var(--fp-pres,#7cc0f0);display:flex;align-items:center;justify-content:center;gap:3px;cursor:pointer;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,.3);animation:fpPresIn .3s ease-out,fpPresBob 1.8s ease-in-out .3s infinite}' +
'.fp-pres svg,.fp-pres ha-icon{width:15px;height:15px;stroke:currentColor;--mdc-icon-size:15px;display:flex}.fp-pres i{font-style:normal;font-size:.68rem;font-weight:700}' +
'.fp-pres::after{content:"";position:absolute;left:50%;bottom:-5px;margin-left:-5px;border:5px solid transparent;border-bottom:0;border-top-color:var(--fp-pres,#7cc0f0)}' +
'@keyframes fpPresIn{from{opacity:0}}@keyframes fpPresBob{50%{margin-top:-22px}}' +
'@media (prefers-reduced-motion:reduce){.fp-pres{animation:none}}' +
'.fp-prespick{position:absolute;z-index:3;transform:translate(-50%,-100%);margin-top:-48px;display:flex;flex-direction:column;padding:4px;border-radius:12px;background:var(--surface);border:1.5px solid var(--fp-pres,#7cc0f0);box-shadow:0 4px 14px rgba(0,0,0,.3);pointer-events:auto;animation:fpPresIn .2s ease-out}' +
'.fp-prespick button{display:flex;align-items:center;gap:6px;border:0;background:none;color:var(--fg);font:inherit;font-size:.78rem;font-weight:600;padding:7px 11px;border-radius:8px;cursor:pointer;white-space:nowrap}' +
'.fp-prespick button:active{background:color-mix(in srgb,var(--fp-pres,#7cc0f0) 18%,transparent)}' +
'.fp-prespick svg,.fp-prespick ha-icon{width:15px;height:15px;stroke:var(--fp-pres,#7cc0f0);--mdc-icon-size:15px;display:flex}' +
'.pres-chip{cursor:pointer}' +
'.fp-pin[hidden]{display:none}.fp-pin:active{transform:scale(.9)}' +
'.fp-pin.lit{border-color:rgba(var(--fp-glow),.95);box-shadow:0 0 0 1px rgba(var(--fp-glow),.6),0 2px 8px rgba(var(--fp-glow),.45)}' +
'.fp-pin .fp-ic{display:flex}.fp-pin ha-icon{--mdc-icon-size:18px;display:flex}.fp-pin .fp-ic svg{width:18px;height:18px;stroke:currentColor}' +
// corner badges: solid colour with the device's icon in the surface colour (white by day, dark at night)
'.fp-d{position:absolute;width:15px;height:15px;border-radius:50%;border:1.5px solid var(--surface);box-sizing:border-box;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,0,.25);opacity:0;transform:scale(.4);transition:opacity .25s,transform .25s}' +
'.fp-d svg{width:10px;height:10px;fill:none;stroke:var(--surface);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.fp-d .f{fill:var(--surface);stroke:none}' +
'.fp-d-fan{top:-6px;left:-6px;background:var(--fp-fan)}.fp-d-ac{top:-6px;right:-6px;background:var(--fp-ac)}.fp-d-media{bottom:-6px;left:-6px;background:var(--fp-media)}.fp-d-curtain{bottom:-6px;right:-6px;background:var(--fp-curtain)}.fp-d-play{bottom:-9px;left:50%;margin-left:-7.5px;background:var(--fp-play)}.fp-d-exh{top:-9px;left:50%;margin-left:-7.5px;background:var(--fp-exh,#1fa5d6)}' +
// exhaust fan: two rings contract into the icon, offset so the pull never stops
'.fp-d .fp-exh{position:absolute;left:-9.5px;top:-9.5px;width:31px;height:31px;overflow:visible;pointer-events:none;display:none}.fp-pin.run-exh .fp-exh{display:block}' +
'.fp-exh circle{fill:none;stroke:var(--fp-exh,#1fa5d6);stroke-width:1.5}.fp-exh .s{display:none;opacity:.6}' +
'.ricon.exh::before,.ricon.exh::after{content:"";position:absolute;inset:0;border-radius:50%;border:1.5px solid var(--fp-exh,#1fa5d6);opacity:0;pointer-events:none;animation:fccExh 2s ease-in infinite}' +
'.ricon.exh::after{animation-delay:1s}' +
'.row .ricon.exh{position:relative;overflow:hidden}.row:not(.on) .ricon.exh::before,.row:not(.on) .ricon.exh::after{display:none}.row.on .ricon.exh svg{stroke:var(--fp-exh,#1fa5d6);color:var(--fp-exh,#1fa5d6)}.row.on .ricon.exh{background:color-mix(in srgb,var(--fp-exh,#1fa5d6) 16%,transparent)}' +
'@keyframes fccExh{0%{opacity:0;transform:scale(1.15)}25%{opacity:.85}100%{opacity:0;transform:scale(.3)}}' +
'@media (prefers-reduced-motion:reduce){.ricon.exh::before{animation:none;opacity:.6;transform:scale(.7)}.ricon.exh::after{display:none}.fp-exh .a{display:none}.fp-exh .s{display:inline}}' +
'.fp-pin.run-fan .fp-d-fan,.fp-pin.run-ac .fp-d-ac,.fp-pin.run-media .fp-d-media,.fp-pin.run-curtain .fp-d-curtain,.fp-pin.run-play .fp-d-play,.fp-pin.run-exh .fp-d-exh{opacity:1;transform:none}' +
// running badges move their icon only (transform, no layout): fan spins, snowflake turns a sixth and rests, plug buzzes,
// curtains nearly close then draw open, play beats. The exhaust has its rings. Still on lite and with reduced motion.
'.fp-d-ac svg{width:11px;height:11px;flex:none}' +
'@keyframes fpdFan{to{transform:rotate(360deg)}}@keyframes fpdAc{0%,12%{transform:none}50%{transform:rotate(30deg) scale(.74)}88%,100%{transform:rotate(60deg)}}' +
'@keyframes fpdPlug{0%,48%,100%{transform:none}54%,66%,78%{transform:rotate(-13deg)}60%,72%,84%{transform:rotate(13deg)}}' +
'@keyframes fpdCurtain{0%,22%,100%{transform:none}50%,58%{transform:scaleX(1.75)}}@keyframes fpdPlay{0%,45%,100%{transform:none}12%{transform:scale(1.3)}24%{transform:scale(.96)}34%{transform:scale(1.16)}}' +
'.fp-pin.run-fan .fp-d-fan>svg{animation:fpdFan 1.5s linear infinite}.fp-pin.run-ac .fp-d-ac>svg{animation:fpdAc 3.6s ease-in-out infinite}' +
'.fp-pin.run-media .fp-d-media>svg{animation:fpdPlug 2.2s ease-in-out infinite}.fp-pin.run-play .fp-d-play>svg{animation:fpdPlay 1.4s ease-in-out infinite}' +
'.fp-pin.run-curtain .fp-d-curtain .f{transform-box:view-box;transform-origin:3px 4px;animation:fpdCurtain 4s ease-in-out infinite}.fp-pin.run-curtain .fp-d-curtain .f:last-child{transform-origin:21px 4px}' +
'.app.lite .fp-d>svg,.app.lite .fp-d .f{animation:none!important}@media (prefers-reduced-motion:reduce){.fp-d>svg,.fp-d .f{animation:none!important}}' +
'.area-cell .icon ha-icon{--mdc-icon-size:24px;color:var(--accent-strong);display:flex}.sheet-head .icon ha-icon{--mdc-icon-size:18px;color:var(--accent-strong);display:flex}' +
'.radialtrigger-hint{margin-top:10px;font-size:.72rem;color:var(--fg-dim);text-align:center}' +
'.area-section{margin-bottom:14px}' +
'.area-section:last-child{margin-bottom:0}' +
'.area-section-label{font-size:.68rem;font-weight:600;letter-spacing:.04em;color:var(--fg-dim);text-transform:uppercase;margin-bottom:4px}' +
'.row-line{display:grid;grid-template-columns:1fr 1fr;column-gap:12px;border-bottom:1px solid var(--line)}' +
'.row-line:last-child{border-bottom:none}' +
'.row-line.solo{grid-template-columns:1fr}' +
'.row-line .lock-tile{margin:2px 0 8px}' +
'.row-line .row{padding:6px 0;gap:8px;min-width:0;border-bottom:none}' +
'.row-line .row .rlabel{flex-direction:column;align-items:flex-start;gap:0}' +
'.row-line .row .rlabel span{max-width:100%;font-size:.66rem}' +
'.row-line .row .rlabel b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}' +
'.list-bar{position:sticky;top:0;z-index:2;padding:2px 0 6px;background:var(--surface-2)}' +
'.alloff{width:100%;display:flex;align-items:center;justify-content:center;gap:6px;padding:9px 4px;border-radius:999px;border:1px solid color-mix(in srgb,var(--alert) 40%,transparent);background:color-mix(in srgb,var(--alert) 10%,transparent);color:var(--alert);font:inherit;font-size:.78rem;font-weight:700;cursor:pointer}' +
'.alloff svg{width:15px;height:15px;stroke:currentColor}' +
'.alloff .n{font-family:var(--font-mono);font-weight:500;opacity:.8}' +
'.alloff.armed{background:var(--alert);color:#fff;border-color:var(--alert)}' +
'.row-section-label{font-size:.68rem;font-weight:600;letter-spacing:.04em;color:var(--fg-dim);text-transform:uppercase;margin:14px 2px 2px}' +
'.area-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px 6px;padding:6px 0 2px}' +
'.area-cell{display:flex;flex-direction:column;align-items:center;gap:7px;border:none;background:none;color:inherit;font:inherit;cursor:pointer;padding:2px 0;}' +
'.area-cell .icon{position:relative;width:54px;height:54px;border-radius:15px;background:color-mix(in srgb,var(--accent) 10%,transparent);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;}' +
'.area-cell .icon svg{width:24px;height:24px;stroke:var(--accent-strong);color:var(--accent-strong)}' +
'.area-cell.is-common .icon{border-color:color-mix(in srgb,var(--accent) 55%,transparent);background:color-mix(in srgb,var(--accent) 16%,transparent)}' +
'.area-cell .icon .livedot{position:absolute;top:-3px;right:-3px;width:12px;height:12px;border-radius:50%;background:var(--accent-strong);border:2px solid var(--surface-2);box-shadow:0 0 4px var(--accent-strong);}' +
'.area-cell .name{font-size:.74rem;font-weight:600;color:var(--fg);text-align:center;line-height:1.2;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'.area-cell:active .icon{transform:scale(0.92)}' +
'.visitorbar{flex:none;margin-top:auto}' +
'.visitorbtn{width:100%;display:flex;align-items:center;gap:13px;padding:14px 16px;border-radius:16px;border:1px solid var(--alert);background:linear-gradient(160deg, color-mix(in srgb,var(--alert) 20%,transparent) 0%, color-mix(in srgb,var(--alert) 8%,transparent) 100%);color:var(--fg);font:inherit;text-align:left;cursor:pointer;animation:visitorPulse 1.8s ease-in-out infinite;}' +
'@keyframes visitorPulse{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--alert) 35%,transparent)}50%{box-shadow:0 0 0 6px color-mix(in srgb,var(--alert) 0%,transparent)}}' +
'.visitorbtn .icon{flex:none;width:50px;height:50px;border-radius:14px;background:color-mix(in srgb,var(--alert) 22%,transparent);display:flex;align-items:center;justify-content:center}' +
'.visitorbtn .icon svg{width:26px;height:26px;stroke:var(--alert);color:var(--alert)}' +
'.visitorbtn .plabel{flex:1;min-width:0}' +
'.visitorbtn .plabel b{display:block;font-size:1.1rem;font-weight:600;color:var(--alert)}' +
'.visitorbtn .plabel span{display:block;font-size:.78rem;color:var(--fg-dim)}' +
'.visitorbtn .go{flex:none;font-size:.82rem;font-weight:600;color:var(--alert)}' +
'.rainfx{position:absolute;inset:0;z-index:40;pointer-events:none;overflow:hidden}.rainfx canvas,.rainmist{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.rainfx canvas{opacity:0;transition:opacity 1.4s ease}.rainfx canvas.on{opacity:var(--rain-k,1)}.rainmist{opacity:0;transition:opacity 1.4s;background:radial-gradient(120% 60% at 50% 0%,color-mix(in srgb,var(--info) 22%,transparent),transparent 70%),linear-gradient(to top,color-mix(in srgb,var(--info) 12%,transparent),transparent 30%)}.rainmist.on{opacity:var(--mist-k,1)}' +
'.scrim{position:absolute;inset:0;z-index:50;background:var(--scrim);opacity:0;pointer-events:none;transition:opacity .22s ease}' +
'.scrim.open{opacity:1;pointer-events:auto}' +
'.sheet{position:absolute;left:0;right:0;bottom:0;z-index:51;max-height:min(88%, 700px);display:flex;flex-direction:column;background:linear-gradient(180deg, var(--surface-2) 0%, var(--sheet-end) 100%);border:1px solid var(--line);border-bottom:none;border-radius:22px 22px 0 0;box-shadow:0 -20px 60px rgba(0,0,0,0.55);padding:10px 18px 16px;transform:translateY(100%);transition:transform .26s cubic-bezier(.2,.8,.2,1);}' +
'.scrim.open .sheet{transform:translateY(0)}' +
'.sheet.morphing,.sheet.morphing .sheet-body{overflow:hidden}' +
'@keyframes swapIn{from{opacity:0;transform:translateX(var(--dx))}to{opacity:1;transform:none}}' +
'.swap-fwd{--dx:32px;animation:swapIn .26s cubic-bezier(.2,.8,.2,1)}' +
'.swap-back{--dx:-32px;animation:swapIn .26s cubic-bezier(.2,.8,.2,1)}' +
'.sheet-grab{width:36px;height:4px;border-radius:99px;background:var(--line);margin:4px auto 10px}' +
'.sheet-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:4px}' +
'.sheet-head .icon{width:34px;height:34px;border-radius:10px;background:color-mix(in srgb,var(--accent) 14%,transparent);display:flex;align-items:center;justify-content:center;flex:none}' +
'.sheet-head .icon svg{width:18px;height:18px;stroke:var(--accent-strong);color:var(--accent-strong)}' +
'.sheet-titles{flex:1;min-width:0}' +
'.sheet-titles h3{font-size:1.1rem;color:var(--fg)}' +
'.sheet-titles p{margin:2px 0 0;font-size:.74rem;color:var(--fg-dim)}' +
'.sheet-close{flex:none;width:30px;height:30px;border-radius:50%;border:1px solid var(--line);background:transparent;color:var(--fg-dim);font-size:.9rem;line-height:1;cursor:pointer}' +
'.sheet-back{flex:none;width:30px;height:30px;border-radius:50%;border:1px solid var(--line);background:transparent;color:var(--fg-dim);font-size:1.3rem;line-height:1;cursor:pointer;margin-right:2px}' +
'.sheet-body{overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain;margin-top:8px;padding-bottom:4px}' +
'.embedwrap{position:relative;grid-column:1/-1;margin-bottom:10px}' +
'.sheet-embed{position:relative;border-radius:12px;overflow:hidden}' +
'.cam-spin{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}' +
'.cam-spin::before{content:"";position:relative;z-index:1;width:34px;height:34px;border-radius:50%;border:3px solid color-mix(in srgb,var(--accent-strong) 22%,transparent);border-top-color:var(--accent-strong);animation:camSpin .9s linear infinite}' +
'.cam-ph{position:absolute;inset:-24px;background-size:cover;background-position:center;filter:blur(16px) brightness(0.5)}' +
'@keyframes camSpin{to{transform:rotate(360deg)}}' +
'.talkbar{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:5;display:flex;gap:2px;padding:3px;border-radius:999px;background:rgba(20,16,12,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}' +
'.talk-opt{padding:6px 16px;border:none;border-radius:999px;background:transparent;color:rgba(255,255,255,.78);font:inherit;font-size:.78rem;font-weight:700;cursor:pointer;white-space:nowrap}' +
'.talk-opt.on{background:rgba(255,255,255,.9);color:#2a1f14}' +
'.occwrap{flex:none;position:relative}' +
'.occupancylist{position:relative;display:flex;flex-direction:column;gap:6px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;touch-action:pan-y;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 var(--ft,0px),#000 calc(100% - var(--fb,0px)),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 var(--ft,0px),#000 calc(100% - var(--fb,0px)),transparent 100%)}' +
'.occupancylist::-webkit-scrollbar{display:none}' +
'.occitem{flex:none;overflow:hidden}' +
'.occitem.enter{animation:occIn .34s cubic-bezier(.2,.8,.2,1)}' +
'.occitem.leaving{animation:occOut .28s ease forwards;pointer-events:none}' +
'@keyframes occIn{from{max-height:0;opacity:0;transform:translateY(-10px);margin-top:-6px;padding-top:0;padding-bottom:0;border-width:0}to{max-height:700px;opacity:1;transform:none;margin-top:0}}' +
'@keyframes occOut{from{max-height:700px;opacity:1}to{max-height:0;opacity:0;margin-top:-6px;padding-top:0;padding-bottom:0;border-width:0}}' +
'@media (prefers-reduced-motion:reduce){.occitem.enter,.occitem.leaving{animation-duration:.01s}}' +
'.app.measuring .occitem{max-height:none!important;margin-top:0!important}' +
// ---- perf: lite (see _perfLite). Only transform/opacity animate; nothing re-lays-out or repaints per frame ----
'.app.lite.settling{visibility:hidden}' +
// lite = no motion: nothing slides, fades or pulses (only the camera spinner turns)
'.app.lite *,.app.lite *::before,.app.lite *::after{transition:none!important}' +
'.app.lite .swap-fwd,.app.lite .swap-back,.app.lite .occitem.enter,.app.lite .fp-pres,.app.lite .fp-prespick{animation:none!important}' +
'.app.lite .occitem.leaving{animation:occOutL .01s forwards!important}' +
'.app.lite.pg-out-alerts .mapchipwrap,.app.lite.pg-in-alerts .mapchipwrap,.app.lite.pg-out-alerts .occwrap,.app.lite.pg-out-home .panelhead,.app.lite.pg-out-home .radialzone,.app.lite.pg-out-home .pgchipwrap,.app.lite.pg-in-alerts .occwrap,.app.lite.pg-in-home .panelhead,.app.lite.pg-in-home .radialzone,.app.lite.pg-in-home .pgchipwrap{animation:none!important}' +
'.app.lite .visitorbtn::after{animation:none!important;opacity:.55}' +
'.app.lite .fp-exh .a{display:none}.app.lite .fp-exh .s{display:inline}.app.lite .ricon.exh::before{animation:none!important;opacity:.6;transform:scale(.7)}' +
'.app.vfit{min-height:0}' +
'.app.lite .occitem.enter{animation:occInL .25s ease-out}' +
'.app.lite .occitem.leaving{animation:occOutL .2s ease forwards}' +
'@keyframes occInL{from{opacity:0;transform:translateY(-8px)}}@keyframes occOutL{to{opacity:0}}' +
'.app.lite .visitorbtn{animation:none;position:relative}' +
'.app.lite .visitorbtn::after{content:"";position:absolute;inset:-3px;border-radius:19px;border:2px solid var(--alert);opacity:0;pointer-events:none;animation:visitorRing 1.8s ease-out infinite}' +
'@keyframes visitorRing{0%{opacity:.7;transform:scale(1)}100%{opacity:0;transform:scale(1.05)}}' +
'.app.lite .fp-pres{animation:fpPresIn .3s ease-out}' +
'.app.lite .fp-pin{transition:transform .15s}' +
// the floor plan is one SVG paint layer: every glow fade repaints all of it, including the blurred cast shadow, so lite
// drops the blur (hard-edged shadow) and snaps the glow/dim/accent changes instead of fading them
'.app.lite .fp .f-cast{filter:none}' +
'.app.lite .fp-svg{shape-rendering:optimizeSpeed}' +
'.app.lite .fp .f-dim,.app.lite .fp .f-glow,.app.lite .fp .f-accent,.app.lite .fp .f-div,.app.lite .fp .f-hit{transition:none}' +
'.app.lite .ricon.exh::after{display:none}' +
'.app.lite .talkbar{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(20,16,12,.82)}' +
'.app.lite .cam-ph{filter:none;opacity:.5}' +
'.app.lite .occupancylist{-webkit-mask-image:none;mask-image:none}' +
'.app.measuring .occupancybtn{padding-top:10px!important;padding-bottom:10px!important;border-width:1px!important}' +
'.app.measuring .occcard .occupancybtn{border-left-width:0!important;border-right-width:0!important;border-bottom-width:0!important}' +
'.app.measuring .occitem.leaving{max-height:0!important;margin-top:-6px!important;padding-top:0!important;padding-bottom:0!important;border-width:0!important}' +
'.occcard{border-radius:14px;border:1px solid var(--line);background:var(--surface)}' +
'.occcard .occupancybtn{border:0;border-radius:0;background:none}' +
'.occcard .occupancybtn+.occupancybtn{border-top:1px solid var(--line)}' +
'.gatecard .gatebtn{background:color-mix(in srgb,var(--alert) 12%,var(--surface))}' +
'.occcam{position:relative;background:#000;border-top:1px solid var(--line)}' +
'.camexp{position:absolute;inset:0;z-index:3;width:100%;height:100%;border:0;padding:0;background:transparent;cursor:pointer}' +
'.camexp svg{position:absolute;right:8px;bottom:8px;width:26px;height:26px;padding:5px;box-sizing:border-box;border-radius:8px;background:rgba(0,0,0,.55);stroke:#fff;color:#fff}' +
'.occcam.shrunk{aspect-ratio:auto!important;height:var(--cam-h);--cam-fit:cover}' +
'.app.panel .occcam{aspect-ratio:auto!important;height:150px;--cam-fit:cover}' +
'.app.panel .occcam.shrunk{height:var(--cam-h)}' +
'.occmore{position:absolute;left:50%;bottom:2px;transform:translateX(-50%);padding:4px 14px;border-radius:999px;border:1px solid var(--line);background:color-mix(in srgb,var(--surface) 92%,#000);color:var(--fg);font:inherit;font-size:.74rem;font-weight:600;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.45)}' +
'.occupancybtn{width:100%;flex:none;display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--fg);font:inherit;text-align:left;cursor:pointer;}' +
'.occupancybtn .plabel{flex:1;min-width:0}' +
'.occupancybtn .plabel b{display:block;font-size:.88rem;font-weight:600}' +
'.occupancybtn .plabel span{display:block;font-size:.72rem;color:var(--fg-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'.gatebtn .plabel b{color:var(--alert)}' +
'.gatebtn .gclose{flex:none;font-size:.82rem;font-weight:600;color:var(--alert)}' +
'.occupancybtn .chev{flex:none;width:16px;height:16px;stroke:var(--fg-dim)}' +
'.app.panel .occupancybtn{gap:8px;padding:6px 12px}' +
'.app.panel .occupancybtn .plabel b{font-size:.8rem;line-height:1.25}' +
'.app.panel .occupancybtn .plabel span{font-size:.64rem;line-height:1.25}' +
'.app.panel.measuring .occupancybtn{padding-top:6px!important;padding-bottom:6px!important}' +
'.panelhead{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px}' +
'.pclock{font-family:var(--font-display);font-size:2.6rem;font-weight:600;line-height:1;letter-spacing:.01em;color:var(--fg);font-variant-numeric:tabular-nums}' +
'.pdate{font-size:.8rem;color:var(--fg-dim)}' +
'.people{display:flex;gap:8px;justify-content:center;margin-top:6px}' +
'.people:empty{display:none}' +
'.person{display:flex;align-items:center;gap:7px;padding:5px 12px 5px 6px;border-radius:999px;border:1px solid var(--line);background:var(--surface);font-size:.8rem;font-weight:600;color:var(--fg-dim)}' +
'.person .dot{width:9px;height:9px;border-radius:50%;background:var(--fg-dim)}' +
'.person.home{color:var(--fg)}' +
'.person.home .dot{background:var(--on);box-shadow:0 0 5px var(--on)}' +
'.app.panel{min-height:0;padding-block:var(--top-offset,22px) 8px;gap:6px}' +
'.app.panel .badges,.app.panel .occwrap{order:-1}' +
'.app.panel .panelhead{margin-top:auto;margin-bottom:8px}' +
'.app.measuring>*{margin-top:0!important}.app.measuring>.radialzone{margin-bottom:0!important;flex:none!important}' +
'.app.compact:not(.page-home) .quickactions{margin-top:auto}.app.compact:not(.page-home) .visitorbar{margin-top:0}' +
'.app.compact:not(.page-home) .radialzone,.app.compact .radialtrigger-hint,.app.panel.compact:not(.page-home) .panelhead{display:none}' +
'.app.compact.page-home .occwrap{display:none}' +
'.pgchipwrap{display:none;flex:none;position:relative;height:0;z-index:3}' +
'.pgchip{position:absolute;left:50%;top:0;transform:translateX(-50%);white-space:nowrap;padding:4px 16px;border-radius:999px;border:1px solid var(--line);background:color-mix(in srgb,var(--surface) 92%,#000);color:var(--fg);font:inherit;font-size:.74rem;font-weight:600;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.45)}' +
'.mapchipwrap{display:none;flex:none;justify-content:center}.app.compact:not(.page-home) .occwrap:not([hidden]) + .mapchipwrap{display:flex}' +
'.mapchip{padding:3px 14px;border-radius:999px;border:1px solid var(--line);background:color-mix(in srgb,var(--surface) 70%,transparent);color:var(--fg-dim);font:inherit;font-size:.72rem;font-weight:600;cursor:pointer}' +
'.app.pg-out-alerts .mapchipwrap{animation:pgOut .2s ease forwards}.app.pg-in-alerts .mapchipwrap{animation:pgIn .32s cubic-bezier(.2,.8,.2,1)}' +
'.app.compact.page-home .pgchipwrap{display:block}.app.panel .pgchipwrap{order:-1}' +
'@keyframes pgIn{from{opacity:0;transform:translateY(var(--pg-in,22px))}to{opacity:1;transform:none}}' +
'@keyframes pgOut{to{opacity:0;transform:translateY(var(--pg-out,-22px))}}' +
'.app.pg-out-alerts .occwrap,.app.pg-out-home .panelhead,.app.pg-out-home .radialzone,.app.pg-out-home .pgchipwrap{animation:pgOut .2s ease forwards}' +
'.app.pg-in-alerts .occwrap,.app.pg-in-home .panelhead,.app.pg-in-home .radialzone,.app.pg-in-home .pgchipwrap{animation:pgIn .32s cubic-bezier(.2,.8,.2,1)}' +
'.app.panel .radialzone{flex:none;margin-bottom:auto}' +
'.app.panel .radialtrigger{width:92px;height:92px}' +
'.app.panel .radialtrigger svg{width:26px;height:26px}' +
'.app.panel .radialtrigger-hint{display:none}' +
'.app.panel .badge{padding:6px 12px 6px 9px}' +
'.app.panel .qa-btn{padding:8px 6px;gap:3px}' +
'.app.panel .qa-btn .icon{width:30px;height:30px}' +
'.app.panel .row{padding:9px 2px}' +
'.app.panel .area-grid{grid-template-columns:repeat(5,1fr);gap:8px 4px;padding:2px 0}' +
'.app.panel .area-cell .icon{width:46px;height:46px}' +
'.app.panel .area-cell{gap:4px}' +
'.app.panel .sheet{max-height:100%;height:100%;border-radius:0}' +
'.app.panel .sheet-grab{display:none}' +
'.app.panel .sheet-head p{display:none}' +
'.app.panel .sheet-body{display:grid;grid-template-columns:1fr 1fr;column-gap:14px;align-content:start;grid-auto-rows:max-content}' +
'.app.panel .sheet-body>*{grid-column:1/-1}' +
'.app.panel .sheet-body>.row:not(.gate){grid-column:auto;min-width:0}' +
'.app.panel .sheet-body>.row .rlabel{flex-direction:column;align-items:flex-start;gap:0}' +
'.app.panel .sheet-body>.row .rlabel b{max-width:100%;overflow:hidden;text-overflow:ellipsis}' +
'.app.panel .sheet-body>.row .rlabel span{max-width:100%}' +
'.quickactions{flex:none;display:flex;gap:8px}' +
'.qa-btn{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 8px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--fg);font:inherit;cursor:pointer;touch-action:none;}' +
'.qa-btn .icon{width:34px;height:34px;border-radius:10px;background:color-mix(in srgb,var(--accent) 10%,transparent);display:flex;align-items:center;justify-content:center}' +
'.qa-btn .icon svg{width:18px;height:18px;stroke:var(--accent-strong);color:var(--accent-strong)}' +
'.qa-btn .lbl{font-size:.8rem;font-weight:600}' +
'.qa-btn .sub{font-size:.62rem;color:var(--fg-dim)}' +
'.qa-btn.on .icon{background:color-mix(in srgb,var(--accent) 30%,transparent)}' +
'.qa-btn.on .lbl{color:var(--accent-strong)}' +
'.qa-btn.armed{border-color:var(--alert);background:color-mix(in srgb,var(--alert) 12%,transparent)}' +
'.qa-btn.armed .sub{color:var(--alert);font-weight:600}' +
'.qa-btn.qa-alarm{border-color:color-mix(in srgb,var(--alert) 40%,transparent)}' +
'.qa-btn.qa-alarm .icon{background:color-mix(in srgb,var(--alert) 14%,transparent)}' +
'.qa-btn.qa-alarm .icon svg{stroke:var(--alert);color:var(--alert)}' +
'.qa-btn.qa-alarm.holding{background:color-mix(in srgb,var(--alert) 10%,transparent)}' +
'.note{font-size:.72rem;color:var(--fg-dim);background:color-mix(in srgb,var(--fg) 3%,transparent);border:1px dashed var(--line);border-radius:10px;padding:8px 10px;margin-bottom:8px}' +
'.row{display:flex;align-items:center;gap:10px;padding:7px 2px;border-bottom:1px solid var(--line);cursor:pointer}' +
'.row:last-child{border-bottom:none}' +
'.row .ricon{flex:none;width:26px;height:26px;border-radius:9px;background:color-mix(in srgb,var(--fg) 4%,transparent);display:flex;align-items:center;justify-content:center}' +
'.row .ricon svg{width:15px;height:15px;stroke:var(--fg-dim);color:var(--fg-dim)}' +
'.row.on .ricon{background:color-mix(in srgb,var(--accent) 18%,transparent)}' +
'.row.on .ricon svg{stroke:var(--accent-strong);color:var(--accent-strong)}' +
'.row .rlabel{flex:1;min-width:0;display:flex;align-items:baseline;gap:6px;overflow:hidden}' +
'.row .rlabel b{flex:none;white-space:nowrap;font-size:.85rem;font-weight:600;color:var(--fg)}' +
'.row .rlabel span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.7rem;color:var(--fg-dim)}' +
'.dev-bar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px}' +
'.dev-bar:not(.appl-bar)>.dev-tile{flex:1 1 calc((100% - (var(--dev-cols,3) - 1) * 8px) / var(--dev-cols,3))}' +
'.dev-tile{flex:1;min-width:0;display:flex;align-items:center;border-radius:14px;border:1px solid var(--line);background:var(--surface)}' +
'.dev-tile.on{background:color-mix(in srgb,var(--accent) 20%,transparent);border-color:var(--accent)}' +
'.dev-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;padding:8px 4px 8px 10px;border:none;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}' +
'.dev-main svg{width:20px;height:20px;stroke:var(--fg-dim);flex:none;color:var(--fg-dim)}' +
'.dev-tile.on .dev-main svg{stroke:var(--accent-strong);color:var(--accent-strong)}' +
'.dev-main .dl{min-width:0;display:flex;flex-direction:column}' +
'.dev-main b{font-size:.82rem;font-weight:700;color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'.dev-main .ds{font-size:.66rem;color:var(--fg-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'.appl-bar{flex-wrap:wrap}.appl-tile{flex:1 1 calc(50% - 4px)}.appl-tile .dev-main{padding:9px 10px}' +
'.dev-tile.on .ds{color:var(--accent-strong)}' +
'.lock-tile.unlk{background:color-mix(in srgb,var(--alert) 18%,transparent);border-color:var(--alert)}.lock-tile.unlk .dev-main svg,.lock-tile.unlk .ds{stroke:var(--alert);color:var(--alert)}.lock-tile .dev-main svg{stroke:var(--on);color:var(--on)}.lock-tile.unlk .dev-main svg{stroke:var(--alert);color:var(--alert)}.lock-tile.unk .ds{color:var(--alert)}.lock-btn{flex:none;align-self:center;margin:0 6px;padding:6px 14px;border-radius:999px;border:none;background:var(--alert);color:#fff;font:inherit;font-size:.76rem;font-weight:700;cursor:pointer}.lock-btn[hidden]{display:none}.lk-head{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;border:1px solid var(--line);background:var(--surface)}.lk-head.unlk{background:color-mix(in srgb,var(--alert) 18%,transparent);border-color:var(--alert)}.lk-head b{flex:1;font-size:.9rem}.lk-ico svg{width:22px;height:22px;stroke:var(--on);color:var(--on)}.lk-head.unlk .lk-ico svg{stroke:var(--alert);color:var(--alert)}.lk-row{display:flex;justify-content:space-between;gap:10px;padding:10px 4px;border-bottom:1px solid var(--line);font-size:.84rem}.lk-row small{display:flex;gap:8px;color:var(--fg-dim);font-size:.74rem;font-variant-numeric:tabular-nums;white-space:nowrap}.lk-d{min-width:4.6em;text-align:right}.lk-t{min-width:5em;text-align:right}.lk-row.alarm{color:var(--alert)}.lock-tile .ds:empty{display:none}' +
'.dev-more{flex:none;width:34px;align-self:stretch;border:none;border-left:1px solid var(--line);background:none;color:var(--fg-dim);font:inherit;font-size:1.1rem;cursor:pointer;border-radius:0 14px 14px 0}' +
'.master-toggle.curtain-tile .n{font-family:inherit;font-weight:600}' +
'.master-toggle.curtain-tile{padding:0;gap:0;overflow:hidden}' +
'.curtain-tile .cmain{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:5px;padding:9px 4px;border:none;background:none;color:inherit;font:inherit;cursor:pointer}' +
'.curtain-tile .cmain svg{width:15px;height:15px;stroke:currentColor;flex:none}' +
'.curtain-tile .dev-more{width:30px;border-radius:0;color:inherit;border-left-color:color-mix(in srgb,var(--accent) 30%,transparent)}' +
'.cw{margin-top:12px}.cw:first-child{margin-top:4px}.cw-top{display:flex;justify-content:space-between;align-items:baseline;margin:0 2px 6px;font-size:.86rem}.cw-top b{font-weight:600;color:var(--fg)}.cw-top span{font-size:.76rem;color:var(--fg-dim);font-variant-numeric:tabular-nums}' +
'.cw-win{position:relative;height:118px;border-radius:12px;overflow:hidden;border:1px solid var(--line);cursor:grab;touch-action:pan-y;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;background:linear-gradient(180deg,#a9cde6 0%,#d8e8ee 62%,#a9bd8e 63%,#8fa878 100%)}.cw-win.night{background:linear-gradient(180deg,#16202f 0%,#26354a 62%,#1b2620 63%,#141c17 100%)}' +
'.cw-win::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(33.3% - 2px),var(--fr) 0,var(--fr) calc(33.3% + 2px),transparent 0,transparent calc(66.6% - 2px),var(--fr) 0,var(--fr) calc(66.6% + 2px),transparent 0);--fr:rgba(255,255,255,.75)}.cw-win.night::before{--fr:rgba(255,255,255,.13)}' +
'.cw-win::after{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:color-mix(in srgb,var(--accent) 60%,#4a3a26);z-index:3}' +
'.cf{position:absolute;top:4px;bottom:0;--c:#b89f78;background-color:var(--c);background-image:linear-gradient(90deg,rgba(0,0,0,.24),rgba(255,255,255,.2) 45%,rgba(0,0,0,.06) 75%,rgba(0,0,0,.24));background-size:calc(100% / var(--n)) 100%;box-shadow:0 0 10px rgba(0,0,0,.28);transition:width .35s cubic-bezier(.2,.8,.2,1)}.cf.l{left:0}.cf.r{right:0}.cw-win.drag .cf{transition:none}' +
'.cf.sheer{--c:rgba(255,255,255,.66);background-image:linear-gradient(90deg,rgba(90,100,110,.2),rgba(255,255,255,.35) 50%,rgba(90,100,110,.2));box-shadow:0 0 6px rgba(0,0,0,.12)}.night .cf{--c:#8d7857}.night .cf.sheer{--c:rgba(205,210,220,.36)}' +
'.cf i{position:absolute;top:50%;width:5px;height:34px;margin-top:-17px;border-radius:3px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.45)}.cf.l i{right:5px}.cf.r i{left:5px}' +
'.cw-wins{display:flex;border-radius:12px}.cw-wins .cw-win{flex:1;min-width:0}.cw-wins.two{gap:38px;background:color-mix(in srgb,var(--fg) 9%,transparent)}.two .cw-win:first-child{border-radius:12px 0 0 12px}.two .cw-win:last-child{border-radius:0 12px 12px 0}.two .cw-win::before{background:linear-gradient(90deg,transparent calc(50% - 2px),var(--fr) 0,var(--fr) calc(50% + 2px),transparent 0)}' +
'.cw-win.off{cursor:default;opacity:.45;filter:grayscale(1)}.cw-win.off .cf i{display:none}.cw-win:focus{outline:none}.cw-win:focus-visible{outline:2px solid var(--accent);outline-offset:2px}' +
'.cw-hint{margin:10px 0 0;text-align:center;font-size:.72rem;color:var(--fg-dim)}.cw-acts{display:flex;gap:8px;margin-top:12px}.cw-acts button{flex:1;padding:12px;border-radius:999px;font:inherit;font-size:.9rem;font-weight:700;cursor:pointer;border:1px solid var(--accent);background:color-mix(in srgb,var(--accent) 20%,transparent);color:var(--accent-strong)}.cw-acts button:active{transform:scale(.98)}' +
'.vm-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}.vm{min-width:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 4px 13px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--fg-dim);font:inherit;cursor:pointer}.vm svg{height:26px;stroke:currentColor}.vm b{font-size:.86rem;font-weight:600;color:var(--fg)}' +
'.vm.on{background:color-mix(in srgb,var(--accent) 20%,transparent);border-color:var(--accent);color:var(--accent-strong)}.vm.on b{color:var(--accent-strong);font-weight:700}.vm.pend{border-style:dashed}.vm:disabled{opacity:.45;cursor:default}.vm:not(:disabled):active{transform:scale(.97)}' +
'.vm-note{margin:8px 0 0;text-align:center;font-size:.74rem;color:var(--fg-dim)}.vm-alert{color:var(--alert)}.vm-acts{display:flex;gap:8px;margin-top:14px}.vm-acts button{padding:13px;border-radius:999px;font:inherit;font-size:.92rem;font-weight:700;cursor:pointer}.vm-go{flex:2;border:1px solid var(--accent);background:var(--accent);color:var(--surface)}.vm-dock{flex:1;border:1px solid var(--line);background:none;color:var(--fg)}.vm-acts button:disabled{opacity:.4;cursor:default}.sheet-more{font-size:1.05rem}' +
'.dv.gone{opacity:.45;pointer-events:none}.dv button{touch-action:manipulation}.dv .dim{opacity:.4}.dv-off{opacity:.4;pointer-events:none}.dv-row{margin-top:14px}.vm-go.off{background:none;color:var(--accent-strong)}' +
'.dv-temp{display:flex;align-items:center;justify-content:center;gap:26px;margin:14px 0 18px}.dv-temp button{width:54px;height:54px;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--fg);font:inherit;font-size:1.7rem;font-weight:300;line-height:1;cursor:pointer}.dv-temp button:active{transform:scale(.94)}' +
'.dv-temp div{min-width:140px;text-align:center;font-variant-numeric:tabular-nums;color:var(--fg);font-size:3.5rem;font-weight:300;line-height:1;letter-spacing:-.03em}.dv-temp sup{font-size:1.4rem;vertical-align:top;position:relative;top:.3em;letter-spacing:0}' +
'.dv-h{display:flex;justify-content:space-between;align-items:baseline;margin:16px 2px 7px;font-size:.86rem}.dv-h b{font-weight:600;color:var(--fg)}.dv-h span{font-size:.76rem;color:var(--fg-dim);font-variant-numeric:tabular-nums}.dv-st{display:flex;gap:8px}' +
'.dv-auto{flex:none;width:70px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--fg);font:inherit;font-size:.84rem;font-weight:600;cursor:pointer}.dv-auto.on{background:color-mix(in srgb,var(--accent) 20%,transparent);border-color:var(--accent);color:var(--accent-strong)}' +
'.dv-steps{flex:1;height:54px;display:flex;align-items:flex-end;gap:5px;padding:8px 10px;border-radius:12px;border:1px solid var(--line);background:var(--surface)}.dv-steps i{flex:1;border-radius:4px;background:color-mix(in srgb,var(--fg) 13%,transparent)}.dv-steps i.on{background:var(--accent)}' +
'.dv [data-bar]{cursor:pointer;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}.dv-bar{position:relative;height:66px;border-radius:14px;border:1px solid var(--line);overflow:hidden;background:color-mix(in srgb,var(--fg) 9%,transparent)}.dv-bar.s{height:46px}.dv-bar .fi{position:absolute;inset:0 auto 0 0}' +
'.dv-bar .kn{position:absolute;top:50%;width:5px;height:28px;margin:-14px 0 0 -11px;border-radius:3px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.45)}.dv-bar.ct{background:linear-gradient(90deg,#ffb35c,#ffe3bd 45%,#f6f7ff 70%,#cfe0ff) border-box}.dv-bar.ct .kn{margin-left:-3px;outline:1px solid rgba(0,0,0,.18)}' +
'.dv-fan{display:flex;justify-content:center;margin:6px 0 2px}.dv-fan button{border:none;background:none;padding:0;cursor:pointer;color:var(--accent)}.dv-fan svg{width:132px;height:132px;display:block}.dv-fan .bl{transform-origin:60px 60px;animation:dvSpin 1s linear infinite}.dv-fan .off .bl{animation:none;opacity:.4}@keyframes dvSpin{to{transform:rotate(360deg)}}.app.lite .dv-fan .bl{animation:none}@media (prefers-reduced-motion:reduce){.dv-fan .bl{animation:none}}' +
'.dv-np{text-align:center;margin:12px 0 2px;min-width:0}.dv-np b{display:block;font-size:1.08rem;color:var(--fg);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dv-np span{display:block;min-height:1.2em;font-size:.8rem;color:var(--fg-dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
'.dv-tr{display:flex;justify-content:center;align-items:center;gap:26px;margin:14px 0 4px}.dv-tr button{width:50px;height:50px;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--fg);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}.dv-tr svg{width:22px;height:22px;fill:currentColor}.dv-tr .pl{width:66px;height:66px;background:var(--accent);border-color:var(--accent);color:var(--surface)}.dv-tr .pl svg{width:28px;height:28px}' +
'.dv-rc{display:flex;align-items:center;justify-content:space-between;margin:12px 8px 14px}.dv-rc svg{stroke:currentColor;width:24px;height:24px}.dv-rc button{color:var(--fg);cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center}.dv-rc button:active,.dv-vol button:active{opacity:.55}.dv-rc .sd{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:.74rem;color:var(--fg-dim)}.dv-rc .rb{width:52px;height:52px;border-radius:50%;border:1px solid var(--line);background:var(--surface)}.dv-rc .rb svg{width:21px;height:21px}' +
'.dv-rc .pad{position:relative;width:172px;height:172px;border-radius:50%;border:1px solid var(--line);background:var(--surface)}.pad button{position:absolute;border:none;background:none}.pad .u,.pad .d{left:46px;width:80px;height:50px}.pad .l,.pad .r{top:46px;height:80px;width:50px}.pad .u{top:0}.pad .d{bottom:0}.pad .l{left:0}.pad .r{right:0}.dv-rc .pad .ok{left:50px;top:50px;width:70px;height:70px;border-radius:50%;background:color-mix(in srgb,var(--accent) 20%,transparent);border:1px solid var(--accent);color:var(--accent-strong);font:inherit;font-weight:700}' +
'.dv-vol{display:flex;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:999px;background:var(--surface);font-size:.86rem;color:var(--fg-dim)}.dv-vol b{color:var(--fg);font-size:1rem;margin-left:4px;font-variant-numeric:tabular-nums}.dv-vol button{width:84px;height:48px;border:none;background:none;color:var(--fg);font:inherit;font-size:1.5rem;font-weight:300;cursor:pointer}.dv-tvoff{margin:26px 0 30px}' +
'.row ha-switch{flex:none}' +
'.row.gate{cursor:pointer}' +
'.cgroup{grid-column:1/-1}' +
'.cg-head .rlabel{flex:1;min-width:0}' +
'.cg-head .cs{display:block;font-size:.72rem;color:var(--fg-dim)}' +
'.cg-chev{flex:none;width:18px;height:18px;stroke:var(--fg-dim);transition:transform .2s}' +
'.cgroup.open .cg-chev{transform:rotate(180deg)}' +
'.row.gate[data-nonav]{cursor:default}' +
'.gate-keep{display:none;flex:none;align-items:center;margin-right:8px;padding:7px 14px;border-radius:999px;border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);background:transparent;color:var(--accent-strong);font:inherit;font-size:.8rem;font-weight:700;cursor:pointer}' +
'.row.gate.armed .gate-keep{display:flex}' +
'.gate-keep:active{opacity:.8;transform:scale(0.96)}' +
'.row.gate.armed .gate-btn{background:color-mix(in srgb,var(--alert) 22%,transparent);border-color:var(--alert);color:var(--alert)}' +
'.gate-btn{flex:none;display:flex;align-items:center;gap:5px;padding:7px 14px;border-radius:999px;border:1px solid var(--accent);background:color-mix(in srgb,var(--accent) 28%,transparent);color:var(--accent-strong);font:inherit;font-size:.8rem;font-weight:700;cursor:pointer}' +
'.gate-btn svg{width:15px;height:15px;stroke:currentColor;flex:none}' +
'.gate-btn:active{opacity:.8;transform:scale(0.96)}' +
'.row.gate.on .gate-btn{background:color-mix(in srgb,var(--alert) 22%,transparent);border-color:var(--alert);color:var(--alert)}' +
'.gate-wrap{container-type:inline-size;margin:2px 0 12px}' +
'.row.gate-card{--gc-gate:#2e2b29;--gc-slat:#55504b;--gc-frame:#f5f3ef;--gc-post:#d6cdbf;--gc-cap:#fff;--gc-sky1:#dfe7ea;--gc-sky2:#f3ede1;--gc-pave:#c9c2b6;--gc-house:#e9dfcd;--gc-roof:#9b7653;--gc-lamp:#fff3d6;display:grid;grid-template-columns:clamp(96px,34cqw,132px) minmax(0,1fr);gap:14px;align-items:stretch;padding:12px;border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);border-radius:18px;background:var(--surface)}' +
'.row.gate-card:last-child{border-bottom:1px solid color-mix(in srgb,var(--accent) 40%,transparent)}' +
'.row.gate-card.night{--gc-gate:#1c1a19;--gc-slat:#4a4541;--gc-frame:#a6a199;--gc-post:#4a443e;--gc-cap:#6e665d;--gc-sky1:#171c26;--gc-sky2:#2c2a2c;--gc-pave:#2b2723;--gc-house:#3a332b;--gc-roof:#241d17;--gc-lamp:#ffce85}' +
'.row.gate-card.on,.row.gate-card.on:last-child{border-color:var(--alert)}' +
'.gc-scene{position:relative;overflow:hidden;height:112px;border-radius:11px;background:linear-gradient(var(--gc-sky1),var(--gc-sky2) 78%)}' +
'.gc-scene i{position:absolute;display:block}' +
'.gc-ground{left:0;right:0;bottom:0;height:14%;background:var(--gc-pave)}' +
'.gc-house{left:27%;right:27%;bottom:14%;height:44%;background:var(--gc-house)}' +
'.gc-house::before{content:"";position:absolute;left:-7%;right:-7%;top:-8px;height:9px;background:var(--gc-roof);border-radius:2px}' +
'.gc-house::after{content:"";position:absolute;left:16%;right:16%;bottom:0;height:62%;background:var(--gc-lamp);opacity:.6}' +
'.gc-post{bottom:10%;width:7%;height:71%;background:var(--gc-post);border-top:5px solid var(--gc-cap);box-sizing:border-box}' +
'.gc-post.l{right:90.5%}.gc-post.r{left:90.5%}' +
'.gc-scene .gc-leaf{bottom:11%;height:62%;width:40.5%;display:flex}' +
'.gc-leaf.l{left:9.5%}.gc-leaf.r{right:9.5%}' +
'.gc-leaf u{flex:1;box-sizing:border-box;border:1.5px solid var(--gc-frame);background:repeating-linear-gradient(var(--gc-gate) 0 7px,var(--gc-slat) 7px 8.5px)}' +
'.gc-leaf u:first-child{transform-origin:left}.gc-leaf u:last-child{transform-origin:right}' +
'.gate-card.on .gc-leaf{width:9%}.gate-card.on .gc-leaf u:first-child{transform:skewY(16deg)}.gate-card.on .gc-leaf u:last-child{transform:skewY(-16deg)}' +
'.gc-info{display:flex;flex-direction:column;justify-content:space-between;min-width:0}' +
'.sheet-body .gate-card .rlabel{flex:none;flex-direction:column;align-items:flex-start;gap:5px}' +
'.sheet-body .gate-card .rlabel b{font-family:var(--font-display);font-size:1.3rem;line-height:1.2}' +
'.sheet-body .gate-card .rlabel .gs{box-sizing:border-box;max-width:100%;font-size:.8rem;line-height:1.4;position:relative;padding-left:14px}' +
'.gate-card .gs::before{content:"";position:absolute;left:0;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--on)}' +
'.sheet-body .gate-card.on .rlabel .gs{color:var(--alert);font-weight:600}.gate-card.on .gs::before{background:var(--alert)}.gate-card.gone .gs::before{background:var(--fg-dim)}' +
'.gc-acts{display:flex;gap:8px}' +
'.gate-card .gc-acts button{flex:1 1 0;justify-content:center;margin:0;padding:11px 4px;font-size:.86rem;white-space:nowrap}' +
'.gate-bell{display:flex;align-items:center;gap:5px;border-radius:999px;border:1px solid color-mix(in srgb,var(--info) 45%,transparent);background:color-mix(in srgb,var(--info) 14%,transparent);color:var(--info);font:inherit;font-weight:700;cursor:pointer}' +
'.gate-bell svg{width:17px;height:17px;flex:none;stroke:currentColor;color:inherit}' +
'.gate-bell:active{opacity:.8;transform:scale(0.96)}' +
'.row.gate-card.armed .gate-btn,.row.gate-card.on .gate-btn{background:var(--alert);border-color:var(--alert);color:var(--surface)}' +
'.row.gate-card.armed[data-keepopen] .gate-bell{display:none}' +
'.gate-card .gate-btn:disabled{opacity:.55;cursor:default;transform:none}' +
'@container (min-width:560px){.row.gate-card{max-width:620px;box-sizing:border-box;grid-template-columns:200px minmax(0,1fr)}.gate-card .gc-acts .gate-bell,.gate-card .gc-acts .gate-keep{flex:0 0 120px}}' +
'.master-bar{display:flex;gap:6px;margin-bottom:8px}' +
'.master-toggle{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:5px;padding:9px 4px;border-radius:999px;border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);background:color-mix(in srgb,var(--accent) 8%,transparent);color:var(--accent-strong);font:inherit;font-size:.74rem;font-weight:700;white-space:nowrap;cursor:pointer}' +
'.master-toggle svg{width:15px;height:15px;stroke:currentColor;flex:none}' +
'.master-toggle .n{font-family:var(--font-mono);font-weight:500;color:var(--fg-dim)}' +
'.master-toggle.on{background:color-mix(in srgb,var(--accent) 30%,transparent);border-color:var(--accent)}' +
'.master-toggle.on .n{color:var(--fg)}' +
'.master-toggle:active{opacity:.85}' +
'.cam-bar{display:flex;flex-wrap:wrap;gap:14px;margin-top:4px;padding:10px 2px 0;border-top:1px solid var(--line)}' +
'.cam-btn{display:flex;flex-direction:column;align-items:center;gap:6px;width:72px;border:none;background:none;color:inherit;font:inherit;cursor:pointer;padding:0}' +
'.cam-btn .circle{width:48px;height:48px;border-radius:50%;background:color-mix(in srgb,var(--info) 16%,transparent);border:1px solid color-mix(in srgb,var(--info) 45%,transparent);display:flex;align-items:center;justify-content:center}' +
'.cam-btn .circle svg{width:22px;height:22px;stroke:var(--info);color:var(--info)}' +
'.cam-btn .l{font-size:.68rem;font-weight:600;color:var(--fg-dim);text-align:center;line-height:1.2}' +
'.cam-btn:active .circle{transform:scale(0.92)}' +
'.chevtxt{flex:none;color:var(--fg-dim);font-size:1.1rem}' +
'.statuschip{flex:none;padding:4px 10px;border-radius:999px;font-size:.74rem;font-weight:600;background:color-mix(in srgb,var(--fg) 8%,transparent);color:var(--fg-dim);border:1px solid var(--line)}' +
'.statuschip.on{background:color-mix(in srgb,var(--accent) 22%,transparent);color:var(--accent-strong);border-color:var(--accent)}' +
// ha-switch is a Web Awesome component (shadow parts base/control/thumb,
// checked state exposed as a CSS custom state, not an attribute) — themed
// via ::part() + :state(checked) rather than guessed custom properties.
'ha-switch::part(control){background:color-mix(in srgb,var(--fg) 10%,transparent);border:1px solid var(--line)}' +
'ha-switch::part(thumb){background:var(--fg-dim);border-color:var(--surface-2)}' +
'ha-switch:state(checked)::part(control){background:color-mix(in srgb,var(--accent) 30%,transparent);border-color:var(--accent)}' +
'ha-switch:state(checked)::part(thumb){background:var(--accent-strong);border-color:var(--accent)}' +
'</style>' +
'<div class="app' + ((this._config || {}).layout === "panel" ? " panel" : "") + '">' +
'<div class="panelhead" id="panelHead" hidden><div class="pclock" id="pClock"></div><div class="pdate" id="pDate"></div><div class="people" id="pPeople"></div></div>' +
'<div class="badges" id="badges"></div>' +
'<div class="badges" id="presChips"></div>' +
'<div class="pgchipwrap"><button class="pgchip" id="pgChip"></button></div>' +
'<div class="occwrap" id="occWrap" hidden><div class="occupancylist" id="occupancyList"></div><button class="occmore" id="occMore" hidden></button></div>' +
'<div class="mapchipwrap"><button class="mapchip" id="mapChip"></button></div>' +
'<div class="radialzone"><button class="radialtrigger" id="radialTrigger"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg><span>' + this._t("area_btn") + '</span></button><div class="fp"><div class="fp-map" id="fpMap"></div><button class="fp-all" id="fpAll">' + this._t("all_areas") + '</button></div></div>' +
'<p class="radialtrigger-hint">' + this._t("hint_pick") + '</p>' +
'<div class="quickactions">' +
'<button class="qa-btn" id="powerBtn" hidden><span class="icon"></span><span class="lbl">' + this._t("power") + '</span><span class="sub"></span></button>' +
'<button class="qa-btn" id="sleepBtn" hidden><span class="icon"></span><span class="lbl">' + this._t("sleep") + '</span><span class="sub">' + this._t("tap_toggle") + '</span></button>' +
'<button class="qa-btn qa-alarm" id="alarmBtn"><span class="icon"></span><span class="lbl">' + this._t("security") + '</span><span class="sub">' + this._t("hold_open") + '</span></button>' +
'</div>' +
'<div class="visitorbar" id="visitorBar" hidden><button class="visitorbtn" id="visitorBtn"><span class="icon"></span><span class="plabel"><b>' + this._t("visitor_bar") + '</b><span>' + this._t("visitor_tap") + '</span></span><span class="go">' + this._t("view") + '</span></button></div>' +
'<div class="rainfx" id="rainFx" hidden><div class="rainmist" id="rainMist"></div><canvas id="rainCv"></canvas></div>' +
'<div class="scrim" id="scrim"><div class="sheet" id="sheet" role="dialog" aria-modal="true"><div class="sheet-grab"></div><div class="sheet-head"><button class="sheet-back" id="sheetBack" aria-label="' + this._t("back") + '" hidden>‹</button><div class="icon" id="sheetIcon"></div><div class="sheet-titles"><h3 id="sheetTitle"></h3><p id="sheetSub"></p></div><button class="sheet-close sheet-more" id="sheetMore" aria-label="' + this._t("details") + '" hidden>⋯</button><button class="sheet-close" id="sheetClose" aria-label="' + this._t("close") + '">✕</button></div><div class="sheet-body" id="sheetBody"></div></div></div>' +
'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
'<g id="i-car" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16l1.5-5.5A2 2 0 0 1 6.4 9h11.2a2 2 0 0 1 1.9 1.5L21 16"/><path d="M3 16h18v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><circle cx="7.5" cy="16" r="1.1"/><circle cx="16.5" cy="16" r="1.1"/></g>' +
'<g id="i-lock" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r=".9" fill="currentColor" stroke="none"/></g>' +
'<g id="i-unlock" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7"/><circle cx="12" cy="15.5" r=".9" fill="currentColor" stroke="none"/></g>' +
'<g id="i-door" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="12" height="18" rx="1"/><circle cx="13.3" cy="12" r=".9" fill="currentColor" stroke="none"/><path d="M17 21h3M5 21h3M5 3h12"/></g>' +
'<g id="i-sofa" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="7" width="12" height="6" rx="2"/><path d="M3 12v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5"/><path d="M3 15h18"/><path d="M5 18v2M19 18v2"/></g>' +
'<g id="i-stove" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="1.5"/><circle cx="8.5" cy="10" r="1.6"/><circle cx="15.5" cy="10" r="1.6"/><path d="M7 16h10"/></g>' +
'<g id="i-cabinet" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18"/><circle cx="9.3" cy="12" r=".6" fill="currentColor" stroke="none"/><circle cx="14.7" cy="12" r=".6" fill="currentColor" stroke="none"/></g>' +
'<g id="i-table" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="4" rx="1"/><path d="M6 11v8M18 11v8"/></g>' +
'<g id="i-bed" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 19v2M21 19v2"/><rect x="5" y="11" width="6" height="4" rx="1"/><path d="M11 13h10"/></g>' +
'<g id="i-bell" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a5 5 0 0 0-5 5v3l-1.5 3h13L17 11V8a5 5 0 0 0-5-5z"/><path d="M10 18a2 2 0 0 0 4 0"/></g>' +
'<g id="i-book" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-1v13c3-1 6-.5 8 1 2-1.5 5-2 8-1V4c-3-1-6-.5-8 1z"/><path d="M12 5v13"/></g>' +
'<g id="i-path" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18"/><path d="M3 12l4-4M3 12l4 4"/><path d="M21 12l-4-4M21 12l-4 4"/></g>' +
'<g id="i-frame" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M8 14l2.5-3 2 2.2L16 9.5l2 3.5"/></g>' +
'<g id="i-balcony" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h16"/><path d="M4 9v10M20 9v10"/><path d="M7 12v7M10.3 12v7M13.7 12v7M17 12v7"/></g>' +
'<g id="i-bulb" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.2 11.1c.4.3.7.8.7 1.3V16h5v-.6c0-.5.3-1 .7-1.3A6 6 0 0 0 12 3z"/></g>' +
'<g id="i-curtain" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3.5h20"/><path fill="currentColor" stroke="none" d="M3 4h5c0 5-1 9-2.2 11.5l.6 5H3z"/><path fill="currentColor" stroke="none" d="M21 4h-5c0 5 1 9 2.2 11.5l-.6 5H21z"/></g>' +
'<g id="i-balcony-door" fill="currentColor" stroke="none"><path d="M4 1h16v2H4z"/><path d="M4 3l5 1.6v6.9H4zM20 3l-5 1.6v6.9h5z"/><path opacity=".5" d="M4.3 13.7H9v7.1H4.3zM15 13.7h4.7v7.1H15z"/><path opacity=".18" d="M9 13.7h6v7.1H9z"/><path d="M1.5 11.5h21v2.2h-21zM1.5 20.8h21V23h-21z"/><path d="M1.5 13h1.8v8.5H1.5zM20.7 13h1.8v8.5h-1.8z"/></g>' +
'<g id="i-balcony-plant" fill="currentColor" stroke="none"><path d="M11 11.5V8.3C7.5 8.3 5.5 6 5.5 2.7 9 2.7 11 4.2 12 6.2 13 3.7 15 1.7 18.5 1.7c0 4-2 6.5-5.5 6.5v3.3z"/><path d="M1.5 11.5h21v2.2h-21zM1.5 20.8h21V23h-21z"/><path d="M1.5 13h1.8v8.5H1.5zM20.7 13h1.8v8.5h-1.8z"/><path d="M8.5 15.2h2L7 19.3H5zM12.7 15.2h2L11.2 19.3h-2z"/></g>' +
'<g id="i-ac" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path transform="rotate(0 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(60 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(120 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(180 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(240 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/><path transform="rotate(300 12 12)" d="M12 12V2M10 4.2L12 6.2l2-2"/></g>' +
'<g id="i-gate" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V7l9-4 9 4v14"/><path d="M3 21h18"/><path d="M9 21v-7h6v7"/></g>' +
'<g id="i-shield" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/></g>' +
'<g id="i-vacuum" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7"/><circle cx="12" cy="13" r="2"/><path d="M12 6V3"/></g>' +
'<g id="i-exhaust" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 10h6.5M16 10h6.5" stroke-width="2.4"/><path d="M12 22c-2.2-2.2 2.2-3.8 0-6S14.2 12 12 10V3M8 7l4-4 4 4"/><path d="M4.5 22c-1.6-1.8 1.6-3 0-5M19.5 22c-1.6-1.8 1.6-3 0-5"/></g>' +
'<g id="i-fan" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path fill="currentColor" stroke="none" transform="rotate(0 12 12)" d="M12 12C9 9.8 8 4 11.4 2.4 15 2 15.6 8 12 12z"/><path fill="currentColor" stroke="none" transform="rotate(120 12 12)" d="M12 12C9 9.8 8 4 11.4 2.4 15 2 15.6 8 12 12z"/><path fill="currentColor" stroke="none" transform="rotate(240 12 12)" d="M12 12C9 9.8 8 4 11.4 2.4 15 2 15.6 8 12 12z"/><circle fill="currentColor" stroke="none" cx="12" cy="12" r="2.6"/></g>' +
'<g id="i-tree" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-6"/><path d="M12 15c-4 0-6-2.5-6-5.5S8.5 4 12 3c3.5 1 6 3.5 6 6.5S16 15 12 15z"/></g>' +
'<g id="i-tv" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></g>' +
'<g id="i-heater" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="15" rx="4"/><path d="M12 6.5c1.5 1.9 2.4 3.1 2.4 4.4a2.4 2.4 0 0 1-4.8 0c0-1.3.9-2.5 2.4-4.4z"/><path d="M9 17.5V21.5M15 17.5V21.5"/></g>' +
'<g id="i-drop" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3.5 4.5 6 7.4 6 10.5a6 6 0 0 1-12 0C6 10.4 8.5 7.5 12 3z"/></g>' +
'<g id="i-power" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></g>' +
'<g id="i-wx-sun" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"/></g>' +
'<g id="i-wx-cloud" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18.5a4.2 4.2 0 0 1-.3-8.4 5.9 5.9 0 0 1 11.3-.9A4.7 4.7 0 0 1 17.5 18.5z"/></g>' +
'<g id="i-wx-partly" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20a3.4 3.4 0 0 1-.3-6.8 4.8 4.8 0 0 1 9.2-.8A3.8 3.8 0 0 1 17 20z"/><path d="M5.3 10.6a4 4 0 0 1 6.9-3.5M8.8 2.3v1.5M2.2 9h1.5M4.1 4.3l1.1 1.1M13.5 4.3l-1.1 1.1"/></g>' +
'<g id="i-wx-partly-night" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20a3.4 3.4 0 0 1-.3-6.8 4.8 4.8 0 0 1 9.2-.8A3.8 3.8 0 0 1 17 20z"/><path d="M4.6 11.2a4.6 4.6 0 0 1 3.7-8 3.7 3.7 0 0 0 4.3 4.6"/></g>' +
'<g id="i-wx-rain" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 15.5a3.8 3.8 0 0 1-.3-7.6 5.3 5.3 0 0 1 10.2-.9 4.3 4.3 0 0 1 .1 8.5z"/><path d="M8.5 18.3l-1 2.7M12.5 18.3l-1 2.7M16.5 18.3l-1 2.7"/></g>' +
'<g id="i-wx-storm" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 15.5a3.8 3.8 0 0 1-.3-7.6 5.3 5.3 0 0 1 10.2-.9 4.3 4.3 0 0 1 .1 8.5z"/><path d="M12.8 13l-2.6 4h3.4l-2.2 4"/></g>' +
'<g id="i-wx-fog" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 15.5a3.8 3.8 0 0 1-.3-7.6 5.3 5.3 0 0 1 10.2-.9 4.3 4.3 0 0 1 .1 8.5z"/><path d="M6 18.5h12M8.5 21h7"/></g>' +
'<g id="i-moon" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></g>' +
'<g id="i-cctv" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="14" height="10" rx="2"/><circle cx="9" cy="12" r="2.6"/><path d="M16 10.5l5-2.5v9l-5-2.5"/></g>' +
'<g id="i-washer" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/><circle cx="12" cy="14" r="4"/><path d="M9.6 14.6c.8-.9 1.7-.9 2.4 0s1.6.9 2.4 0"/><circle cx="7" cy="5.5" r=".6" fill="currentColor" stroke="none"/></g>' +
'<g id="i-dryer" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/><circle cx="12" cy="14" r="4"/><path d="M12 11.5c-1 1-1 2 0 3s1 1.6 0 2.5"/><circle cx="7" cy="5.5" r=".6" fill="currentColor" stroke="none"/></g>' +
'<g id="i-away" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6"/><path d="M18 3l3 3m0-3l-3 3"/></g>' +
'</defs></svg>' +
'</div>';
  }
}
customElements.define("floor-console-card", FloorConsoleCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: "floor-console-card", name: "Floor Console", description: "Per-floor home control console built from the HA registries" });
