package StrategyDesignPattern.java.Strategy;

/*
 * ROLE: Concrete Strategy.
 * Before the Strategy Pattern, SportsVehicle and OffRoadVehicle BOTH copied this
 * logic (duplicate code). Now it exists only here and both vehicles reuse it.
 */
public class SportsDriveStrategy implements DriveStrategy {

    @Override
    public void drive() {
        System.out.println("Sports Drive Capability");
    }
}
