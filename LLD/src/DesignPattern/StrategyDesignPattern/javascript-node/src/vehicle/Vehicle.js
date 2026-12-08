/**
 * ROLE: Context.
 *
 * Vehicle HAS-A drive strategy (composition) and receives it through the
 * constructor (constructor injection). It never does `new NormalDriveStrategy()`
 * itself, so it is not bound to one behaviour.
 *
 * Duck typing: anything with a `drive()` method works as a strategy, including a
 * plain object `{ drive: () => '...' }`. The check below fails fast instead of
 * crashing later with "drive is not a function".
 */
export class Vehicle {
  #driveStrategy; // private field (ES2022): outside code cannot replace it directly

  constructor(driveStrategy) {
    this.setDriveStrategy(driveStrategy);
  }

  /** (extra) setter injection: switch the behaviour at runtime. */
  setDriveStrategy(driveStrategy) {
    if (typeof driveStrategy?.drive !== 'function') {
      throw new TypeError('driveStrategy must have a drive() method');
    }
    this.#driveStrategy = driveStrategy;
  }

  /** Delegation: the Vehicle asks the strategy to do the work. */
  drive() {
    return this.#driveStrategy.drive();
  }
}
