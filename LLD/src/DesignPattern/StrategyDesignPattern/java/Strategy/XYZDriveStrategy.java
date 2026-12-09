package StrategyDesignPattern.java.Strategy;

/*
 * ROLE: Concrete Strategy (a "future" capability from the video).
 * Adding a new drive type = adding ONE new class. No existing class changes (OCP).
 */
public class XYZDriveStrategy implements DriveStrategy {

    @Override
    public void drive() {
        System.out.println("XYZ Drive Capability");
    }
}
