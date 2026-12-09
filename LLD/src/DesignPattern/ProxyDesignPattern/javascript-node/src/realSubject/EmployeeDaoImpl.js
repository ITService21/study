import { EmployeeDao } from '../subject/EmployeeDao.js';

/** ROLE: RealSubject. Does the real work; a Map simulates the database table. */
export class EmployeeDaoImpl extends EmployeeDao {
  #employees = new Map();
  dbCalls = 0; // counted so the caching proxy can show that it saves calls

  async create(client, employee) {
    if (!employee) throw new TypeError('Employee data cannot be null.');
    if (this.#employees.has(employee.id)) throw new Error(`Employee already exists with id: ${employee.id}`);
    this.dbCalls++;
    this.#employees.set(employee.id, employee);
    console.log(`REAL DAO: Employee created: ${employee}`);
  }

  async delete(client, employeeId) {
    this.dbCalls++;
    if (!this.#employees.delete(employeeId)) throw new Error(`Employee not found with id: ${employeeId}`);
    console.log(`REAL DAO: Employee deleted with id: ${employeeId}`);
  }

  async get(client, employeeId) {
    this.dbCalls++;
    const employee = this.#employees.get(employeeId);
    if (!employee) throw new Error(`Employee not found with id: ${employeeId}`);
    console.log(`REAL DAO: Employee fetched with id: ${employeeId}`);
    return employee;
  }
}
