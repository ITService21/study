package StrategyDesignPattern.java.WithoutStrategy;

// Needs the SAME special capability as OldSportsVehicle -> the SAME code is copied.
// This is the duplicate code that the Strategy Pattern removes.
public class OldOffRoadVehicle extends OldVehicle {

    @Override
    public void drive() {
        System.out.println("Sports Drive Capability   <- duplicate of OldSportsVehicle.drive()");
    }
}
