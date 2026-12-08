/**
 * ROLE: Strategy for the payment example.
 * Every payment method exposes the same async contract:
 *   type: string           -> key used by the registry ("UPI", "CARD", "WALLET")
 *   pay(order): Promise<{ success, transactionId, message }>
 * Keeping the SAME return shape for every strategy is LSP: the service never needs
 * to know which concrete strategy it got.
 */
export class PaymentStrategy {
  get type() {
    throw new Error(`${this.constructor.name} must define a type`);
  }

  // eslint-disable-next-line no-unused-vars
  async pay(order) {
    throw new Error(`${this.constructor.name} must implement pay(order)`);
  }
}
