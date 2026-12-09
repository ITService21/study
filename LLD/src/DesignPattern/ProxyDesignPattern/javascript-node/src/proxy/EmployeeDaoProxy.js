import { EmployeeDao } from '../subject/EmployeeDao.js';

export class AccessDeniedError extends Error {
  constructor(message) {
    super(message);
    this.name = 'AccessDeniedError';
  }
}

/**
 * ROLE: Proxy (a PROTECTION proxy). It IS-A EmployeeDao and HAS-A real EmployeeDao.
 * ADMIN can create, delete and read; USER can only read.
 * A denied call never reaches the real DAO.
 * (Production: take the role from the authenticated session, never from the caller.)
 */
export class EmployeeDaoProxy extends EmployeeDao {
  #realDao;

  constructor(realDao) {
    super();
    this.#realDao = realDao;
  }

  #requireRole(client, allowed, action) {
    if (!allowed.includes(String(client).toUpperCase())) {
      throw new AccessDeniedError(`Access denied: ${client} cannot ${action}.`);
    }
  }

  async create(client, employee) {
    this.#requireRole(client, ['ADMIN'], 'create employees');
    return this.#realDao.create(client, employee);
  }

  async delete(client, employeeId) {
    this.#requireRole(client, ['ADMIN'], 'delete employees');
    return this.#realDao.delete(client, employeeId);
  }

  async get(client, employeeId) {
    this.#requireRole(client, ['ADMIN', 'USER'], 'read employees');
    return this.#realDao.get(client, employeeId);
  }
}
