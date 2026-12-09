import { WeightMachineAdapter } from './WeightMachineAdapter.js';

const POUND_TO_KG = 0.45;

/**
 * ROLE: Adapter (object adapter = composition).
 *
 * It IS-A WeightMachineAdapter (Target) and HAS-A weight machine (Adaptee),
 * which it receives through the constructor. getWeightInKg() delegates to the
 * adaptee and translates pounds into kilograms.
 *
 * Duck typing: anything with a getWeightInPound() method can be adapted.
 * The guard fails fast instead of crashing later with "... is not a function".
 */
export class WeightMachineAdapterImpl extends WeightMachineAdapter {
  #weightMachine; // private field (ES2022): the client cannot reach the adaptee

  constructor(weightMachine) {
    super();
    if (typeof weightMachine?.getWeightInPound !== 'function') {
      throw new TypeError('weightMachine must have a getWeightInPound() method');
    }
    this.#weightMachine = weightMachine;
  }

  getWeightInKg() {
    const weightInPound = this.#weightMachine.getWeightInPound();
    return Number((weightInPound * POUND_TO_KG).toFixed(2)); // round off floating-point noise
  }
}
