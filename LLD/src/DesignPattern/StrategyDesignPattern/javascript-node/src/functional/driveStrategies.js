/**
 * The IDIOMATIC JavaScript version: functions are first-class, so a strategy can
 * simply be a function, and the "family of strategies" can be a frozen object.
 * No classes are needed. This is the style interviewers expect in JS/React code.
 */
export const driveStrategies = Object.freeze({
  normal: () => 'Normal Drive Capability',
  sports: () => 'Sports Drive Capability',
  xyz: () => 'XYZ Drive Capability',
});

/** The "context" is just a function that receives the strategy (dependency injection). */
export function createVehicle(name, driveStrategy) {
  return {
    name,
    drive: () => driveStrategy(),
  };
}
