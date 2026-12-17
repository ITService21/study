import { StudentBuilder } from './StudentBuilder.js';

// ROLE: Concrete Builder.
export class MBAStudentBuilder extends StudentBuilder {
  setSubjects() {
    this.subjects = ['Micro Economics', 'Business Studies', 'Operations Management'];
    return this;
  }
}
