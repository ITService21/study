package StrategyDesignPattern.java.Vehicle;

import StrategyDesignPattern.java.Strategy.NormalDriveStrategy;

/*
 * ROLE: Concrete Context (a child of Vehicle).
 * GoodsVehicle needs only the normal capability.
 * It chooses its strategy by passing it to the parent constructor with super(...).
 */
public class GoodsVehicle extends Vehicle {

    public GoodsVehicle() {
        super(new NormalDriveStrategy());
    }
}
