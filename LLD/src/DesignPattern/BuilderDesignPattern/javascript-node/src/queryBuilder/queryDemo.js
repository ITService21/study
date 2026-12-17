import { SqlQueryBuilder } from './SqlQueryBuilder.js';

// Called in a different order on purpose: build() still puts each part in the right place.
const query = new SqlQueryBuilder()
  .limit(10)
  .where('course', '=', 'ENGINEERING')
  .from('students')
  .where('age', '>=', 21)
  .select('roll_number', 'name')
  .orderBy('name')
  .build();

console.log(query.sql);
console.log(query.params);

try {
  new SqlQueryBuilder().select('name').build();
} catch (e) {
  console.log('Rejected:', e.message);
}
