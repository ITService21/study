package AdapterDesignPattern.java.WithoutAdapter;

import AdapterDesignPattern.java.Adaptee.WeightMachine;

/*
 * THE PROBLEM (before the Adapter Pattern).
 *
 * The client needs kilograms, but the machine gives pounds. Without an adapter,
 * every client class that touches a WeightMachine writes the conversion itself.
 * The conversion code is copied in many places, and every client is coupled to
 * the pound-based interface. If the adaptee changes, every client must change.
 */
public class KgReportWithoutAdapter {

    public void print(WeightMachine weightMachine) {
        double kg = weightMachine.getWeightInPound() * 0.45;  // conversion leaks into the client
        System.out.println("Report (client converts by itself): " + kg + " kg");
    }
}
