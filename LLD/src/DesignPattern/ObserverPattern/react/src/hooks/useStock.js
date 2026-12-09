import { useSyncExternalStore } from 'react';

/**
 * useSyncExternalStore is React's built-in way to OBSERVE an external store:
 * React subscribes on mount, unsubscribes on unmount, and re-renders when
 * getSnapshot() returns a new object.
 */
export function useStock(store) {
  return useSyncExternalStore(store.subscribe, store.getSnapshot);
}
