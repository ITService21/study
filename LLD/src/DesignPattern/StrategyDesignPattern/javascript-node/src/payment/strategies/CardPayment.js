import { PaymentStrategy } from './PaymentStrategy.js';

/** ROLE: Concrete Strategy. Adds a 2% card fee: a different algorithm, the same contract. */
export class CardPayment extends PaymentStrategy {
  get type() {
    return 'CARD';
  }

  async pay(order) {
    await new Promise((resolve) => setTimeout(resolve, 20));
    const total = (order.amount * 1.02).toFixed(2);
    return { success: true, transactionId: `CARD-${order.id}`, message: `Paid ₹${total} by card (2% fee)` };
  }
}
