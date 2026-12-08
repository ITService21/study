/**
 * ROLE: Context. The service contains NO if/else on the payment type.
 * It depends on the registry abstraction (DIP), which is injected (DI).
 */
export class PaymentService {
  #registry;

  constructor(registry) {
    this.#registry = registry;
  }

  async checkout(order) {
    const strategy = this.#registry.get(order.paymentType);
    const result = await strategy.pay(order);
    return { orderId: order.id, type: order.paymentType, ...result };
  }
}
