package StrategyDesignPattern.java.Vehicle;

import StrategyDesignPattern.java.Strategy.SportsDriveStrategy;

/*
 * ROLE: Concrete Context (a child of Vehicle).
 * OffRoadVehicle needs the SAME sports capability -> reuses it, no duplicate code.
 * It chooses its strategy by passing it to the parent constructor with super(...).
 */
public class OffRoadVehicle extends Vehicle {

    public OffRoadVehicle() {
        super(new SportsDriveStrategy());
    }
}
