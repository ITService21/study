/**
 * ROLE: Strategy family (the video's DriveStrategy, in idiomatic JS).
 * Each strategy is a pure function; the object is the "registry".
 * Pure functions are easy to unit-test without rendering anything.
 */
export const driveStrategies = Object.freeze({
  normal: { label: 'Normal', drive: () => 'Normal Drive Capability' },
  sports: { label: 'Sports', drive: () => 'Sports Drive Capability' },
  xyz: { label: 'XYZ', drive: () => 'XYZ Drive Capability' },
});

/** Each vehicle type declares its DEFAULT strategy key (like super(new SportsDriveStrategy())). */
export const vehicles = [
  { id: 'passenger', name: 'Passenger Vehicle', defaultStrategy: 'normal' },
  { id: 'sports', name: 'Sports Vehicle', defaultStrategy: 'sports' },
  { id: 'offroad', name: 'Off-Road Vehicle', defaultStrategy: 'sports' }, // reuses "sports", no duplicate code
  { id: 'goods', name: 'Goods Vehicle', defaultStrategy: 'normal' },
];
