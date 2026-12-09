package AdapterDesignPattern.java.Adaptee;

/*
 * ROLE: Concrete Adaptee (an existing class with useful behaviour but an
 * incompatible interface). We do not edit this class; we wrap it.
 */
public class WeightMachineForBabies implements WeightMachine {

    @Override
    public double getWeightInPound() {
        return 28;
    }
}
