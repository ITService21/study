import { StocksObservable } from './StocksObservable.js';

/**
 * ROLE: Concrete Observable. It keeps the list of observers and notifies them
 * when the iPhone comes back in stock (the stock count goes from 0 to more than 0).
 *
 * Two fixes compared with the Java version in ../java/Observable/IphoneObservableImpl.java:
 *  1. The state is changed FIRST and observers are notified AFTER, so an observer
 *     that calls getStockCount() in update() reads the new count (10), not 0.
 *  2. Observers are notified only when stock really arrives (0 -> positive),
 *     so setStockCount(0) does not send a false "in stock" alert.
 */
export class IphoneObservableImpl extends StocksObservable {
  #observers = new Set(); // a Set ignores duplicate subscriptions of the same observer
  #stockCount = 0;

  add(observer) {
    if (typeof observer?.update !== 'function') {
      throw new TypeError('observer must have an update() method');
    }
    this.#observers.add(observer);
  }

  remove(observer) {
    this.#observers.delete(observer);
  }

  notifySubscribers() {
    // Iterate over a COPY, so an observer may unsubscribe itself inside update()
    // without breaking the loop. One failing observer must not stop the others.
    for (const observer of [...this.#observers]) {
      try {
        observer.update();
      } catch (err) {
        console.error(`Observer ${observer.constructor.name} failed: ${err.message}`);
      }
    }
  }

  setStockCount(newStockAdded) {
    const wasOutOfStock = this.#stockCount === 0;
    this.#stockCount += newStockAdded; // 1. change the state
    if (wasOutOfStock && this.#stockCount > 0) {
      this.notifySubscribers(); // 2. then notify
    }
  }

  getStockCount() {
    return this.#stockCount;
  }

  get observerCount() {
    return this.#observers.size;
  }
}
