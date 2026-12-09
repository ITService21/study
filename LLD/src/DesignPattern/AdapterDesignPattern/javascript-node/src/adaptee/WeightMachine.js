/**
 * ROLE: Adaptee (the existing interface that we cannot change). It gives pounds.
 *
 * JavaScript has no `interface` keyword, so we use an abstract base class:
 *  - `new WeightMachine()` directly is blocked with `new.target`.
 *  - `getWeightInPound()` throws if a subclass forgets to implement it.
 */
export class WeightMachine {
  constructor() {
    if (new.target === WeightMachine) {
      throw new TypeError('WeightMachine is abstract; extend it instead of instantiating it');
    }
  }

  /** @returns {number} weight in pounds */
  getWeightInPound() {
    throw new Error(`${this.constructor.name} must implement getWeightInPound()`);
  }
}
