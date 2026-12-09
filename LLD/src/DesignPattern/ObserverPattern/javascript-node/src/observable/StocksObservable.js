/**
 * ROLE: Observable (also called the Subject or the Publisher) — the "interface".
 *
 * JavaScript has no `interface` keyword, so we use an abstract base class:
 *  - `new StocksObservable()` directly is blocked with `new.target`.
 *  - every method throws if a subclass forgets to implement it.
 */
export class StocksObservable {
  constructor() {
    if (new.target === StocksObservable) {
      throw new TypeError('StocksObservable is abstract; extend it instead of instantiating it');
    }
  }

  add(observer) { throw new Error(`${this.constructor.name} must implement add()`); }
  remove(observer) { throw new Error(`${this.constructor.name} must implement remove()`); }
  notifySubscribers() { throw new Error(`${this.constructor.name} must implement notifySubscribers()`); }
  setStockCount(newStockAdded) { throw new Error(`${this.constructor.name} must implement setStockCount()`); }
  getStockCount() { throw new Error(`${this.constructor.name} must implement getStockCount()`); }
}
