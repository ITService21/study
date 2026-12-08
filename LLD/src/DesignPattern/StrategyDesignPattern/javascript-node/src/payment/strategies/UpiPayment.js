import { PaymentStrategy } from './PaymentStrategy.js';

/** ROLE: Concrete Strategy. Simulates calling a UPI gateway (network I/O -> async). */
export class UpiPayment extends PaymentStrategy {
  get type() {
    return 'UPI';
  }

  async pay(order) {
    if (!order.upiId) {
      return { success: false, transactionId: null, message: 'UPI id is required' };
    }
    await new Promise((resolve) => setTimeout(resolve, 20)); // fake gateway latency
    return { success: true, transactionId: `UPI-${order.id}`, message: `Paid ₹${order.amount} via UPI` };
  }
}
