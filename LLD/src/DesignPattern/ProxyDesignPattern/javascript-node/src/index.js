/**
 * ROLE: Client (like ProxyDesignPattern.java). Run with: npm start
 * The client talks only to the EmployeeDao "interface".
 */
import { EmployeeDo } from './model/EmployeeDo.js';
import { EmployeeDaoImpl } from './realSubject/EmployeeDaoImpl.js';
import { EmployeeDaoProxy, AccessDeniedError } from './proxy/EmployeeDaoProxy.js';
import { CachingEmployeeDaoProxy } from './proxy/CachingEmployeeDaoProxy.js';
import { LazyReportProxy } from './proxy/LazyReportProxy.js';

console.log('=== Protection proxy (the video\'s example) ===');
const realDao = new EmployeeDaoImpl();
const employeeDaoProxy = new EmployeeDaoProxy(realDao);

await employeeDaoProxy.create('ADMIN', new EmployeeDo(101, 'Aarav'));
const fetched = await employeeDaoProxy.get('USER', 101);
console.log(`CLIENT: Fetched employee = ${fetched}`);
try {
  await employeeDaoProxy.delete('USER', 101);
} catch (e) {
  if (!(e instanceof AccessDeniedError)) throw e;
  console.log(`CLIENT: ${e.message}`);
}
await employeeDaoProxy.delete('ADMIN', 101);

console.log('\n=== (extra) Caching proxy ===');
const db = new EmployeeDaoImpl();
await db.create('ADMIN', new EmployeeDo(7, 'Zoya'));
const cached = new CachingEmployeeDaoProxy(db);
const before = db.dbCalls;
await Promise.all([cached.get('USER', 7), cached.get('USER', 7)]); // parallel calls share one DB call
await cached.get('USER', 7);
console.log(`3 get() calls -> ${db.dbCalls - before} DB call, ${cached.hits} cache hits`);
await cached.delete('ADMIN', 7);
try {
  await cached.get('USER', 7);
} catch (e) {
  console.log(`after delete: ${e.message} (the cache was invalidated)`);
}

console.log('\n=== (extra) Proxies can be stacked: protection -> caching -> real ===');
const stacked = new EmployeeDaoProxy(new CachingEmployeeDaoProxy(db));
await stacked.create('ADMIN', new EmployeeDo(8, 'Ravi'));
console.log(`${await stacked.get('USER', 8)} and again from cache: ${await stacked.get('USER', 8)}`);

console.log('\n=== (extra) Virtual proxy (lazy loading) ===');
const report = new LazyReportProxy('Annual');
console.log('proxy created, nothing loaded yet');
console.log(report.render());
console.log(report.render());
