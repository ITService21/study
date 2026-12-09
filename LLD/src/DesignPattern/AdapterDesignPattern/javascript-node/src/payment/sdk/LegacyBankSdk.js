/**
 * ROLE: Adaptee 1 (a made-up OLD bank SDK that we cannot edit).
 * Incompatible because: callback style, amount in PAISE, its own method name,
 * and its own response shape ({ status: 'OK' | 'FAIL', ref, reason }).
 */
export class LegacyBankSdk {
  makeTransfer(amountInPaise, accountRef, callback) {
    setTimeout(() => {
      if (amountInPaise > 5_000_00) {
        callback(null, { status: 'FAIL', ref: null, reason: 'LIMIT_EXCEEDED' });
        return;
      }
      callback(null, { status: 'OK', ref: `BANK-${accountRef}-${amountInPaise}`, reason: null });
    }, 5);
  }
}
