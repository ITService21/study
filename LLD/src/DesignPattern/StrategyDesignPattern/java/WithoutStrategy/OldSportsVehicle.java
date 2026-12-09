package StrategyDesignPattern.java.WithoutStrategy;

// Needs a special capability that the base class does not have -> overrides drive().
public class OldSportsVehicle extends OldVehicle {

    @Override
    public void drive() {
        System.out.println("Sports Drive Capability");
    }
}
