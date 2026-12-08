import { NormalDriveStrategy } from '../strategy/NormalDriveStrategy.js';
import { SportsDriveStrategy } from '../strategy/SportsDriveStrategy.js';
import { XYZDriveStrategy } from '../strategy/XYZDriveStrategy.js';

/**
 * (extra) Strategy + Factory / registry: pick a strategy by key, no if/else.
 * A Map is used instead of a plain object so that keys such as "__proto__"
 * cannot cause prototype-pollution bugs.
 */
const strategies = new Map([
  ['NORMAL', new NormalDriveStrategy()],
  ['SPORTS', new SportsDriveStrategy()],
  ['XYZ', new XYZDriveStrategy()],
]);

export function getDriveStrategy(mode) {
  const strategy = strategies.get(mode);
  if (!strategy) {
    throw new Error(`Unknown drive mode: ${mode}`);
  }
  return strategy;
}

/** Open for extension: register a new strategy at startup without editing this file's logic. */
export function registerDriveStrategy(mode, strategy) {
  strategies.set(mode, strategy);
}
