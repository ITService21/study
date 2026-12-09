/**
 * ROLE: Client (like Store.java). Run with: npm start   (or: node src/index.js)
 */
import { IphoneObservableImpl } from './observable/IphoneObservableImpl.js';
import { EmailAlertObserverImpl } from './observer/EmailAlertObserverImpl.js';
import { MobileAlertObserverImpl } from './observer/MobileAlertObserverImpl.js';
import { NotificationAlertObserver } from './observer/NotificationAlertObserver.js';
import { pollUntilInStock } from './withoutObserver/polling.js';

console.log('=== WITHOUT Observer Pattern (polling) ===');
console.log(pollUntilInStock(new IphoneObservableImpl(), 'xyz1', 5));

console.log('\n=== WITH Observer Pattern (the video\'s example) ===');
const iphoneStockObservable = new IphoneObservableImpl();
const observer1 = new EmailAlertObserverImpl('xyz1@gmail.com', iphoneStockObservable);
const observer2 = new EmailAlertObserverImpl('xyz2@gmail.com', iphoneStockObservable);
const observer3 = new MobileAlertObserverImpl('xyz_username', iphoneStockObservable);
iphoneStockObservable.add(observer1);
iphoneStockObservable.add(observer2);
iphoneStockObservable.add(observer3);
iphoneStockObservable.setStockCount(10);

console.log('\n=== More stock while already in stock (no alert expected) ===');
iphoneStockObservable.setStockCount(5);
console.log(`stock is now ${iphoneStockObservable.getStockCount()}, no one was notified`);

console.log('\n=== (extra) Unsubscribe, sell out, restock ===');
iphoneStockObservable.remove(observer2);
iphoneStockObservable.setStockCount(-15);
iphoneStockObservable.setStockCount(4);

console.log('\n=== (extra) Duck typing + a failing observer does not stop the others ===');
const shop = new IphoneObservableImpl();
shop.add({ update: () => { throw new Error('SMTP server down'); } });
shop.add({ update: () => console.log('plain-object observer notified') });
shop.setStockCount(1);

console.log('\n=== (extra) Guard rails ===');
try {
  new NotificationAlertObserver();
} catch (e) {
  console.log(`new NotificationAlertObserver() -> ${e.message}`);
}
try {
  shop.add({});
} catch (e) {
  console.log(`shop.add({}) -> ${e.message}`);
}
