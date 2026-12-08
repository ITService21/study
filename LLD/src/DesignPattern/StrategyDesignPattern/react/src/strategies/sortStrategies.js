/**
 * ROLE: Strategy family for sorting a product list.
 * Each strategy is a comparator: the same idea as java.util.Comparator.
 * Adding "Rating: high to low" = add ONE entry; ProductList never changes (OCP).
 */
export const sortStrategies = Object.freeze({
  relevance: { label: 'Relevance', compare: () => 0 },
  priceLowHigh: { label: 'Price: low to high', compare: (a, b) => a.price - b.price },
  priceHighLow: { label: 'Price: high to low', compare: (a, b) => b.price - a.price },
  nameAZ: { label: 'Name: A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
});

/** Pure helper: never mutate props/state, so sort a COPY. */
export function sortProducts(products, strategyKey) {
  const strategy = sortStrategies[strategyKey] ?? sortStrategies.relevance;
  return [...products].sort(strategy.compare);
}
