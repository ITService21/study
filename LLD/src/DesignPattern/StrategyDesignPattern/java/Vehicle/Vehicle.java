package StrategyDesignPattern.java.Vehicle;

import StrategyDesignPattern.java.Strategy.DriveStrategy;

/*
 * ROLE: Context.
 *
 * Vehicle HAS-A DriveStrategy (composition). It does NOT contain the drive logic
 * and does NOT create the strategy with "new NormalDriveStrategy()" (that would
 * bind Vehicle to one behaviour and make it non-scalable, as the video says).
 * Instead the strategy is given from outside through the constructor
 * (constructor injection), and drive() delegates to it.
 */
public class Vehicle {

    // Field type is the INTERFACE ("program to an interface, not an implementation").
    private DriveStrategy driveObject;

    // Constructor injection: the child class decides which strategy to pass.
    public Vehicle(DriveStrategy driveObject) {
        this.driveObject = driveObject;
    }

    // (extra, not in the video) Setter injection: switch the strategy at runtime.
    public void setDriveStrategy(DriveStrategy driveObject) {
        this.driveObject = driveObject;
    }

    // Delegation: Vehicle asks the strategy to do the work.
    public void drive() {
        driveObject.drive();
    }
}
