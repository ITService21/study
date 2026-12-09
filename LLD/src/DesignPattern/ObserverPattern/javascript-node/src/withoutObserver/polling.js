/**
 * THE PROBLEM (before the Observer Pattern): polling.
 * Each customer keeps asking "is it in stock yet?". Most checks are wasted, and
 * the customer learns about the stock late (only at the next check).
 * The alternative without the pattern, a store that calls emailService.send() and
 * smsService.send() directly, is tightly coupled: every new channel edits the store.
 */
export function pollUntilInStock(store, customer, checks) {
  for (let i = 1; i <= checks; i++) {
    if (store.getStockCount() > 0) {
      return `${customer} found stock on check ${i}`;
    }
    if (i === 2) store.setStockCount(5); // stock arrives between check 2 and check 3
  }
  return `${customer} gave up after ${checks} checks`;
}
