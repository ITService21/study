/**
 * ROLE: Observer (also called the Subscriber or the Listener) — the "interface".
 * (In TypeScript you would write: `interface NotificationAlertObserver { update(): void }`.)
 */
export class NotificationAlertObserver {
  constructor() {
    if (new.target === NotificationAlertObserver) {
      throw new TypeError('NotificationAlertObserver is abstract; extend it instead of instantiating it');
    }
  }

  update() {
    throw new Error(`${this.constructor.name} must implement update()`);
  }
}
