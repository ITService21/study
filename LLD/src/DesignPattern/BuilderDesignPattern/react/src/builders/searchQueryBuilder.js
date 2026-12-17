// A real React use: build a search URL from many optional filters.
// Empty filters are skipped, so the URL only has what the user chose.
export class SearchQueryBuilder {
  #params = new URLSearchParams();

  constructor(basePath) { this.basePath = basePath; }

  text(q) { if (q.trim()) this.#params.set('q', q.trim()); return this; }
  category(c) { if (c) this.#params.set('category', c); return this; }
  priceRange(min, max) {
    if (min !== '' && max !== '' && Number(min) > Number(max)) throw new Error('Minimum price is more than maximum price.');
    if (min !== '') this.#params.set('minPrice', min);
    if (max !== '') this.#params.set('maxPrice', max);
    return this;
  }
  inStockOnly(flag) { if (flag) this.#params.set('inStock', 'true'); return this; }
  sortBy(field) { if (field) this.#params.set('sort', field); return this; }

  build() {
    const qs = this.#params.toString();
    return qs ? `${this.basePath}?${qs}` : this.basePath;
  }
}
