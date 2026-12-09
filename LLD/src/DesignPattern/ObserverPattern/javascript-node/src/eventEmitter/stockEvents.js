/**
 * (extra) The idiomatic Node version: EventEmitter IS the Observer Pattern.
 *   emitter.on(event, listener)   = add(observer)
 *   emitter.off(event, listener)  = remove(observer)
 *   emitter.emit(event, data)     = notifySubscribers() with the PUSH model (data is sent)
 * Run with: npm run events
 */
import { EventEmitter } from 'node:events';

class IphoneStock extends EventEmitter {
  #count = 0;

  addStock(n) {
    const wasOutOfStock = this.#count === 0;
    this.#count += n;
    if (wasOutOfStock && this.#count > 0) {
      this.emit('back-in-stock', { product: 'iPhone', count: this.#count });
    }
  }
}

const iphone = new IphoneStock();

const emailListener = ({ product, count }) => console.log(`mail sent to: xyz1@gmail.com -> ${product} back (${count})`);
const smsListener = ({ product }) => console.log(`msg sent to: xyz_username -> ${product} back`);

iphone.on('back-in-stock', emailListener);
iphone.on('back-in-stock', smsListener);
iphone.once('back-in-stock', () => console.log('once(): this listener removes itself after the first event'));

console.log(`listeners: ${iphone.listenerCount('back-in-stock')}`);
iphone.addStock(10);

console.log('\nSMS user unsubscribes, stock runs out, then comes back:');
iphone.off('back-in-stock', smsListener); // forgetting off() is the classic listener memory leak
iphone.addStock(-10);
iphone.addStock(3);
console.log(`listeners: ${iphone.listenerCount('back-in-stock')}`);
