package AdapterDesignPattern.java.Adapter;

/*
 * ROLE: Target (the interface the CLIENT expects).
 *
 * The client only knows this interface. It asks for kilograms and never
 * learns that a pound-based machine is working behind it.
 */
public interface WeightMachineAdapter {

    public double getWeightInKg();
}
