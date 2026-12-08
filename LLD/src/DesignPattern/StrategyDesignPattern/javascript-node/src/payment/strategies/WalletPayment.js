import { PaymentStrategy } from './PaymentStrategy.js';

/**
 * ROLE: Concrete Strategy with its own dependency (the wallet balance store).
 * A strategy can receive dependencies through its own constructor (DI again).
 */
export class WalletPayment extends PaymentStrategy {
  #balances;

  constructor(balances) {
    super();
    this.#balances = balances;
  }

  get type() {
    return 'WALLET';
  }

  async pay(order) {
    const balance = this.#balances.get(order.userId) ?? 0;
    if (balance < order.amount) {
      return { success: false, transactionId: null, message: `Insufficient wallet balance (₹${balance})` };
    }
    this.#balances.set(order.userId, balance - order.amount);
    return { success: true, transactionId: `WAL-${order.id}`, message: `Paid ₹${order.amount} from wallet` };
  }
}
