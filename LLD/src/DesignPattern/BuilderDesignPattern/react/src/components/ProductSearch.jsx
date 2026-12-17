import { useMemo, useState } from 'react';
import { SearchQueryBuilder } from '../builders/searchQueryBuilder.js';

export function ProductSearch() {
  const [f, setF] = useState({ q: '', category: '', min: '', max: '', inStock: false, sort: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  // A fresh builder on every render: builders are cheap, short-lived objects.
  const { url, error } = useMemo(() => {
    try {
      const built = new SearchQueryBuilder('/api/products')
        .text(f.q)
        .category(f.category)
        .priceRange(f.min, f.max)
        .inStockOnly(f.inStock)
        .sortBy(f.sort)
        .build();
      return { url: built, error: '' };
    } catch (e) {
      return { url: '', error: e.message };
    }
  }, [f]);

  return (
    <div>
      <label>Search <input value={f.q} onChange={set('q')} /></label>
      <label>
        Category{' '}
        <select value={f.category} onChange={set('category')}>
          <option value="">Any</option>
          <option value="books">Books</option>
          <option value="laptops">Laptops</option>
        </select>
      </label>
      <label>Min price <input type="number" value={f.min} onChange={set('min')} /></label>
      <label>Max price <input type="number" value={f.max} onChange={set('max')} /></label>
      <label><input type="checkbox" checked={f.inStock} onChange={set('inStock')} /> In stock only</label>
      <label>
        Sort{' '}
        <select value={f.sort} onChange={set('sort')}>
          <option value="">Default</option>
          <option value="price">Price</option>
          <option value="rating">Rating</option>
        </select>
      </label>
      {error ? <p className="error">{error}</p> : <pre>GET {url}</pre>}
    </div>
  );
}
