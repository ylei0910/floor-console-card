# Floor Console Card

A mobile-first Home Assistant Lovelace card that turns one **floor** into a control console.
Rooms, lights, fans, A/C, TVs, curtains and cameras are generated from Home Assistant's own
floor / area / device / entity registries, so the card config only holds exceptions.

- Status badges (lights / fans / A/C / curtains on, weather, away, vacuum, washer / dryer, armed alarm)
- Round **Areas** button opening an area picker bottom sheet, then a per-area control sheet
- Gate row with a clear Open / Close button and live camera
- Pop-ups of its own for air-con, fans, dimmable lights, speakers, LG webOS TVs (as a remote), vacuums and curtains; Home Assistant's dialog stays one tap away behind "⋯"
- Camera sheets with a fixed aspect-ratio box and a blurred "last frame" loading cover
- Zone-occupancy buttons, visitor (doorbell) pop-up with talk-back, sleep / power / alarm quick actions
- Themes: `walnut` (default), `slate`, `light`, `auto` (follows the HA theme) + per-colour overrides
- Languages: English and Chinese (`language: en | zh`, defaults to the HA user language)

Optional companions: [`webrtc-camera`](https://github.com/AlexxIT/WebRTC) for camera sheets and
[`alarmo-card`](https://github.com/nielsfaber/alarmo-card) for the alarm sheet.

## Install

### HACS (custom repository)

1. HACS -> three-dot menu -> **Custom repositories**.
2. Repository: `https://github.com/ylei0910/floor-console-card`, category **Dashboard** (plugin).
3. Install **Floor Console Card**, then reload the browser (or Settings -> Reset frontend cache in the app).

### Manual

Copy `floor-console-card.js` to `/config/www/community/floor-console-card/` and add the resource
`/hacsfiles/floor-console-card/floor-console-card.js?v=1` (type *JavaScript module*). Bump `?v=` after each update.

## Minimal config

Use a **panel** view so the card fills the screen:

```yaml
type: custom:floor-console-card
floor: first_floor          # floor_id from Settings -> Areas -> Floors
```

## Example

```yaml
type: custom:floor-console-card
theme: walnut               # walnut | slate | light | auto
language: en                # en | zh
floor: second_floor
weather: weather.home
presence: binary_sensor.family_member_2f   # off = nobody from this floor is home
alarm: { entity: alarm_control_panel.home_alarm }
sleep: { entity: input_boolean.sleep_mode }
visitor: { sensor: binary_sensor.doorbell_visitor, camera: camera.doorbell }
badges:                      # sensors whose attribute lists the entities that are on
  - { sensor: sensor.lights_on, label: Lights, icon: i-bulb }
  - { sensor: sensor.fans_on, label: Fans, icon: i-fan }
power:                       # shown in the Power sheet
  - { entity: switch.water_pump, label: Pump, icon: i-drop }
appliances:                  # badge while running + detail sheet on tap
  - label: Washer
    icon: i-washer
    status: sensor.washer_current_status
    remaining: sensor.washer_remaining_time   # timestamp sensor (finish time)
    total: sensor.washer_total_time           # optional, minutes
    cycles: sensor.washer_cycles              # optional
    power: switch.washer_power                # optional, adds a power row (omit for read-only)
camera_ratios: { camera.doorbell: "4/3" }
areas:
  garage: { add: [switch.garage_gate, camera.front_door] }
  kitchen: { roman: Kitchen }
entities:
  switch.garage_gate: { name: Gate, gate: true, cam: camera.front_door }
  light.kitchen_main: { name: Main light, order: 0 }
```

## Options

| Key | Description |
|---|---|
| `floor` | Floor id whose areas are shown. |
| `theme` / `theme_vars` | `walnut`, `slate`, `light`, `auto`, `walnut-light`, `walnut-grey`, `walnut-grey-light`, `walnut-grey-sun`, `sun` (light by day, slate by night) or `walnut-sun` (warm `walnut-light` by day, `walnut` by night) -- both follow `sun.sun`: `theme_day`, default `light`, while the sun is up, `theme_night`, default `slate`, otherwise); `theme_vars` overrides single colours (`bg`, `surface`, `surface-2`, `fg`, `fg-dim`, `accent`, `accent-strong`, `on`, `info`, `alert`, ...). |
| `language` | `en` or `zh`; default follows the HA user language. |
| `weather`, `vacuum`, `home_zone`, `presence` | Badge sources. `presence` (binary sensor, off = away) wins over `home_zone` (person count). |
| `weather_station` | `{temperature, humidity, wind_speed, illuminance, uv_index}` (optional). A local station overrides the forecast `weather` badge while `temperature` has a numeric state: its temperature is shown, the rain effect's real-rain rule (or the moisture sensor on plus any rain-total rise within 30 min) forces "rainy", a forecast rain the station doesn't confirm shows as "cloudy", and a forecast "sunny" after sunset shows "clear night". A dead station is detected by Zigbee2MQTT availability (enable it with a short passive timeout): its sensors turn `unavailable` and the badge uses the forecast. With a station configured, the badge is orange (`--fcst`) while it shows the forecast and the usual `--info` colour while the station is live. Tapping the badge compares station and forecast; the sensors other than `temperature` only feed that sheet. With `illuminance`, by day the measured light picks sunny / partly cloudy / cloudy instead of the forecast: the 5-minute median is compared with a clear sky at the current sun height, `clear_sky_lux * sin(elevation)^1.15`. Options: `clear_sky_lux` (default `120000`; lower it if the badge leans cloudy on clear days), `sunny_above` (`0.7`), `cloudy_below` (`0.3`), `min_elevation` (`10` degrees; below it the forecast is used). Full light with no rain-total rise for 10 min also ends "rainy" and the rain effect early. |
| `badges` | `{sensor, label, icon}`; the sensor's `first_floor` / `second_floor` attribute (or `floor_attr`) lists entities that are on, plus its `common` attribute (entities without a floor, e.g. the garage) unless `include_common: false`; tapping opens a list grouped by area. |
| `appliances` | `{label, icon, status, remaining, total, cycles, power, idle, area}`. Also listed as a row in the sheet of the area the status sensor belongs to (override with `area`). Badge shows while the status is not in `idle` (default `power_off, initial, unavailable, unknown`), so a finished cycle (`end`) stays visible until the machine is powered off. |
| `power` | Rows for the Power sheet (shown away-from-home as "<name> still on" when left on). |
| `sleep`, `alarm`, `visitor`, `zones` | Quick actions (`sleep` takes `entity` or `entities: [...]` (lit when any is on), optional `script` to call on tap instead of toggling, and `confirm` (default `true`: first tap arms the button for 3 s, second tap fires; `false` for one tap), doorbell pop-up and occupancy buttons. A zone is `{key, label, camera, sensor?, vehicle_sensors?}`; it alerts on its person sensor, and on any `vehicle_sensors` (e.g. car / motorcycle occupancy) too, titled "Vehicle at …" when only a vehicle is there. A zone with `quiet: true` never pops an alert card: it only shows a small camera bubble above its map pin (`area` = the pin's area id; a zone with no pin on this map shows a chip under the badges instead), and tapping opens its camera; a bubble shared by several zones asks which camera. Quiet zones have no 2-minute cap. `quiet_stream_when` (card option, or `stream_when` on a zone) turns quiet zones back into auto-streaming alerts while a condition is true: `{entity, state?, state_not?, attribute?}` or a list of them (any true); `state` defaults to `on` and may be a list, e.g. `{entity: alarm_control_panel.home, state: [armed_away]}`. One detection is shown for at most 2 minutes (`zone_max_show` seconds, or `max_show` per zone); it shows again only after the sensor has gone off and on. |
| `gate_alert` | `{ entity: switch.gate, camera: camera.front_door }` — a row appears at the top of the home screen while the switch is `on`; one tap turns it off. With `camera`, a live view (muted, `stream_names` applies) is part of the same card, created only while the gate is open; tapping the top part closes the gate, tapping the live view opens it full size (the gate stays open). Person-detected zones get the same treatment: one card per camera (zones sharing a camera, e.g. the gate camera, stack as rows in one card over a single live view). While a camera pop-up is open the alert cards' live views are stopped (they are behind it) and come back when it closes. `max_streams` (default 2) caps how many cards stream at once, in priority order (gate first); the rest stay plain rows until a stream frees up. The controls in the camera pop-ups (大门 button etc.) come from `camera_controls`; the watch / talk switch (doorbell and `talk_cameras`) sits on the bottom edge of its video. If the top list doesn't fit above the quick actions, the live view shrinks (min 120px) and then the list scrolls with a "… N more" pill; rows slide in and out. While the clock / area button are hidden for room, a further swipe or wheel past the end of the list (or the "↓ Keep scrolling for the map" chip under it) slides to a second page with them, like a phone's notifications sitting above the home screen (swipe / wheel back or the "↑ alerts" chip returns; a new alert or 15 s without touch also returns). |
| `camera_controls` | Controls under a camera's video in every camera pop-up (person zones, gate card, area camera rows, visitor all use one builder, so a camera looks the same however it was reached; only the back arrow follows the path). `{ camera.x: [ entry, ... ] }` or `{ camera.x: { label?, icon?, controls: [ ... ] } }`; an entry is an entity id or `{ entity, label?, icon?, gate? }`. `gate: true` makes the 大门 row (state + button). Every gate button (these rows and the 大门 row in the area list) needs a second tap to open (the button turns red and reads "tap again" for 4 s); closing is one tap. Opening the gate from the area list closes the pop-up (no inline camera any more: the home screen's gate alert card already shows it); in a camera pop-up it stays open. One control is a plain row; more than one collapse into a single expandable control (label default 控制 / Controls, the header shows how many are on) and the individual rows show once it is expanded. Cameras not listed show no controls. Without this option the gate camera and the doorbell get the 大门 row. Example: `camera.dahua_front_door: [{entity: switch.gate, gate: true}, light.a, light.b]`. |
| `ha_icons` | `true` uses each area's Home Assistant icon (`mdi:*`) on the map, in the area list and in area sheet headers; `areas.<id>.icon` still wins. |
| `floorplan` | Replaces the area button with a 3D floor plan you can tap (see below). |
| `areas.<area_id>` | `rows`, `add`, `exclude`, `cameras`, `hide`, `name`, `roman`, `icon`, `cat` (`common`/`function`/`room`), `common`, `device_columns`. |
| `entities.<entity_id>` | `name`, `sub`, `icon`, `order`, `kind` (curtain / sheer), `side: left / right` (on a curtain: where the fabric gathers when it is open, for the drawing in the curtain sheet; without it a left / right in its name decides, else left), `follows: [media_player.tv, ...]` (on a soundbar: while it reports its TV input and every listed TV is off / unavailable, the stale "playing" counts as idle), `gate: true` + `cam` (render a switch as a gate row with a live camera view), `keep_open: input_boolean.x` (on a gate row: the first tap also shows a "keep open" button next to the red confirm button; it turns that boolean on before opening, the confirm button turns it off, so an automation can skip its auto-close while it is on; clearing it again is up to you, e.g. when the gate closes; without the option nothing changes), `doorbell: camera.x` (on a gate: in the area sheet the gate is a card with a drawing of it on top, and this camera's button sits beside the open button instead of in the camera row). Overrides win over the automatic naming. |
| `entities.<lock_entity_id>` | A `lock.*` entity in an area (list it under `areas.<id>.add` if the area does not pick it up) becomes a lock row: closed / open padlock icon, a **lock** button while it is not locked, never an unlock (the card has no unlock control and never opens HA's more-info for a lock, whose dialog carries one). Optional: `last_unlock` (a sensor whose text is `Name (password 2) 17:43:23`, `unknown (...)` or `temporary password ...`; shown while the lock is not locked, an unrecognised user in the alert colour) and `events: [{ entity, label, alarm? }]` (event entities listed newest first, with seconds, in the lock's own detail sheet, opened with `⋯`). While nobody on the floor is home (`presence`) and a configured lock is unlocked / open / jammed, a red pill "<name> unlocked" sits in the top badge row; tapping it opens that sheet. |
| `layout` | `mobile` (default) or `panel` (480x480 wall panel: clock + date, optional `people` chips (`[{entity, name}]`; omit for clock + date only), compact sizing, `idle_return` seconds (default 60 in panel layout) that closes sheets after no touch; `hide_header: true` hides HA's top toolbar so the card gets the full height; `top_offset` px of top padding, default 22; badges sit on top, clock + date just above the area button). `min_gap` px (default 12) is the gap kept below the top list: when alert rows (gate, visitor, person zones) leave less room than that, the area button is hidden (panel layout: the clock + date too) until they clear). |
| `perf` | `lite`, `full` or `auto` (default). Lite keeps only transform/opacity animations (no layout/box-shadow animation, no blur or backdrop-filter, no edge-fade mask on the alert list, one pulsing ring instead of two) and draws rain at ~24 fps, 1x pixel ratio, 60% of the drops. `auto` = lite on `layout: panel`; elsewhere it samples ~75 frames after 4 s and switches to lite if the mean frame is slower than 30 ms. |
| `fit` | `viewport`: make the card as tall as the window below its top edge, so the floor plan shrinks to leave the buttons on screen (on a wide laptop screen the plan otherwise grows with the width and pushes them off). It never makes the card taller than its content needs, so phones look the same. Ignored with `layout: panel` (already full height). |
| `talk_cameras` | `[camera_entity, ...]` – cameras besides the doorbell whose pop-up gets the watch / talk switch. The go2rtc stream that is played (see `stream_names`) needs a talk-back source (e.g. an RTSP back channel or `isapi://`), and browsers only allow the microphone over HTTPS or in the companion app. |
| `stream_names` | `{camera_entity: go2rtc_stream}` – stream to play for a camera (e.g. an H.264 `_sub` stream for a wall panel). |
| `exclude`, `order`, `area_hints`, `icon_hints` | Hide entities, order areas, tune icon / category guesses. |
| `device_columns` | Fan / air-con / TV / vacuum tiles per row in area sheets (default `3`; per-area override in `areas.<id>.device_columns`). |
| `strip_area_prefix` | `false` keeps the area name in entity names inside area sheets (default strips it). |
| `camera_ratios`, `sun_entity` | Per-camera aspect ratio (default `16/9`); sun entity for day / night loading frames. |

Icons: `i-bulb i-fan i-ac i-curtain i-tv i-door i-gate i-car i-sofa i-bed i-book i-table i-stove i-cabinet i-balcony i-balcony-door i-balcony-plant i-frame i-path i-tree i-bell i-shield i-cctv i-power i-drop i-vacuum i-moon i-away i-washer i-dryer`.

## Rain effect

Optional overlay that plays while a rain sensor is on (it never blocks taps, stays behind the floor plan, and sits under sheets and dialogs):

```yaml
rain:
  entity: binary_sensor.outdoor_station_rain_status   # required: on = raining
  total: sensor.outdoor_station_precipitation         # recommended: accumulated rain; tells real rain from dew and drizzle drips
  rate: sensor.outdoor_station_rain_rate              # mm/h, sets drizzle / rain / heavy
  wind: sensor.outdoor_station_wind_speed             # km/h, more lean and gusting
  gust: sensor.outdoor_station_gust_speed             # km/h
  humidity: sensor.outdoor_station_humidity           # %, with temperature: how fogged the glass gets
  temperature: sensor.outdoor_station_temperature     # C
  lux: sensor.outdoor_station_illuminance             # lx, darker = stronger haze
  style: random                                       # see below
  random_from: [glass, fall]                          # optional: what `random` picks from
  pause_in_sheet: false                               # optional: fade out + pause while a popup sheet is open (weak panels with live video)
```

Only `entity` is required; any other sensor you leave out uses a fixed default.

Moisture sensors also go on for dew, drizzle drips and damp air, sometimes for hours. With `total` set, the overlay only plays while the accumulated rain is really rising: it starts when the total gains 0.2 mm or more within 12 minutes (or on its first rise within 30 minutes of the sensor turning wet) and each rise keeps it on for another 20 minutes; the sensor going off stops it at once. Only numeric rises count (resets and jumps above 2 mm are ignored, `last_changed` is never used), and timing uses the device's own timer, so clock skew does not matter. After a page load the last 15 minutes of the total are read back so a shower already under way is recognised. Very light drizzle (under about 0.4 mm/h) is therefore not shown. The station's `rate` sensor only spikes for a few seconds after each rise, so with `total` set the intensity comes from the rise of the total over the last 5 minutes (mm/h) instead and `rate` is ignored. Without `total` the sensor alone decides. While the sensor is unavailable the last value is kept for up to 10 minutes. Wind direction is not used: the rain always leans the same way.

| `style` | Look | Cost |
|---|---|---|
| `glass` | Drops land on a window, run down, merge, wipe the fog | medium |
| `fall` | Falling streaks in 3 depth layers, gusty wind, ground splashes | medium |
| `bokeh` | Night street-light discs behind wet glass | medium |
| `puddle` | Ripples on dark water seen from above | lowest |
| `storm` | Scrolling rain sheets and drifting mist | highest |
| `random` (default) | Picks one of `random_from` (default `glass`, `fall`) when a shower starts and keeps it until it stops | |

A misspelled `style` falls back to `random` and logs the valid names in the browser console. With the OS "reduce motion" setting on, it draws one still frame instead of animating.

## Floor plan

`floorplan` draws your floor as an oblique 3D plan in place of the area button. Floors stay square while walls stand up; the upper storey is raised by `storey` above rooms marked `ground: true`. Tapping any room opens its area's sheet (no back arrow); with `tap_radius: 26` only a circle of that many px around each icon is tappable instead, for rooms that sit close together; `all_areas: true` adds a small "All areas" chip that opens the area list. Each area shows its icon at the centre of its rooms, with corner dots for what's running besides lights (fan top-left, air-con top-right, TV / appliance bottom-left, curtain open bottom-right). A room glows while one of its lights is on: `lights` maps a light to a room, and unmapped lights light the area's first listed room.

Coordinates are plan units at any scale; `view` is the visible box `[x, y, w, h]`.

```yaml
floorplan:
  view: [0, -60, 620, 460]
  storey: 42              # 0 = single level
  wall_height: 26
  rooms:
    - { id: living, area: living_room, points: [[100,20],[400,20],[400,200],[100,200]], walls: true }
    - { id: bath, area: bedroom, floor: wet, points: [[400,20],[500,20],[500,100],[400,100]], walls: true }
    - { id: bed, area: bedroom, points: [[400,100],[500,100],[500,200],[400,200]], walls: true }
    - { id: yard, area: garden, floor: court, ground: true, points: [[20,200],[600,200],[600,380],[20,380]] }
  house: [[97,17],[503,17],[503,203],[97,203]]   # outer faces of the storey below
  partitions: [[[400,100],[500,100]]]              # walls inside one area: drawn low
  lights: { light.bath_ceiling: bath }
  gate: { entity: switch.gate, a: [20,250], b: [20,330], panels: 4 }
```

Other keys: `site`, `verge`, `paving` (ground polygons), `slab`, `slab_edges`, `posts`, `shadow`, `walls` (`{points, height, thickness, layer, closed}`; `mitre: true` joins a polyline's corners at any angle, e.g. a site wall that carries on from the house walls), `ground_walls` (same), `open` (wall lines left open), `dividers`, `dashed`, `furniture` (`{points: [x0,y0,x1,y1], height}`), room `floor` (`room`, `wet`, `wood`, `terrace`, `court`, `stair`), room `stairs` (`{y: [y0,y1], runs: [[from, to, treads, shade, shade], ...]}`), room `visible` and `patches` (a room without `area` is drawn faded and hatched and can't be tapped, e.g. a stair that belongs to another floor), `storey: 0` for a single-level plan, and `icons` (`{area_id: [x, y]}`) to pin an icon. A room's floor glows in the colour of its white lights (colour-temperature and on/off lights, RGB lights set to white; HA's `rgb_color` / colour temperature) and dims with their brightness, while RGB lights in a colour mode add a soft coloured edge along the room's walls (a strip on its own also tints the floor faintly); on/off lights, which report no colour, use `default_light` (Kelvin or `[r, g, b]`, default `4500` soft neutral white), and `light_colours: {light.x: 3000}` sets one light's colour. In light themes near-white light is nudged slightly off white so the glow still shows. `dim_unlit: 0.2` (0 to 0.7, default off) darkens indoor rooms with no light on by day so the lit ones stand out; outdoor areas (`ground` rooms, `terrace`, `court`) and the dark themes are never dimmed. Colours come from `fp-*` theme variables (`fp-room`, `fp-wall`, `fp-glow`, `fp-fan`, ...), overridable in `theme_vars`.

### Energy panel

`floorplan.energy` puts a small live panel in the map's bottom-left corner; tapping it opens the Energy dashboard. Leave out any entry you don't have. Grid power is positive when importing, battery power positive when discharging (W or kW). The grid icon is a power tower while importing, `$` while exporting and a lightning bolt under 50 W. The battery icon fills in quarters with `soc` (empty below 10%, full above 90%). `peak_from` marks the price as peak at or above that value. `fossil` (grid fossil fuel %, e.g. from Electricity Maps; needs `grid` and `load`) adds a thin line with the low-carbon share of the house load right now, counting solar and battery as low-carbon (a grid draw under 50 W counts as none). `position: side` puts the panel in a column right of the map instead (the map gets narrower). `path: false` makes it display only, for wall panels with no way back from the Energy dashboard.

```yaml
floorplan:
  energy:
    solar: sensor.solar_power
    load: sensor.house_power
    grid: sensor.grid_power
    battery: sensor.battery_power
    soc: sensor.battery_soc
    price: sensor.electricity_price
    peak_from: 0.30
    fossil: sensor.grid_fossil_fuel_percentage
    currency: "RM"
    path: /energy
```

## Notes

- Camera sheets use `custom:webrtc-camera` streams named after the camera entity.
- Learned loading frames are stored in the browser's localStorage (`floor-cam:*`), per device.
- Cards are tuned for portrait phones (about 430 px wide).

## License

MIT
