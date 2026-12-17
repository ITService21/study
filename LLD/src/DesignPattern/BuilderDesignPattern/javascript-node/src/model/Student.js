// ROLE: Product. Created only from a builder; frozen so it cannot change later.
export class Student {
  constructor(builder) {
    this.rollNumber = builder.rollNumber;
    this.age = builder.age;
    this.name = builder.name;
    this.fatherName = builder.fatherName;
    this.motherName = builder.motherName;
    this.subjects = Object.freeze([...(builder.subjects ?? [])]);
    Object.freeze(this);
  }
}
