/**
 * ROLE: Observable (Subject). A tiny store outside React.
 *
 * subscribe(listener) = add(observer). It RETURNS an unsubscribe function,
 * which is the modern JS/React style (React's useEffect cleanup calls it).
 * Listeners get the new state pushed to them (the push model).
 */
export function createStockStore(initialCount = 0) {
  let state = { count: initialCount };
  const listeners = new Set();

  return {
    getSnapshot: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    addStock(n) {
      const wasOutOfStock = state.count === 0;
      state = { count: Math.max(0, state.count + n) }; // a NEW object, so React sees the change
      listeners.forEach((l) => l(state, { backInStock: wasOutOfStock && state.count > 0 }));
    },
    get listenerCount() {
      return listeners.size;
    },
  };
}

export const iphoneStore = createStockStore(0);
