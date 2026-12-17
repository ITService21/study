// (extra) Node real-world: a SQL query builder, the same idea as Knex.js.
// Each method records one part of the query; build() assembles the final SQL
// in the correct order, whatever order the methods were called in.
// Values are never put into the SQL string: they go into a params array
// (parameterised query), which prevents SQL injection.
export class SqlQueryBuilder {
  #table = null;
  #columns = ['*'];
  #wheres = [];
  #params = [];
  #orderBy = null;
  #limit = null;

  select(...columns) { this.#columns = columns.length ? columns : ['*']; return this; }
  from(table) { this.#table = table; return this; }

  where(column, operator, value) {
    this.#params.push(value);
    this.#wheres.push(`${column} ${operator} $${this.#params.length}`);
    return this;
  }

  orderBy(column, direction = 'ASC') {
    if (!['ASC', 'DESC'].includes(direction)) throw new Error('direction must be ASC or DESC');
    this.#orderBy = `${column} ${direction}`;
    return this;
  }

  limit(n) {
    if (!Number.isInteger(n) || n <= 0) throw new Error('limit must be a positive integer');
    this.#limit = n;
    return this;
  }

  build() {
    if (!this.#table) throw new Error('from(table) is required');
    let sql = `SELECT ${this.#columns.join(', ')} FROM ${this.#table}`;
    if (this.#wheres.length) sql += ` WHERE ${this.#wheres.join(' AND ')}`;
    if (this.#orderBy) sql += ` ORDER BY ${this.#orderBy}`;
    if (this.#limit) sql += ` LIMIT ${this.#limit}`;
    return { sql, params: [...this.#params] };
  }
}
