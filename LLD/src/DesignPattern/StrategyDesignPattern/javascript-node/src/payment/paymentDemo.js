/**
 * Composition root: the ONLY place that knows the concrete classes.
 * Run with: npm run payment   (or: node src/payment/paymentDemo.js)
 *
 * In an Express app the route would look like:
 *   app.post('/checkout', async (req, res, next) => {
 *     try { res.json(await paymentService.checkout(req.body)); }
 *     catch (err) { next(err); }   // unknown type -> 400 via an error middleware
 *   });
 */
import { UpiPayment } from './strategies/UpiPayment.js';
import { CardPayment } from './strategies/CardPayment.js';
import { WalletPayment } from './strategies/WalletPayment.js';
import { PaymentStrategyRegistry } from './paymentStrategyRegistry.js';
import { PaymentService } from './PaymentService.js';

const walletBalances = new Map([['u1', 500]]);

const registry = new PaymentStrategyRegistry([
  new UpiPayment(),
  new CardPayment(),
  new WalletPayment(walletBalances),
]);
const paymentService = new PaymentService(registry);

const orders = [
  { id: 101, userId: 'u1', amount: 300, paymentType: 'UPI', upiId: 'ravi@okbank' },
  { id: 102, userId: 'u1', amount: 1000, paymentType: 'CARD' },
  { id: 103, userId: 'u1', amount: 400, paymentType: 'WALLET' },
  { id: 104, userId: 'u1', amount: 400, paymentType: 'WALLET' },
  { id: 105, userId: 'u1', amount: 50, paymentType: 'NETBANKING' },
];

console.log(`Supported types: ${registry.supportedTypes().join(', ')}\n`);

// Promise.allSettled: one failing order must not stop the others.
// The WALLET orders run concurrently too; the balance check and update happen in the
// same synchronous turn (no await in between), so Node's single thread keeps it safe.
const results = await Promise.allSettled(orders.map((order) => paymentService.checkout(order)));

results.forEach((result, i) => {
  if (result.status === 'fulfilled') {
    const r = result.value;
    console.log(`Order ${r.orderId} [${r.type}] -> ${r.success ? 'SUCCESS' : 'FAILED'}: ${r.message}`);
  } else {
    console.log(`Order ${orders[i].id} [${orders[i].paymentType}] -> ERROR: ${result.reason.message}`);
  }
});
