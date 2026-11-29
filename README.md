<!-- markdownlint-disable MD033 -->
# Bar Card

[![Release](https://img.shields.io/github/v/release/vogon1/bar-card)](https://github.com/vogon1/bar-card/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/vogon1/bar-card/total)](https://github.com/vogon1/bar-card/releases)
[![Release date](https://img.shields.io/github/release-date/vogon1/bar-card)](https://github.com/vogon1/bar-card/releases/latest)
[![Home Assistant Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-41BDF5?logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=vogon1&repository=bar-card)
[![HACS validation](https://img.shields.io/github/actions/workflow/status/vogon1/bar-card/validate.yml?label=HACS%20validation)](https://github.com/vogon1/bar-card/actions/workflows/validate.yml)
[![License](https://img.shields.io/github/license/vogon1/bar-card)](https://github.com/vogon1/bar-card/blob/master/LICENSE)

Show any numeric entity as a bar: battery levels, power usage, tank levels, CO₂, disk space, and more. Horizontal or vertical, colored by value, sorted, with a visual editor.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vogon1/bar-card/master/images/readme/hero-dark.png">
  <img alt="Four bar cards: top 5 power consumers, battery levels, load per phase and air quality" src="images/readme/hero-light.png" width="932">
</picture>

- **Many entities in one card**, stacked, in columns or side by side
- **Horizontal or vertical** bars that fill in either direction
- **Severity colors and icons** that change with the value
- **Sorting**: show bars fullest-first or emptiest-first, or only the top N
- **Target marker**, min/max labels and an ▲/▼ change indicator
- **Visual editor** with an explanation for every option
- Works with **card-mod** and theme variables for full styling control

> **What's new in 5.1:** sorting (`sort`, `sort_limit`), a minimum time between updates (`min_update_interval`), help texts in the visual editor, and severity rules with `from` higher than `to` now work too. See the [release notes](https://github.com/vogon1/bar-card/releases) for all changes.

## Installation

### Marketplace / HACS (recommended)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=vogon1&repository=bar-card)

Or open the **Marketplace** (Home Assistant 2026.11 and later) or **HACS** (older versions), search for **Bar Card** and install it. The dashboard resource is added for you; refresh your browser afterwards.

### Manual

1. Download `bar-card.js` from the [latest release](https://github.com/vogon1/bar-card/releases/latest).
2. Copy it into your Home Assistant `config/www/` folder.
3. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**, enter `/local/bar-card.js?v=5.1.0` and choose **JavaScript module**.

Browsers cache dashboard resources for a long time. Raise the `?v=` number every time you replace the file, or you may keep seeing the old version.

## Coming from custom-cards/bar-card?

This is the maintained continuation of the original [custom-cards/bar-card](https://github.com/custom-cards/bar-card), which was removed from HACS. Your existing cards keep working: the card type is still `custom:bar-card` and all options are compatible.

1. Remove the old version: uninstall it in HACS, or delete its resource and `bar-card.js` file if you installed it manually. Two copies loaded at the same time conflict.
2. Install this version as described above and refresh your browser.
3. If you style the card with card-mod, use `card_mod:` → `style:`. The old top-level `style:` option no longer works with current card-mod versions.

## Quick start

In a dashboard, choose **Edit → Add card → Bar Card**, pick your entities and adjust the options in the visual editor. Or in YAML:

```yaml
type: custom:bar-card
entities:
  - sensor.living_room_temperature
  - sensor.bedroom_temperature
max: 30
```

## Examples

### Battery levels, weakest first

`sort: asc` puts the batteries that need attention at the top; severity colors them red, orange or green.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vogon1/bar-card/master/images/readme/recipe-battery-dark.png">
  <img alt="Battery levels sorted from lowest to highest" src="images/readme/recipe-battery-light.png" width="480">
</picture>

```yaml
type: custom:bar-card
title: Batteries
sort: asc
severity:
  - from: 0
    to: 20
    color: var(--red-color)
  - from: 20
    to: 50
    color: var(--orange-color)
  - from: 50
    to: 100
    color: var(--green-color)
entities:
  - sensor.front_door_lock_battery
  - sensor.hallway_motion_battery
  - sensor.thermostat_battery
  - sensor.attic_smoke_detector_battery
  - sensor.garden_sensor_battery
```

### Top 5 power consumers

Lists all your power sensors but only shows the five highest. `min_update_interval` keeps the order from jumping around on every small change.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vogon1/bar-card/master/images/readme/recipe-power-dark.png">
  <img alt="Top 5 power consumers sorted by usage" src="images/readme/recipe-power-light.png" width="480">
</picture>

```yaml
type: custom:bar-card
title: Top 5 power consumers
max: 2000
sort: desc
sort_limit: 5
min_update_interval: 30
entities:
  - sensor.washing_machine_power
  - sensor.dishwasher_power
  - sensor.desktop_power
  - sensor.tv_power
  - sensor.fridge_power
  - sensor.coffee_maker_power
  - sensor.router_power
  - sensor.lamps_power
```

### Load per phase

Vertical bars side by side, turning orange above 80 % of a 25 A phase.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vogon1/bar-card/master/images/readme/recipe-phases-dark.png">
  <img alt="Three vertical bars showing the load per phase" src="images/readme/recipe-phases-light.png" width="480">
</picture>

```yaml
type: custom:bar-card
title: Load per phase
direction: up
height: 180px
stack: horizontal
max: 5750
positions:
  icon: "off"
severity:
  - from: 0
    to: 4600
    color: var(--primary-color)
  - from: 4600
    to: 5750
    color: var(--orange-color)
entities:
  - sensor.power_l1
  - sensor.power_l2
  - sensor.power_l3
```

### Air quality

`min` and `max` set the scale; the colors follow common CO₂ guidelines.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vogon1/bar-card/master/images/readme/recipe-co2-dark.png">
  <img alt="CO2 levels per room in green, amber and red" src="images/readme/recipe-co2-light.png" width="480">
</picture>

```yaml
type: custom:bar-card
title: Air quality
min: 400
max: 2000
severity:
  - from: 400
    to: 800
    color: var(--green-color)
  - from: 800
    to: 1200
    color: var(--amber-color)
  - from: 1200
    to: 5000
    color: var(--red-color)
entities:
  - sensor.living_room_co2
  - sensor.office_co2
  - sensor.bedroom_co2
```

### Disk usage with a warning threshold

`target` draws a marker at 80 %, so you can see at a glance which disks are over it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vogon1/bar-card/master/images/readme/recipe-disk-dark.png">
  <img alt="Disk usage bars with a target marker at 80 percent" src="images/readme/recipe-disk-light.png" width="480">
</picture>

```yaml
type: custom:bar-card
title: Disk usage
target: 80
severity:
  - from: 0
    to: 80
    color: var(--primary-color)
  - from: 80
    to: 90
    color: var(--orange-color)
  - from: 90
    to: 100
    color: var(--red-color)
entities:
  - sensor.disk_system
  - sensor.disk_media
  - sensor.disk_backups
```

### Tank levels

Each entity can override any option, here its own `max` and `color`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vogon1/bar-card/master/images/readme/recipe-tanks-dark.png">
  <img alt="Two vertical bars for a rain barrel and a heating oil tank" src="images/readme/recipe-tanks-light.png" width="480">
</picture>

```yaml
type: custom:bar-card
title: Tanks
direction: up
height: 200px
columns: 2
entities:
  - entity: sensor.rain_barrel_level
    max: 1000
    color: var(--blue-color)
  - entity: sensor.heating_oil_level
    max: 3000
    color: var(--deep-orange-color)
```

### Inside an Entities card

With `entity_row: true` the bar loses its card background, so it fits as a row in an Entities card.

```yaml
type: entities
entities:
  - sensor.living_room_temperature
  - type: custom:bar-card
    entity: sensor.living_room_humidity
    entity_row: true
```

## Anatomy of a bar

Each part can be placed `inside` the bar, `outside` it, or turned `off` with `positions`. The names below are also the elements you can style with card-mod.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vogon1/bar-card/master/images/readme/anatomy-dark.png">
  <img alt="A bar with its parts labelled: icon, indicator, name, fill, target, min/max and value" src="images/readme/anatomy-light.png" width="720">
</picture>

## Options

Options marked **per entity** can be set for the whole card and overridden for a single entity under `entities:`. The others apply to the whole card.

### Card

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | string | **required** | `custom:bar-card` |
| `entities` | list | | Entities to show, as entity IDs or as objects with per-entity options. |
| `entity` | string | | A single entity, instead of `entities`. |
| `title` | string | | Title at the top of the card. |
| `columns` | number | `1` | Number of bars side by side per row. |
| `stack` | string | | `horizontal` puts all bars in a single row. |
| `entity_row` | boolean | `false` | Removes the card background, for use inside an Entities card. |
| `sort` | string | | `asc` (emptiest first) or `desc` (fullest first), by fill percentage. |
| `sort_limit` | number | | Only show the first N bars after sorting. Requires `sort`. |
| `min_update_interval` | number | | Minimum seconds between two redraws. The card always catches up to the latest state once the interval has passed. |

### Bar (per entity)

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | string | friendly name | Name shown on the bar. |
| `icon` | string | entity icon | For example `mdi:flash`. |
| `color` | string | `var(--bar-card-color, var(--primary-color))` | Any CSS color. Severity rules override it. |
| `direction` | string | `right` | `right`, `left`, `up`, `down`, or a `-reverse` variant (e.g. `right-reverse`) that starts full and empties as the value rises. |
| `height` | string | `40px` | Bar height. |
| `width` | string | `100%` | Bar width. |
| `positions` | object | | Where each part is shown. See [Positions](#positions). |
| `severity` | list | | Colors and icons by value. See [Severity](#severity). |
| `animation` | object | | See [Animation](#animation). |
| `tap_action`, `hold_action`, `double_tap_action` | object | more info | See the [Home Assistant actions documentation](https://www.home-assistant.io/dashboards/actions/). YAML only. |

### Value (per entity)

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | number or entity | `0` | Value of an empty bar. Can be an entity ID. |
| `max` | number or entity | `100` | Value of a full bar. Can be an entity ID. |
| `target` | number | | Draws a marker on the bar at this value. |
| `decimal` | number | | Number of decimals to show. |
| `unit_of_measurement` | string | entity unit | Unit shown after the value. |
| `attribute` | string | | Show this attribute of the entity instead of its state. |
| `limit_value` | boolean | `false` | Clamp the shown value to the `min`–`max` range. |
| `complementary` | boolean | `false` | Show the remaining amount (`max` − value) instead of the value. |

### Positions

Each option takes `inside`, `outside` or `off`. See [Anatomy of a bar](#anatomy-of-a-bar).

| Option | Default | Description |
| --- | --- | --- |
| `icon` | `outside` | The entity icon. |
| `indicator` | `outside` | ▲/▼ arrow showing whether the value went up or down. |
| `name` | `inside` | The entity name. |
| `minmax` | `off` | The min and max values. |
| `value` | `inside` | The current value. |

### Severity

A list of rules. A rule applies when the value is between `from` and `to`, both included; the order of the two doesn't matter. If rules overlap, the last matching rule wins.

| Option | Type | Description |
| --- | --- | --- |
| `from` | number | Lower bound (inclusive). |
| `to` | number | Upper bound (inclusive). |
| `text` | string | Match a non-numeric state (e.g. `charging`) instead of `from`/`to`. |
| `color` | string | Bar color while the rule applies. |
| `icon` | string | Icon while the rule applies. |
| `hide` | boolean | Hide the bar while the rule applies. |

### Animation

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `state` | string | `off` | `on` shows a moving stripe in the direction of the last change, like a charging battery. |
| `speed` | number | `5` | Duration of one animation cycle in seconds. Higher is slower. |

## Styling

### Theme variables

| Variable | Description |
| --- | --- |
| `--bar-card-color` | Default bar color. |
| `--bar-card-border-radius` | Border radius of the bars. |
| `--bar-card-disabled-color` | Bar color when the entity is `unavailable`. |

### card-mod

With [card-mod](https://github.com/thomasloven/lovelace-card-mod) you can style every part of the bar. The element names are shown in [Anatomy of a bar](#anatomy-of-a-bar); bars are grouped in `bar-card-row` elements, and each bar is a `bar-card-card`.

```yaml
type: custom:bar-card
entity: sensor.example
card_mod:
  style: |
    bar-card-value {
      font-weight: bold;
    }
    bar-card-name {
      text-transform: uppercase;
    }
```

<details>
<summary>All CSS elements</summary>

| Element | Description |
| --- | --- |
| `#states` | Container with all rows. |
| `bar-card-row` | A row of bars, grouped according to `columns`/`stack`. |
| `bar-card-card` | One bar with everything around it. |
| `bar-card-background` | The bar and any parts placed `outside` it. |
| `bar-card-backgroundbar` | Background of the bar. |
| `bar-card-currentbar` | The filled part of the bar. |
| `bar-card-contentbar` | Contains all parts placed `inside` the bar. |
| `bar-card-iconbar` | Contains the icon (`ha-icon`). |
| `bar-card-name` | Name. |
| `bar-card-min`, `bar-card-divider`, `bar-card-max` | Min value, separator and max value. |
| `bar-card-value` | Value. |
| `bar-card-animationbar` | Animated part of the bar. |
| `bar-card-targetbar` | Area between the value and the target. |
| `bar-card-markerbar` | Target marker. |
| `bar-card-indicator` | ▲/▼ indicator. |

</details>

## Troubleshooting

**The card still looks like the old version after an update.** Your browser is using a cached copy. Refresh with Ctrl+F5 (Cmd+Shift+R on macOS), or clear the Home Assistant app's cache on mobile. With a manual install, also raise the `?v=` number of the resource.

**"Custom element doesn't exist: bar-card".** The resource isn't loaded. Check that it exists under **Settings → Dashboards → Resources**, that its type is **JavaScript module**, and refresh your browser. Also make sure only one bar-card is installed (see [Coming from custom-cards/bar-card?](#coming-from-custom-cardsbar-card)).

**A severity color isn't the one you expect.** Both bounds are inclusive, so a value of exactly `50` matches both `0`–`50` and `50`–`100`; when rules overlap, the last one wins.

**Sorted bars keep jumping around.** Set `min_update_interval`, for example to `30` seconds.

**card-mod styles have no effect.** Put them under `card_mod:` → `style:`. The old top-level `style:` option is ignored by current card-mod versions.

**Too many or too few decimals.** Set `decimal`.

## Contributing

Bug reports and ideas are welcome in the [issue tracker](https://github.com/vogon1/bar-card/issues). To work on the card: `yarn install`, then `npm run start` serves a development build on port 5000. `npm run build` lints and builds `dist/bar-card.js`, and `npm run screenshots` regenerates the images in this README from `scripts/screenshots/scenes.mjs`.

## Credits

Originally created as [custom-cards/bar-card](https://github.com/custom-cards/bar-card), continued in [spacerokk/bar-card](https://github.com/spacerokk/bar-card), and maintained here since 2026. Inspired by [Big Number Card](https://github.com/ciotlosm/custom-lovelace/tree/master/bignumber-card) by [ciotlosm](https://github.com/ciotlosm).

Discussion: [Home Assistant Community topic](https://community.home-assistant.io/t/lovelace-bar-card/87503).
