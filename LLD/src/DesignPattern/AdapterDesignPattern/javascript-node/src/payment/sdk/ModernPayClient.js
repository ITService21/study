/**
 * ROLE: Adaptee 2 (a made-up NEW payment client that we cannot edit).
 * Incompatible because: different method name, amount in RUPEES as a string,
 * and a different response shape ({ ok, data: { txnId }, error }).
 */
export class ModernPayClient {
  async createCharge({ amount, currency, customer }) {
    if (customer === 'blocked-user') {
      return { ok: false, data: null, error: { code: 'CUSTOMER_BLOCKED' } };
    }
    return { ok: true, data: { txnId: `MP-${customer}-${amount}${currency}` }, error: null };
  }
}
