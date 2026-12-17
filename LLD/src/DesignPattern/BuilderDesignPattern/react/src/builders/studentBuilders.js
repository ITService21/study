// The same Builder + Director as the Java and Node versions, kept small for the UI.

class StudentBuilder {
  constructor() {
    this.data = { rollNumber: 0, age: 0, name: '', fatherName: null, motherName: null, subjects: [] };
  }
  setRollNumber(v) { this.data.rollNumber = Number(v); return this; }
  setAge(v) { this.data.age = Number(v); return this; }
  setName(v) { this.data.name = v.trim(); return this; }
  setFatherName(v) { this.data.fatherName = v.trim() || null; return this; }
  setMotherName(v) { this.data.motherName = v.trim() || null; return this; }
  setSubjects() { throw new Error('a concrete builder must set the subjects'); }
  build() {
    const errors = [];
    if (!(this.data.rollNumber > 0)) errors.push('Roll number must be greater than 0.');
    if (!this.data.name) errors.push('Name is required.');
    if (this.data.age < 0) errors.push('Age cannot be negative.');
    if (errors.length) throw new Error(errors.join(' '));
    return Object.freeze({ ...this.data, subjects: Object.freeze([...this.data.subjects]) });
  }
}

export class EngineeringStudentBuilder extends StudentBuilder {
  setSubjects() { this.data.subjects = ['DSA', 'OS', 'Computer Architecture']; return this; }
}

export class MBAStudentBuilder extends StudentBuilder {
  setSubjects() { this.data.subjects = ['Micro Economics', 'Business Studies', 'Operations Management']; return this; }
}

export const BUILDERS = {
  engineering: () => new EngineeringStudentBuilder(),
  mba: () => new MBAStudentBuilder(),
};

// Director: a preset student for each course, built in a fixed order.
export function directorCreateStudent(course) {
  const builder = BUILDERS[course]();
  return course === 'mba'
    ? builder.setRollNumber(2).setAge(24).setName('Sj').setFatherName('MyFatherName').setMotherName('MyMotherName').setSubjects().build()
    : builder.setRollNumber(1).setAge(22).setName('Sj').setSubjects().build();
}
