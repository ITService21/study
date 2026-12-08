import { Vehicle } from './Vehicle.js';
import { NormalDriveStrategy } from '../strategy/NormalDriveStrategy.js';

/** ROLE: Concrete Context. Chooses NormalDriveStrategy by passing it to super(). */
export class PassengerVehicle extends Vehicle {
  constructor() {
    super(new NormalDriveStrategy());
  }
}
