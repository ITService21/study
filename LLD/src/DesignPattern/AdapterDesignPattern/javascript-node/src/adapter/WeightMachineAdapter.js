/**
 * ROLE: Target (the interface the CLIENT expects). The client asks for kilograms.
 * (In TypeScript you would write: `interface WeightMachineAdapter { getWeightInKg(): number }`.)
 */
export class WeightMachineAdapter {
  constructor() {
    if (new.target === WeightMachineAdapter) {
      throw new TypeError('WeightMachineAdapter is abstract; extend it instead of instantiating it');
    }
  }

  /** @returns {number} weight in kilograms */
  getWeightInKg() {
    throw new Error(`${this.constructor.name} must implement getWeightInKg()`);
  }
}
