import { useEffect, useState } from 'react';

/**
 * ROLE: Concrete Observer. While "Notify me" is on, the customer is subscribed.
 * The useEffect cleanup unsubscribes when the toggle is turned off or the
 * component unmounts; forgetting it is the classic listener memory leak.
 */
export function NotifyMeCustomer({ name, channel, store, onNotify }) {
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (!subscribed) return undefined;
    const unsubscribe = store.subscribe((state, { backInStock }) => {
      if (backInStock) onNotify(`${channel} to ${name}: iPhone is back in stock (${state.count} left)`);
    });
    return unsubscribe;
  }, [subscribed, store, name, channel, onNotify]);

  return (
    <div className="card">
      <strong>{name}</strong> ({channel})
      <div>
        <label>
          <input type="checkbox" checked={subscribed} onChange={(e) => setSubscribed(e.target.checked)} /> Notify me
        </label>
      </div>
    </div>
  );
}
