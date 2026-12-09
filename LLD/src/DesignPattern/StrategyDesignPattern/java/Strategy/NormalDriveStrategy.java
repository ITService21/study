package StrategyDesignPattern.java.Strategy;

/*
 * ROLE: Concrete Strategy.
 * The "normal drive capability" is written ONCE here and reused by every vehicle
 * that needs it (PassengerVehicle, GoodsVehicle).
 */
public class NormalDriveStrategy implements DriveStrategy {

    @Override
    public void drive() {
        System.out.println("Normal Drive Capability");
    }
}
