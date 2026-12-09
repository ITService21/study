package StrategyDesignPattern.java.Factory;

import StrategyDesignPattern.java.Strategy.DriveStrategy;
import StrategyDesignPattern.java.Strategy.NormalDriveStrategy;
import StrategyDesignPattern.java.Strategy.SportsDriveStrategy;
import StrategyDesignPattern.java.Strategy.XYZDriveStrategy;

import java.util.HashMap;
import java.util.Map;

/*
 * (extra, not in the video) Strategy + Factory / registry.
 *
 * The Strategy Pattern says HOW to plug in a behaviour; this factory decides WHICH
 * strategy to use from a key (for example a value from config, a request or a DB).
 * The client never writes if/else on the mode. In Spring, this map is usually
 * built from an injected List<DriveStrategy> of beans.
 *
 * The strategies are stateless, so one shared instance per mode is safe.
 */
public class DriveStrategyFactory {

    private final Map<String, DriveStrategy> strategies = new HashMap<>();

    public DriveStrategyFactory() {
        strategies.put("NORMAL", new NormalDriveStrategy());
        strategies.put("SPORTS", new SportsDriveStrategy());
        strategies.put("XYZ", new XYZDriveStrategy());
    }

    public DriveStrategy getStrategy(String mode) {
        DriveStrategy strategy = strategies.get(mode);
        if (strategy == null) {
            throw new IllegalArgumentException("Unknown drive mode: " + mode);
        }
        return strategy;
    }
}
