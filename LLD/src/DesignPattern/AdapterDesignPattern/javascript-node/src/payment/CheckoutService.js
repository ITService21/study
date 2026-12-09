/**
 * ROLE: Client. It depends ONLY on the Target contract (pay()).
 * It does not know which SDK is behind the adapter, so switching or adding a
 * provider needs no change here (Open/Closed Principle).
 */
export class CheckoutService {
  #processor;

  constructor(processor) {
    if (typeof processor?.pay !== 'function') {
      throw new TypeError('processor must have a pay() method');
    }
    this.#processor = processor;
  }

  async checkout(order) {
    const result = await this.#processor.pay({ amount: order.amount, customerId: order.customerId });
    return { orderId: order.id, ...result };
  }
}
