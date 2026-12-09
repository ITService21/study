package AdapterDesignPattern.java;

import AdapterDesignPattern.java.Adaptee.WeightMachine;
import AdapterDesignPattern.java.Adaptee.WeightMachineForBabies;
import AdapterDesignPattern.java.Adapter.WeightMachineAdapter;
import AdapterDesignPattern.java.Adapter.WeightMachineAdapterImpl;
import AdapterDesignPattern.java.Adapter.WeightMachineClassAdapter;
import AdapterDesignPattern.java.WithoutAdapter.KgReportWithoutAdapter;

/*
 * ROLE: Client (the entry point, like Store.java in ObserverPattern).
 *
 * The client works only with the Target interface (WeightMachineAdapter).
 */
public class Main {

    public static void main(String args[]) {

        WeightMachine babyMachine = new WeightMachineForBabies();

        System.out.println("=== The Adaptee on its own (incompatible: pounds) ===");
        System.out.println("WeightMachineForBabies: " + babyMachine.getWeightInPound() + " pounds");

        System.out.println("\n=== WITHOUT Adapter (the client converts by itself) ===");
        new KgReportWithoutAdapter().print(babyMachine);

        System.out.println("\n=== WITH Adapter (object adapter, composition) ===");
        WeightMachineAdapter weightMachineAdapter = new WeightMachineAdapterImpl(babyMachine);
        System.out.println("Client gets: " + weightMachineAdapter.getWeightInKg() + " kg");

        System.out.println("\n=== (extra) Any WeightMachine can be adapted (lambda as an adaptee) ===");
        WeightMachine adultMachine = () -> 150;
        System.out.println("Adult machine: " + new WeightMachineAdapterImpl(adultMachine).getWeightInKg() + " kg");

        System.out.println("\n=== (extra) Class adapter (inheritance) ===");
        WeightMachineAdapter classAdapter = new WeightMachineClassAdapter();
        System.out.println("Class adapter: " + classAdapter.getWeightInKg() + " kg");
    }
}
