/**
 * THE PROBLEM (before the Strategy Pattern).
 * The capability lives in the base class; siblings that need the same special
 * capability each override drive() and copy the same code.
 */
export class OldVehicle {
  drive() {
    return 'Normal Drive Capability';
  }
}

export class OldPassengerVehicle extends OldVehicle {}

export class OldSportsVehicle extends OldVehicle {
  drive() {
    return 'Sports Drive Capability';
  }
}

export class OldOffRoadVehicle extends OldVehicle {
  drive() {
    return 'Sports Drive Capability   <- duplicate of OldSportsVehicle.drive()';
  }
}
