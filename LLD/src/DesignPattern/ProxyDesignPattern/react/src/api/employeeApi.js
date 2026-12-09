/**
 * ROLE: RealSubject. A made-up slow backend API (an in-memory list behind a delay).
 * Every function has the same shape as the proxies: (role, ...args) => Promise.
 */
const employees = new Map([
  [101, { id: 101, name: 'Aarav' }],
  [102, { id: 102, name: 'Zoya' }],
]);
export const stats = { realCalls: 0 };
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const employeeApi = {
  async get(role, id) {
    stats.realCalls++;
    await delay(400);
    const e = employees.get(id);
    if (!e) throw new Error(`Employee not found with id: ${id}`);
    return e;
  },
  async remove(role, id) {
    stats.realCalls++;
    await delay(200);
    if (!employees.delete(id)) throw new Error(`Employee not found with id: ${id}`);
    return `Deleted employee ${id}`;
  },
};
