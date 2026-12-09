/**
 * ROLE: Client (entry point). Run with: npm start   (or: node src/index.js)
 * The client depends only on the Target: getWeightInKg().
 */
import { WeightMachine } from './adaptee/WeightMachine.js';
import { WeightMachineForBabies } from './adaptee/WeightMachineForBabies.js';
import { WeightMachineAdapterImpl } from './adapter/WeightMachineAdapterImpl.js';
import { printKgReportWithoutAdapter } from './withoutAdapter/kgReportWithoutAdapter.js';
import { toKgMachine, promisify } from './functional/weightAdapters.js';

const babyMachine = new WeightMachineForBabies();

console.log('=== The Adaptee on its own (incompatible: pounds) ===');
console.log(`WeightMachineForBabies: ${babyMachine.getWeightInPound()} pounds`);

console.log('\n=== WITHOUT Adapter (the client converts by itself) ===');
console.log(printKgReportWithoutAdapter(babyMachine));

console.log('\n=== WITH Adapter (object adapter, composition) ===');
const weightMachineAdapter = new WeightMachineAdapterImpl(babyMachine);
console.log(`Client gets: ${weightMachineAdapter.getWeightInKg()} kg`);

console.log('\n=== (extra) Duck typing: a plain object as the adaptee ===');
console.log(`Adult machine: ${new WeightMachineAdapterImpl({ getWeightInPound: () => 150 }).getWeightInKg()} kg`);

console.log('\n=== (extra) Functional adapter (idiomatic JS) ===');
console.log(`toKgMachine(babyMachine): ${toKgMachine(babyMachine).getWeightInKg()} kg`);

console.log('\n=== (extra) promisify: adapting a callback API to a Promise API ===');
const legacyReadWeight = (id, callback) => setTimeout(() => callback(null, { id, pounds: 28 }), 10);
const readWeight = promisify(legacyReadWeight);
const reading = await readWeight('baby-1');
console.log(`await readWeight('baby-1') -> ${JSON.stringify(reading)}`);

console.log('\n=== (extra) Guard rails ===');
try {
  new WeightMachine();
} catch (e) {
  console.log(`new WeightMachine() -> ${e.message}`);
}
try {
  new WeightMachineAdapterImpl({});
} catch (e) {
  console.log(`new WeightMachineAdapterImpl({}) -> ${e.message}`);
}
