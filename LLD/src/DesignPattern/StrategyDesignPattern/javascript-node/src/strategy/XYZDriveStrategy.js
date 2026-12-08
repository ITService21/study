import { DriveStrategy } from './DriveStrategy.js';

/**
 * ROLE: Concrete Strategy.
 * A future capability: adding it is ONE new file, no existing file changes (OCP).
 */
export class XYZDriveStrategy extends DriveStrategy {
  drive() {
    return 'XYZ Drive Capability';
  }
}
