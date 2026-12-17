import { createStudentOld } from './withoutBuilder/telescoping.js';
import { EngineeringStudentBuilder } from './builder/EngineeringStudentBuilder.js';
import { MBAStudentBuilder } from './builder/MBAStudentBuilder.js';
import { StudentBuilder } from './builder/StudentBuilder.js';
import { Director } from './director/Director.js';
import { createStudent, studentBuilder } from './functional/optionsObject.js';

console.log('=== WITHOUT Builder (positional arguments) ===');
console.log(createStudentOld(1, 22, 'Sj', null, null, null), '<- which null is which?');

console.log('\n=== WITH Builder + Director ===');
console.log(new Director(new EngineeringStudentBuilder()).createStudent());
console.log(new Director(new MBAStudentBuilder()).createStudent());

console.log('\n=== WITH Builder, without Director ===');
const custom = new EngineeringStudentBuilder().setRollNumber(7).setName('Asha').setMotherName('Meera').setSubjects().build();
console.log(custom, '| frozen:', Object.isFrozen(custom));

console.log('\n=== Validation and the "abstract" guard ===');
for (const attempt of [() => new MBAStudentBuilder().setAge(30).build(), () => new StudentBuilder()]) {
  try { attempt(); } catch (e) { console.log('Rejected:', e.message); }
}

console.log('\n=== Functional: options object and a closure builder ===');
console.log(createStudent({ rollNumber: 3, name: 'Ravi', motherName: 'Lata' }));
console.log(studentBuilder().rollNumber(4).name('Neha').subject('Physics').subject('Maths').build());
