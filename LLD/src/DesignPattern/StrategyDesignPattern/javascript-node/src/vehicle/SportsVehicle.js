import { Vehicle } from './Vehicle.js';
import { SportsDriveStrategy } from '../strategy/SportsDriveStrategy.js';

/** ROLE: Concrete Context. Chooses SportsDriveStrategy by passing it to super(). */
export class SportsVehicle extends Vehicle {
  constructor() {
    super(new SportsDriveStrategy());
  }
}
