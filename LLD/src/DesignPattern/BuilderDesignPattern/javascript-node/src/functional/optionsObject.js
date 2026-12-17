// The idiomatic JavaScript answer to "many optional parameters":
// one options object with defaults. Named fields solve the readability problem,
// so a full Builder class is often not needed in JS.
// A Builder is still useful when the object is built step by step,
// across several places, or when build() must validate the whole result.
export function createStudent({
  rollNumber,
  name,
  age = 0,
  fatherName = null,
  motherName = null,
  subjects = [],
} = {}) {
  if (!rollNumber || !name) throw new Error('rollNumber and name are required');
  return Object.freeze({ rollNumber, name, age, fatherName, motherName, subjects: Object.freeze([...subjects]) });
}

// A tiny "fluent" builder made with closures instead of a class.
export function studentBuilder() {
  const data = { subjects: [] };
  const api = {
    rollNumber: (v) => ((data.rollNumber = v), api),
    name: (v) => ((data.name = v), api),
    age: (v) => ((data.age = v), api),
    subject: (s) => (data.subjects.push(s), api),
    build: () => createStudent(data),
  };
  return api;
}
