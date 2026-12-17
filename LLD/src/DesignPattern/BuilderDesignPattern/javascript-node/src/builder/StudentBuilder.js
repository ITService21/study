import { Student } from '../model/Student.js';

// ROLE: Builder (abstract). JavaScript has no "abstract" keyword, so the
// constructor and setSubjects() throw if they are not overridden.
export class StudentBuilder {
  constructor() {
    if (new.target === StudentBuilder) {
      throw new TypeError('StudentBuilder is abstract; use a concrete builder');
    }
    this.rollNumber = 0;
    this.age = 0;
    this.name = null;
    this.fatherName = null;
    this.motherName = null;
    this.subjects = [];
  }

  setRollNumber(rollNumber) { this.rollNumber = rollNumber; return this; }
  setAge(age) { this.age = age; return this; }
  setName(name) { this.name = name; return this; }
  setFatherName(fatherName) { this.fatherName = fatherName; return this; }
  setMotherName(motherName) { this.motherName = motherName; return this; }

  setSubjects() {
    throw new Error(`${this.constructor.name} must implement setSubjects()`);
  }

  build() {
    if (this.rollNumber <= 0 || !this.name) {
      throw new Error('rollNumber and name are required');
    }
    return new Student(this);
  }
}
