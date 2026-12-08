import { useMemo, useState } from 'react';
import { sortStrategies, sortProducts } from '../../strategies/sortStrategies.js';

const PRODUCTS = [
  { id: 1, name: 'Camlin Marker', price: 50 },
  { id: 2, name: 'Apsara Pencil', price: 10 },
  { id: 3, name: 'Reynolds Pen', price: 25 },
  { id: 4, name: 'Classmate Notebook', price: 60 },
];

/**
 * ROLE: Context. No if/else or switch on the sort type: it looks up the strategy.
 * useMemo re-sorts only when the products or the chosen strategy change.
 */
export function ProductList({ products = PRODUCTS }) {
  const [sortKey, setSortKey] = useState('relevance');
  const sorted = useMemo(() => sortProducts(products, sortKey), [products, sortKey]);

  return (
    <div>
      <label>
        Sort by{' '}
        <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
          {Object.entries(sortStrategies).map(([key, s]) => (
            <option key={key} value={key}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <ul>
        {sorted.map((p) => (
          <li key={p.id}>
            {p.name} — ₹{p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
