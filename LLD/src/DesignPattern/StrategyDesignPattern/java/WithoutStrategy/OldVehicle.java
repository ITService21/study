package StrategyDesignPattern.java.WithoutStrategy;

/*
 * THE PROBLEM (before the Strategy Pattern): the capability lives in the base class.
 * Children that need a different capability must override drive().
 */
public class OldVehicle {

    public void drive() {
        System.out.println("Normal Drive Capability");
    }
}
