/**
 * ROLE: Strategy (the common "interface").
 *
 * JavaScript has no `interface` keyword, so we use an abstract base class:
 *  - `new DriveStrategy()` directly is blocked with `new.target`.
 *  - `drive()` throws if a subclass forgets to implement it.
 * (In TypeScript you would write: `interface DriveStrategy { drive(): string }`.)
 */
export class DriveStrategy {
  constructor() {
    if (new.target === DriveStrategy) {
      throw new TypeError('DriveStrategy is abstract; extend it instead of instantiating it');
    }
  }

  /** @returns {string} */
  drive() {
    throw new Error(`${this.constructor.name} must implement drive()`);
  }
}
