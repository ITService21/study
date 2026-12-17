import { StudentBuilder } from './StudentBuilder.js';

// ROLE: Concrete Builder.
export class EngineeringStudentBuilder extends StudentBuilder {
  setSubjects() {
    this.subjects = ['DSA', 'OS', 'Computer Architecture'];
    return this;
  }
}
