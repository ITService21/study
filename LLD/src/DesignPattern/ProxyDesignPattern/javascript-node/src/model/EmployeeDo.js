/** Data object (DTO): carries the employee's id and name. Frozen, like Java's final fields. */
export class EmployeeDo {
  constructor(id, name) {
    this.id = id;
    this.name = name;
    Object.freeze(this);
  }

  toString() {
    return `EmployeeDo{id=${this.id}, name='${this.name}'}`;
  }
}
