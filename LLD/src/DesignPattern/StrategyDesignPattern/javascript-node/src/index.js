/**
 * ROLE: Client (entry point). Run with: npm start   (or: node src/index.js)
 */
import { OldPassengerVehicle, OldSportsVehicle, OldOffRoadVehicle } from './withoutStrategy/oldVehicles.js';
import { PassengerVehicle } from './vehicle/PassengerVehicle.js';
import { SportsVehicle } from './vehicle/SportsVehicle.js';
import { OffRoadVehicle } from './vehicle/OffRoadVehicle.js';
import { GoodsVehicle } from './vehicle/GoodsVehicle.js';
import { Vehicle } from './vehicle/Vehicle.js';
import { SportsDriveStrategy } from './strategy/SportsDriveStrategy.js';
import { DriveStrategy } from './strategy/DriveStrategy.js';
import { getDriveStrategy } from './factory/driveStrategyFactory.js';
import { driveStrategies, createVehicle } from './functional/driveStrategies.js';

const show = (vehicle) => console.log(`${vehicle.constructor.name}: ${vehicle.drive()}`);

console.log('=== WITHOUT Strategy Pattern (duplicate code) ===');
[new OldPassengerVehicle(), new OldSportsVehicle(), new OldOffRoadVehicle()].forEach(show);

console.log('\n=== WITH Strategy Pattern (constructor injection) ===');
[new PassengerVehicle(), new SportsVehicle(), new OffRoadVehicle(), new GoodsVehicle()].forEach(show);

console.log('\n=== (extra) Switching the strategy at runtime ===');
const car = new PassengerVehicle();
console.log(car.drive());
car.setDriveStrategy(new SportsDriveStrategy());
console.log(car.drive());

console.log('\n=== (extra) Duck typing: a plain object as a strategy ===');
console.log(new Vehicle({ drive: () => 'Eco Drive Capability' }).drive());

console.log('\n=== (extra) Strategy chosen by a factory ===');
console.log(new Vehicle(getDriveStrategy('XYZ')).drive());

console.log('\n=== (extra) Functional style (idiomatic JS) ===');
const jeep = createVehicle('Jeep', driveStrategies.sports);
console.log(`${jeep.name}: ${jeep.drive()}`);

console.log('\n=== (extra) Guard rails ===');
try {
  new DriveStrategy();
} catch (e) {
  console.log(`new DriveStrategy() -> ${e.message}`);
}
try {
  new Vehicle({});
} catch (e) {
  console.log(`new Vehicle({}) -> ${e.message}`);
}
