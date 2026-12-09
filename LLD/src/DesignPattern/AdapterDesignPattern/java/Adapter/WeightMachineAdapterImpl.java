package AdapterDesignPattern.java.Adapter;

import AdapterDesignPattern.java.Adaptee.WeightMachine;

/*
 * ROLE: Adapter (an OBJECT adapter, which uses composition).
 *
 * The adapter IS-A WeightMachineAdapter (Target), so the client can use it.
 * The adapter HAS-A WeightMachine (Adaptee), which it receives through the
 * constructor (constructor injection), so ANY pound-based machine can be adapted.
 *
 * getWeightInKg() does two things:
 *   1. it delegates to the adaptee (getWeightInPound()), and
 *   2. it TRANSLATES the result (pounds -> kg) into what the client expects.
 */
public class WeightMachineAdapterImpl implements WeightMachineAdapter {

    private static final double POUND_TO_KG = 0.45;

    private final WeightMachine weightMachine;

    public WeightMachineAdapterImpl(WeightMachine weightMachine) {
        this.weightMachine = weightMachine;
    }

    @Override
    public double getWeightInKg() {
        double weightInPound = weightMachine.getWeightInPound();
        return weightInPound * POUND_TO_KG;
    }
}
