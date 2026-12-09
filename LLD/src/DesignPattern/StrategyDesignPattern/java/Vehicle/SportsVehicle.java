package StrategyDesignPattern.java.Vehicle;

import StrategyDesignPattern.java.Strategy.SportsDriveStrategy;

/*
 * ROLE: Concrete Context (a child of Vehicle).
 * SportsVehicle needs the special (sports) capability.
 * It chooses its strategy by passing it to the parent constructor with super(...).
 */
public class SportsVehicle extends Vehicle {

    public SportsVehicle() {
        super(new SportsDriveStrategy());
    }
}
