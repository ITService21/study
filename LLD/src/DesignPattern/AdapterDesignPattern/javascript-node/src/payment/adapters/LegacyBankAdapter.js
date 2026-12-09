import { PaymentProcessor } from '../PaymentProcessor.js';

/**
 * ROLE: Adapter for LegacyBankSdk.
 * It translates: rupees -> paise, callback -> Promise, its response -> our response.
 */
export class LegacyBankAdapter extends PaymentProcessor {
  #sdk;

  constructor(sdk) {
    super();
    this.#sdk = sdk;
  }

  pay({ amount, customerId }) {
    const amountInPaise = Math.round(amount * 100);
    return new Promise((resolve, reject) => {
      this.#sdk.makeTransfer(amountInPaise, customerId, (err, res) => {
        if (err) return reject(err);
        resolve(
          res.status === 'OK'
            ? { success: true, transactionId: res.ref, message: `Paid ₹${amount} via LegacyBank` }
            : { success: false, transactionId: null, message: `LegacyBank refused: ${res.reason}` },
        );
      });
    });
  }
}
