import { EmployeeDao } from '../subject/EmployeeDao.js';

/**
 * (extra) ROLE: Proxy (a CACHING proxy). get() checks the cache first and calls
 * the real DAO only on a cache miss. delete() invalidates the cached entry, so
 * the cache never returns a deleted employee. It caches the PROMISE, so two
 * parallel get() calls for the same id share one database call.
 */
export class CachingEmployeeDaoProxy extends EmployeeDao {
  #realDao;
  #cache = new Map();
  hits = 0;

  constructor(realDao) {
    super();
    this.#realDao = realDao;
  }

  async create(client, employee) {
    return this.#realDao.create(client, employee);
  }

  async delete(client, employeeId) {
    this.#cache.delete(employeeId); // invalidate
    return this.#realDao.delete(client, employeeId);
  }

  get(client, employeeId) {
    if (this.#cache.has(employeeId)) {
      this.hits++;
      return this.#cache.get(employeeId);
    }
    const pending = this.#realDao.get(client, employeeId).catch((err) => {
      this.#cache.delete(employeeId); // do not cache failures
      throw err;
    });
    this.#cache.set(employeeId, pending);
    return pending;
  }
}
