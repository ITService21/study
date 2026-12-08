/**
 * Registry (Strategy + Factory). Built from a LIST of strategies, so adding a new
 * payment method means passing one more object here; PaymentService never changes.
 * (In NestJS this list would come from DI providers; in Spring from List<PaymentStrategy>.)
 */
export class PaymentStrategyRegistry {
  #strategies = new Map();

  constructor(strategies) {
    for (const strategy of strategies) {
      if (this.#strategies.has(strategy.type)) {
        throw new Error(`Duplicate payment strategy for type ${strategy.type}`);
      }
      this.#strategies.set(strategy.type, strategy);
    }
  }

  get(type) {
    const strategy = this.#strategies.get(type);
    if (!strategy) {
      throw new Error(`Unsupported payment type: ${type}`);
    }
    return strategy;
  }

  supportedTypes() {
    return [...this.#strategies.keys()];
  }
}
