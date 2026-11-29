// Scenes rendered into images/readme/<name>-<light|dark>.png by generate.mjs.
// Every recipe's `cards[].config` is also what the README shows as YAML, so
// keep the two in sync when editing (see README "Examples").

const s = (value, name, unit, icon, extra = {}) => [value, { friendly_name: name, unit_of_measurement: unit, icon, ...extra }];

const batteryStates = {
  'sensor.front_door_lock_battery': s(92, 'Front door lock', '%', 'mdi:battery-90'),
  'sensor.hallway_motion_battery': s(64, 'Hallway motion', '%', 'mdi:battery-60'),
  'sensor.thermostat_battery': s(38, 'Thermostat', '%', 'mdi:battery-40'),
  'sensor.attic_smoke_detector_battery': s(17, 'Attic smoke detector', '%', 'mdi:battery-20'),
  'sensor.garden_sensor_battery': s(8, 'Garden sensor', '%', 'mdi:battery-alert-variant-outline'),
};
export const batteryConfig = {
  type: 'custom:bar-card',
  title: 'Batteries',
  sort: 'asc',
  severity: [
    { from: 0, to: 20, color: 'var(--red-color)' },
    { from: 20, to: 50, color: 'var(--orange-color)' },
    { from: 50, to: 100, color: 'var(--green-color)' },
  ],
  entities: Object.keys(batteryStates),
};

const powerStates = {
  'sensor.washing_machine_power': s(1840, 'Washing machine', 'W', 'mdi:washing-machine'),
  'sensor.dishwasher_power': s(1120, 'Dishwasher', 'W', 'mdi:dishwasher'),
  'sensor.desktop_power': s(212, 'Desktop', 'W', 'mdi:desktop-tower-monitor'),
  'sensor.tv_power': s(96, 'Television', 'W', 'mdi:television'),
  'sensor.fridge_power': s(74, 'Fridge', 'W', 'mdi:fridge-outline'),
  'sensor.coffee_maker_power': s(2, 'Coffee maker', 'W', 'mdi:coffee-maker-outline'),
  'sensor.router_power': s(11, 'Router', 'W', 'mdi:router-wireless'),
  'sensor.lamps_power': s(38, 'Living room lamps', 'W', 'mdi:floor-lamp-outline'),
};
export const powerConfig = {
  type: 'custom:bar-card',
  title: 'Top 5 power consumers',
  max: 2000,
  sort: 'desc',
  sort_limit: 5,
  min_update_interval: 30,
  entities: Object.keys(powerStates),
};

const phaseStates = {
  'sensor.power_l1': s(3120, 'L1', 'W', 'mdi:flash'),
  'sensor.power_l2': s(1840, 'L2', 'W', 'mdi:flash'),
  'sensor.power_l3': s(4870, 'L3', 'W', 'mdi:flash'),
};
export const phaseConfig = {
  type: 'custom:bar-card',
  title: 'Load per phase',
  direction: 'up',
  height: '180px',
  stack: 'horizontal',
  max: 5750,
  positions: { icon: 'off' },
  severity: [
    { from: 0, to: 4600, color: 'var(--primary-color)' },
    { from: 4600, to: 5750, color: 'var(--orange-color)' },
  ],
  entities: Object.keys(phaseStates),
};

const co2States = {
  'sensor.living_room_co2': s(620, 'Living room', 'ppm', 'mdi:molecule-co2'),
  'sensor.office_co2': s(1040, 'Office', 'ppm', 'mdi:molecule-co2'),
  'sensor.bedroom_co2': s(1480, 'Bedroom', 'ppm', 'mdi:molecule-co2'),
};
export const co2Config = {
  type: 'custom:bar-card',
  title: 'Air quality',
  min: 400,
  max: 2000,
  severity: [
    { from: 400, to: 800, color: 'var(--green-color)' },
    { from: 800, to: 1200, color: 'var(--amber-color)' },
    { from: 1200, to: 5000, color: 'var(--red-color)' },
  ],
  entities: Object.keys(co2States),
};

const diskStates = {
  'sensor.disk_system': s(42, 'System (SSD)', '%', 'mdi:harddisk'),
  'sensor.disk_media': s(87, 'Media', '%', 'mdi:harddisk'),
  'sensor.disk_backups': s(94, 'Backups', '%', 'mdi:harddisk'),
};
export const diskConfig = {
  type: 'custom:bar-card',
  title: 'Disk usage',
  target: 80,
  severity: [
    { from: 0, to: 80, color: 'var(--primary-color)' },
    { from: 80, to: 90, color: 'var(--orange-color)' },
    { from: 90, to: 100, color: 'var(--red-color)' },
  ],
  entities: Object.keys(diskStates),
};

const tankStates = {
  'sensor.rain_barrel_level': s(640, 'Rain barrel', 'L', 'mdi:barrel'),
  'sensor.heating_oil_level': s(1450, 'Heating oil', 'L', 'mdi:oil'),
};
export const tankConfig = {
  type: 'custom:bar-card',
  title: 'Tanks',
  direction: 'up',
  height: '200px',
  columns: 2,
  entities: [
    { entity: 'sensor.rain_barrel_level', max: 1000, color: 'var(--blue-color)' },
    { entity: 'sensor.heating_oil_level', max: 3000, color: 'var(--deep-orange-color)' },
  ],
};

const anatomyStates = { 'sensor.anatomy': s(58, 'Name', '%', 'mdi:lightning-bolt') };

export const scenes = [
  {
    name: 'hero',
    columns: 2,
    cardWidth: 440,
    states: { ...powerStates, ...batteryStates, ...phaseStates, ...co2States },
    cards: [{ config: powerConfig }, { config: batteryConfig }, { config: phaseConfig }, { config: co2Config }],
  },
  { name: 'recipe-battery', cardWidth: 440, states: batteryStates, cards: [{ config: batteryConfig }] },
  { name: 'recipe-power', cardWidth: 440, states: powerStates, cards: [{ config: powerConfig }] },
  { name: 'recipe-phases', cardWidth: 440, states: phaseStates, cards: [{ config: phaseConfig }] },
  { name: 'recipe-co2', cardWidth: 440, states: co2States, cards: [{ config: co2Config }] },
  { name: 'recipe-disk', cardWidth: 440, states: diskStates, cards: [{ config: diskConfig }] },
  { name: 'recipe-tanks', cardWidth: 440, states: tankStates, cards: [{ config: tankConfig }] },
  {
    name: 'anatomy',
    cardWidth: 680,
    padding: { top: 110, bottom: 110 },
    states: anatomyStates,
    // A value change makes the ▲ indicator appear.
    updates: { 'sensor.anatomy': 62 },
    cards: [
      {
        config: {
          type: 'custom:bar-card',
          entity: 'sensor.anatomy',
          target: 80,
          height: '48px',
          positions: { icon: 'outside', indicator: 'outside', name: 'inside', minmax: 'inside', value: 'inside' },
        },
      },
    ],
    // [selector in the card's shadow root, label, CSS element, side, row (0 = nearest), anchor]
    annotations: [
      ['bar-card-iconbar', 'icon', 'bar-card-iconbar', 'above', 1, 'center'],
      ['bar-card-name', 'name', 'bar-card-name', 'above', 0, 'center'],
      ['bar-card-markerbar', 'target', 'bar-card-markerbar', 'above', 1, 'center'],
      ['bar-card-value', 'value', 'bar-card-value', 'above', 0, 'center'],
      ['bar-card-indicator', 'indicator ▲ ▼', 'bar-card-indicator', 'below', 0, 'center'],
      ['bar-card-currentbar', 'fill', 'bar-card-currentbar', 'below', 1, 'center'],
      ['bar-card-min', 'min / max', 'bar-card-min · bar-card-max', 'below', 0, 'center'],
    ],
  },
];
