/**
 * ROLE: Proxy (caching). Same interface again. get() answers from the cache when
 * it can; remove() invalidates the cached entry. This is the idea behind
 * TanStack Query / SWR caches, in miniature.
 */
export function createCachingProxy(api) {
  const cache = new Map();
  const info = { hits: 0 };
  return {
    info,
    get(role, id) {
      if (cache.has(id)) {
        info.hits++;
        return cache.get(id);
      }
      const p = api.get(role, id).catch((err) => {
        cache.delete(id); // never cache a failure
        throw err;
      });
      cache.set(id, p);
      return p;
    },
    async remove(role, id) {
      cache.delete(id);
      return api.remove(role, id);
    },
  };
}
