package AdapterDesignPattern.java.Adaptee;

/*
 * ROLE: Adaptee (the existing interface that we CANNOT change).
 *
 * This is the old or third-party API. It gives the weight in POUNDS.
 * The client wants the weight in KG, so the two interfaces do not match.
 */
public interface WeightMachine {

    // returns the weight in pounds
    public double getWeightInPound();
}
