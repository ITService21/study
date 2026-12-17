import { EngineeringStudentBuilder } from '../builder/EngineeringStudentBuilder.js';
import { MBAStudentBuilder } from '../builder/MBAStudentBuilder.js';

// ROLE: Director. Knows the order of steps for the standard students.
export class Director {
  constructor(studentBuilder) {
    this.studentBuilder = studentBuilder;
  }

  createStudent() {
    if (this.studentBuilder instanceof EngineeringStudentBuilder) {
      return this.#createEngineeringStudent();
    }
    if (this.studentBuilder instanceof MBAStudentBuilder) {
      return this.#createMBAStudent();
    }
    return null;
  }

  #createEngineeringStudent() {
    return this.studentBuilder.setRollNumber(1).setAge(22).setName('Sj').setSubjects().build();
  }

  #createMBAStudent() {
    return this.studentBuilder
      .setRollNumber(2)
      .setAge(24)
      .setName('Sj')
      .setFatherName('MyFatherName')
      .setMotherName('MyMotherName')
      .setSubjects()
      .build();
  }
}
