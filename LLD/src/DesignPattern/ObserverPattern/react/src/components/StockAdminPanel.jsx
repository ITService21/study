import { useStock } from '../hooks/useStock.js';

/** The admin changes the observable's state; it does not know who is subscribed. */
export function StockAdminPanel({ store }) {
  const { count } = useStock(store);
  return (
    <div>
      <p>
        iPhone stock: <strong>{count}</strong> {count === 0 ? '(out of stock)' : ''}
      </p>
      <button type="button" onClick={() => store.addStock(10)}>Add 10</button>{' '}
      <button type="button" onClick={() => store.addStock(-count)}>Sell out</button>
    </div>
  );
}
