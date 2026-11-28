# Energy Studio – Native HA sidebar and sliding detail drawers

## Layout decision
Energy Studio operates as cards inside real Home Assistant views: Start (overview), Energie (electric) and Heizung (heat). On tablet and desktop each view should support a narrow persistent-looking **left info column** with independently editable **standard Lovelace cards**. The Energy Studio visualization occupies the remaining wide column. On phone the info column moves below or becomes collapsible.

## Native sidebar: deliberately not part of the Energy Studio card
Use a Home Assistant **Sections** dashboard with a left section/column containing arbitrary Lovelace cards: clock, weather, local waste collection (via an HA entity/integration), calendar, notifications, etc. The cards must be added/removed/configured using the normal Home Assistant dashboard editor; no hardcoded fake data or bespoke copies of those cards. Repeat this section on each HA view if desired; native HA has no guarantee that a custom sidebar persists unchanged across views without a custom layout solution.

## Object details: right sliding drawer
Clicking an equipment object in the plant view (boiler, pellet heater, stratified storage, pump, inverter, battery, building) should open a **right-side sheet** that overlays part of the plant without navigating away. Click outside or close button returns to visualization. Mobile uses a full screen or bottom sheet.

Content determined by object type:
- Stratified storage: larger cylinder, temperature gradient, top/middle/bottom (and custom) temperature labels, total volume, optional thermal energy estimate with assumptions, attached pipes and temperature history.
- Pellet or wood gasifier: operational status, measured temperatures, pump/fan operating states, alarms, optional output/energy history. Do not invent unavailable metrics.
- Pump: running state, flow if measured, associated pipe route, and history.
- PV/inverter/battery: current electrical power, battery SoC, available recorded history.
- Building: all assigned components, summaries and jump links.

Each sensor reading can be tapped again to view detailed sensor popup with selectable 6h/24h/7d chart, attributes, and recorder-backed history. Visual presentation per sensor can be set to glass value, status dot, mini chart, or hidden on canvas but still visible in object details.

## Design rules
- One consistent 2.5D asset language, matching the dark site and frosted-glass information chips.
- Avoid full-size boiler component cards and dense explanatory text.
- Opening detail drawer must not change heater automations or hardware control.
- Main visualization and its object graphics must scale when width/height change.

## Implementation stages
1. Keep native HA sidebar outside the custom card; provide view setup instructions.
2. Build right-side custom-element-compatible dialog/drawer and click targets on plant items.
3. Link object details to click-through sensor history.
4. Save plant and per-page layouts in HA backend in a later release. v0.6 still uses browser-localStorage.

## Example card for each HA view
```yaml
type: custom:energy-studio-card
title: Energy Studio
project_id: main
view: overview # electric / heat on the other HA views
```

All three views share one plant profile on the current browser and use explicit per-device page assignments. They are separate HA views, not in-card tabs.
