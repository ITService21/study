import { useState } from 'react';
import { BUILDERS, directorCreateStudent } from '../builders/studentBuilders.js';

const EMPTY = { course: 'engineering', rollNumber: '', age: '', name: '', fatherName: '', motherName: '' };

export function StudentForm() {
  const [form, setForm] = useState(EMPTY);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  function handleBuild(e) {
    e.preventDefault();
    try {
      // The client chooses the steps itself (no Director).
      const student = BUILDERS[form.course]()
        .setRollNumber(form.rollNumber)
        .setAge(form.age || 0)
        .setName(form.name)
        .setFatherName(form.fatherName)
        .setMotherName(form.motherName)
        .setSubjects()
        .build();
      setResult(student);
      setError('');
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  }

  function handlePreset() {
    setResult(directorCreateStudent(form.course));
    setError('');
  }

  return (
    <form onSubmit={handleBuild}>
      <label>
        Course{' '}
        <select value={form.course} onChange={update('course')}>
          <option value="engineering">Engineering</option>
          <option value="mba">MBA</option>
        </select>
      </label>
      <br />
      {['rollNumber', 'age', 'name', 'fatherName', 'motherName'].map((field) => (
        <label key={field}>
          {field}{' '}
          <input value={form[field]} onChange={update(field)} type={field === 'rollNumber' || field === 'age' ? 'number' : 'text'} />
        </label>
      ))}
      <br />
      <button type="submit">Build student</button>{' '}
      <button type="button" onClick={handlePreset}>Use Director preset</button>
      {error && <p className="error">{error}</p>}
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </form>
  );
}
