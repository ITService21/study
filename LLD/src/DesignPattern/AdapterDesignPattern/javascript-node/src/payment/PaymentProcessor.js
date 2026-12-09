/**
 * ROLE: Target. Our app only knows this contract:
 *   async pay({ amount, customerId }) -> { success, transactionId, message }
 * The amount is always a number in rupees.
 */
export class PaymentProcessor {
  constructor() {
    if (new.target === PaymentProcessor) {
      throw new TypeError('PaymentProcessor is abstract; extend it instead of instantiating it');
    }
  }

  // eslint-disable-next-line no-unused-vars
  async pay({ amount, customerId }) {
    throw new Error(`${this.constructor.name} must implement pay()`);
  }
}
