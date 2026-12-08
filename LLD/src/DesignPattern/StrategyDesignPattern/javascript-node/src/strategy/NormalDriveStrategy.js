import { DriveStrategy } from './DriveStrategy.js';

/**
 * ROLE: Concrete Strategy.
 * Written ONCE and reused by PassengerVehicle and GoodsVehicle.
 */
export class NormalDriveStrategy extends DriveStrategy {
  drive() {
    return 'Normal Drive Capability';
  }
}
