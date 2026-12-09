import { NotificationAlertObserver } from './NotificationAlertObserver.js';

/**
 * ROLE: Concrete Observer. It keeps a reference to the observable it watches,
 * so in update() it can PULL the current stock count (the pull model).
 */
export class EmailAlertObserverImpl extends NotificationAlertObserver {
  #emailId;
  #observable;

  constructor(emailId, observable) {
    super();
    this.#emailId = emailId;
    this.#observable = observable;
  }

  update() {
    this.#sendMail(this.#emailId, `product is in stock hurry up! (${this.#observable.getStockCount()} left)`);
  }

  #sendMail(emailId, msg) {
    console.log(`mail sent to: ${emailId} -> ${msg}`);
  }
}
