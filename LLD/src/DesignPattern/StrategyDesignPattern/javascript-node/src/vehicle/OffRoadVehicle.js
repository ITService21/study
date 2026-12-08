import { Vehicle } from './Vehicle.js';
import { SportsDriveStrategy } from '../strategy/SportsDriveStrategy.js';

/** ROLE: Concrete Context. Chooses SportsDriveStrategy by passing it to super(). */
export class OffRoadVehicle extends Vehicle {
  constructor() {
    super(new SportsDriveStrategy());
  }
}
