import { WeightMachine } from './WeightMachine.js';

/** ROLE: Concrete Adaptee. Useful behaviour, incompatible interface (pounds). */
export class WeightMachineForBabies extends WeightMachine {
  getWeightInPound() {
    return 28;
  }
}
