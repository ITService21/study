package AdapterDesignPattern.java.Adapter;

import AdapterDesignPattern.java.Adaptee.WeightMachineForBabies;

// (extra, not in the video) ROLE: Adapter (a CLASS adapter, which uses inheritance).
// Your program doesn't need this class. WeightMachineAdapterImpl already does the job. I added WeightMachineClassAdapter only because interviewers often ask: "What are the two ways to write an Adapter, and which one is better?" This class is the second way, kept so you can compare the two.

// The two ways to build the same adapter

// 	Object adapter (WeightMachineAdapterImpl) — the video's way	Class adapter (WeightMachineClassAdapter) — the extra
// How it gets the pounds	It holds a machine in a field and calls weightMachine.getWeightInPound()	It extends WeightMachineForBabies, so it inherits getWeightInPound() and calls it directly
// Relationship to the adaptee	HAS-A (composition)	IS-A (inheritance)
// How you create it	new WeightMachineAdapterImpl(anyMachine)	new WeightMachineClassAdapter()

// Both return the same answer: 28 × 0.45 = 12.6 kg.

// Why the class adapter is worse

// It works for only one machine. If an AdultWeightMachine comes tomorrow, you must write another class adapter. The object adapter takes any WeightMachine through its constructor, so it already works with the adult machine.
// It uses up Java's one extends. A Java class can extend only one class, so this adapter can never extend anything else.
// The client can still see pounds. Because it IS-A baby machine, the client can call adapter.getWeightInPound(), which is the method we wanted to hide.

// What to say in an interview:

// "There are two kinds of adapter. An object adapter uses composition, and a class adapter uses inheritance. I prefer the object adapter, because it works with any adaptee, it can be tested with a mock, and it doesn't use up single inheritance."
 


// Class Adapter - the worse thing to use , non scalable.
public class WeightMachineClassAdapter extends WeightMachineForBabies implements WeightMachineAdapter {

    @Override
    public double getWeightInKg() {
        return getWeightInPound() * 0.45;
    }
}
