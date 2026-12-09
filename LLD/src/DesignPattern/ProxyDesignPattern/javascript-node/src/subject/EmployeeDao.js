/**
 * ROLE: Subject (the common "interface" of the real object and the proxy).
 * Every method is async, because a real DAO talks to a database.
 */
export class EmployeeDao {
  constructor() {
    if (new.target === EmployeeDao) {
      throw new TypeError('EmployeeDao is abstract; extend it instead of instantiating it');
    }
  }

  async create(client, employee) { throw new Error(`${this.constructor.name} must implement create()`); }
  async delete(client, employeeId) { throw new Error(`${this.constructor.name} must implement delete()`); }
  async get(client, employeeId) { throw new Error(`${this.constructor.name} must implement get()`); }
}
