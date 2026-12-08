import { DriveStrategy } from './DriveStrategy.js';

/**
 * ROLE: Concrete Strategy.
 * Before the pattern, SportsVehicle and OffRoadVehicle both copied this logic.
 */
export class SportsDriveStrategy extends DriveStrategy {
  drive() {
    return 'Sports Drive Capability';
  }
}
