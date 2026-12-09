package StrategyDesignPattern.java.Vehicle;

import StrategyDesignPattern.java.Strategy.NormalDriveStrategy;

/*
 * ROLE: Concrete Context (a child of Vehicle).
 * PassengerVehicle needs only the normal capability.
 * It chooses its strategy by passing it to the parent constructor with super(...).
 */
public class PassengerVehicle extends Vehicle {

    public PassengerVehicle() {
        super(new NormalDriveStrategy());
    }
}
