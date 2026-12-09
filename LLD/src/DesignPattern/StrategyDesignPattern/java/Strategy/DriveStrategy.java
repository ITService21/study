package StrategyDesignPattern.java.Strategy;

/*
 * ROLE: Strategy (the common interface for a family of algorithms).
 *
 * Every "drive capability" (normal, sports, xyz, ...) implements this interface.
 * The Vehicle (the Context) HAS-A DriveStrategy and only talks to this interface,
 * so a new capability can be added without touching Vehicle (OCP + DIP).
 *
 * It has exactly one abstract method, so it is also a functional interface:
 * a lambda can be used as a strategy (see Main.java).
 */
public interface DriveStrategy {

    public void drive();
}
