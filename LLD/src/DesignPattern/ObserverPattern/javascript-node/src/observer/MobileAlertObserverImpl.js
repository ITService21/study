import { NotificationAlertObserver } from './NotificationAlertObserver.js';

/** ROLE: Concrete Observer that sends a mobile message (pull model, like EmailAlertObserverImpl). */
export class MobileAlertObserverImpl extends NotificationAlertObserver {
  #userName;
  #observable;

  constructor(userName, observable) {
    super();
    this.#userName = userName;
    this.#observable = observable;
  }

  update() {
    this.#sendMsgOnMobile(this.#userName, `product is in stock hurry up! (${this.#observable.getStockCount()} left)`);
  }

  #sendMsgOnMobile(userName, msg) {
    console.log(`msg sent to: ${userName} -> ${msg}`);
  }
}
