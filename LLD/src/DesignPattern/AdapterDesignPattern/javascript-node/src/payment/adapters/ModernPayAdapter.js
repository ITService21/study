import { PaymentProcessor } from '../PaymentProcessor.js';

/**
 * ROLE: Adapter for ModernPayClient.
 * It translates: our request -> createCharge() arguments, its response -> our response.
 */
export class ModernPayAdapter extends PaymentProcessor {
  #client;

  constructor(client) {
    super();
    this.#client = client;
  }

  async pay({ amount, customerId }) {
    const res = await this.#client.createCharge({ amount: amount.toFixed(2), currency: 'INR', customer: customerId });
    return res.ok
      ? { success: true, transactionId: res.data.txnId, message: `Paid ₹${amount} via ModernPay` }
      : { success: false, transactionId: null, message: `ModernPay refused: ${res.error.code}` };
  }
}
