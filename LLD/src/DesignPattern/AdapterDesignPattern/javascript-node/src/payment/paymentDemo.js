/**
 * Composition root: the ONLY file that knows the concrete SDKs and adapters.
 * Run with: npm run payment
 */
import { LegacyBankSdk } from './sdk/LegacyBankSdk.js';
import { ModernPayClient } from './sdk/ModernPayClient.js';
import { LegacyBankAdapter } from './adapters/LegacyBankAdapter.js';
import { ModernPayAdapter } from './adapters/ModernPayAdapter.js';
import { CheckoutService } from './CheckoutService.js';

const services = {
  LegacyBank: new CheckoutService(new LegacyBankAdapter(new LegacyBankSdk())),
  ModernPay: new CheckoutService(new ModernPayAdapter(new ModernPayClient())),
};

const orders = [
  { id: 101, amount: 300, customerId: 'ravi', provider: 'LegacyBank' },
  { id: 102, amount: 9000, customerId: 'ravi', provider: 'LegacyBank' },
  { id: 103, amount: 450.5, customerId: 'zoya', provider: 'ModernPay' },
  { id: 104, amount: 120, customerId: 'blocked-user', provider: 'ModernPay' },
];

const results = await Promise.allSettled(orders.map((o) => services[o.provider].checkout(o)));

results.forEach((r, i) => {
  const { id, provider } = orders[i];
  if (r.status === 'rejected') {
    console.log(`Order ${id} [${provider}] -> ERROR: ${r.reason.message}`);
    return;
  }
  const { success, transactionId, message } = r.value;
  console.log(`Order ${id} [${provider}] -> ${success ? 'SUCCESS' : 'FAILED'}: ${message}${transactionId ? ` (${transactionId})` : ''}`);
});
