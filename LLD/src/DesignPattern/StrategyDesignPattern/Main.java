package StrategyDesignPattern;

import StrategyDesignPattern.Factory.DriveStrategyFactory;
import StrategyDesignPattern.Strategy.SportsDriveStrategy;
import StrategyDesignPattern.Vehicle.GoodsVehicle;
import StrategyDesignPattern.Vehicle.OffRoadVehicle;
import StrategyDesignPattern.Vehicle.PassengerVehicle;
import StrategyDesignPattern.Vehicle.SportsVehicle;
import StrategyDesignPattern.Vehicle.Vehicle;
import StrategyDesignPattern.WithoutStrategy.OldOffRoadVehicle;
import StrategyDesignPattern.WithoutStrategy.OldPassengerVehicle;
import StrategyDesignPattern.WithoutStrategy.OldSportsVehicle;
import StrategyDesignPattern.WithoutStrategy.OldVehicle;

import java.util.Arrays;
import java.util.List;

/*
 * ROLE: Client (the entry point, like Store.java in ObserverPattern).
 */
public class Main {

    public static void main(String args[]) {

        System.out.println("=== WITHOUT Strategy Pattern (duplicate code) ===");
        List<OldVehicle> oldVehicles = Arrays.asList(
                new OldPassengerVehicle(), new OldSportsVehicle(), new OldOffRoadVehicle());
        for (OldVehicle vehicle : oldVehicles) {
            System.out.print(vehicle.getClass().getSimpleName() + ": ");
            vehicle.drive();
        }

        System.out.println("\n=== WITH Strategy Pattern (constructor injection) ===");
        List<Vehicle> vehicles = Arrays.asList(
                new PassengerVehicle(), new SportsVehicle(), new OffRoadVehicle(), new GoodsVehicle());
        for (Vehicle vehicle : vehicles) {
            System.out.print(vehicle.getClass().getSimpleName() + ": ");
            vehicle.drive();
        }

        System.out.println("\n=== (extra) Switching the strategy at runtime ===");
        Vehicle car = new PassengerVehicle();
        car.drive();
        car.setDriveStrategy(new SportsDriveStrategy());
        car.drive();

        System.out.println("\n=== (extra) Lambda as a strategy (Java 8+) ===");
        Vehicle ecoCar = new Vehicle(() -> System.out.println("Eco Drive Capability"));
        ecoCar.drive();

        System.out.println("\n=== (extra) Strategy chosen by a factory ===");
        DriveStrategyFactory factory = new DriveStrategyFactory();
        new Vehicle(factory.getStrategy("XYZ")).drive();
    }
}
