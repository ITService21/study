# Adapter Design Pattern — Complete Notes (video, UML, Java, JavaScript/Node, React, interview Q&A)

**Source video:** "20. Adapter Design Pattern with Examples, LLD | Low Level Design Interview Question | System Design"
**Channel (author of the video):** Concept && Coding - by Shrayansh
**Playlist:** Low Level Design from Basics to Advanced (video number 24 in the playlist)
**URL:** https://www.youtube.com/watch?v=8wrg7IsILhQ
**Length:** about 16 minutes 44 seconds
**Related notes:** [1_SolidDesignPattern.md](../1_SolidDesignPattern.md), [StrategyDesignPattern](../StrategyDesignPattern/UML-and-Design-Notes.md), [ObserverPattern](../ObserverPattern/UML-and-Design-Notes.md), [ProxyDesignPattern](../ProxyDesignPattern/UML-and-Design-Notes.md)

> **Source note:** This video is **members-only** (the channel's "Unlock Tier-Advanced" membership), and it has no public captions, so **no transcript could be read** for these notes. Unlike the Strategy notes, Part 1 has **no timestamps**. The example (a weight machine that gives **pounds** adapted for a client that wants **kilograms**) is the channel's standard Adapter example. Check it against the video if you are a member and fix anything that differs. The video's description says that its code is shared only in the member community post. Terms and code marked **(extra)** are commonly asked in interviews and are not claimed to be from the video.

---

## Table of Contents

1. [What the Video Covers](#part-1--what-the-video-covers)
2. [What Problem Are We Solving? (short version)](#part-2--what-problem-are-we-solving-short-version)
3. [The Problem: Incompatible Interfaces](#part-3--the-problem-incompatible-interfaces)
4. [What Happens Without the Pattern? (step by step)](#part-4--what-happens-without-the-pattern-step-by-step)
5. [The Solution: Adapter Pattern](#part-5--the-solution-adapter-pattern)
6. [Keywords / Terms](#part-6--keywords--terms)
7. [UML Class Diagram](#part-7--uml-class-diagram)
8. [IS-A and HAS-A Relationships in This Design](#part-8--is-a-and-has-a-relationships-in-this-design)
9. [Why Does Each Class Exist?](#part-9--why-does-each-class-exist)
10. [What Does This Method Signature Mean?](#part-10--what-does-this-method-signature-mean)
11. [Object Creation and Call Flow](#part-11--object-creation-and-call-flow)
12. [Project Structure and How to Run](#part-12--project-structure-and-how-to-run)
13. [JavaScript / Node Version](#part-13--javascript--node-version)
14. [React Version](#part-14--react-version)
15. [Real-World Uses](#part-15--real-world-uses)
16. [Interview-Ready Notes](#part-16--interview-ready-notes)
17. [Quick Interview Questions (with answers)](#part-17--quick-interview-questions-with-answers)
18. [10 SDE-2 Level Interview Questions — Set 1 (design + Java, with model answers)](#part-18--10-sde-2-level-interview-questions--set-1-design--java-with-model-answers)
19. [SDE-2 Interview Questions — Set 2 (UML and code, with model answers)](#part-19--sde-2-interview-questions--set-2-uml-and-code-with-model-answers)
20. [5 Interview Questions for JavaScript / Node / React (with model answers)](#part-20--5-interview-questions-for-javascript--node--react-with-model-answers)
21. [Quick Revision](#part-21--quick-revision)

---

## Part 1 — What the Video Covers

(No transcript was available, so this part has no timestamps. See the source note above.)

- The Adapter Design Pattern is a **structural** design pattern. It lets two classes work together when their **interfaces do not match**.
- The everyday analogy is a **charger (plug) adapter**: an Indian plug cannot go into a UK socket, so an adapter sits between them. The adapter changes the shape of the connection, not the electricity itself.
- **The example:** a `WeightMachine` (an existing interface) gives the weight **in pounds** through `getWeightInPound()`. `WeightMachineForBabies` implements it. The **client** wants the weight **in kilograms**.
- We **cannot change** the existing weight machine (it is old code or third-party code). So we create a new interface `WeightMachineAdapter` with `getWeightInKg()` (the interface the client wants), and a class `WeightMachineAdapterImpl` that **HAS-A** `WeightMachine`, calls `getWeightInPound()`, and converts pounds into kilograms (`pounds × 0.45`).
- The client only talks to `WeightMachineAdapter`. It never knows that a pound-based machine is working behind it.
- The names of the roles are **Client**, **Target** (the interface the client expects), **Adapter** (the class that translates) and **Adaptee** (the existing class with the incompatible interface).

---

## Part 2 — What Problem Are We Solving? (short version)

The client wants a person's weight **in kilograms**. An existing weight machine (`WeightMachineForBabies`, which implements `WeightMachine`) gives the weight only **in pounds** through `getWeightInPound()`.

We cannot change the existing machine: it may be third-party code, legacy code, or code that other teams already depend on. If every client converts pounds into kilograms by itself, the conversion is copied everywhere, and every client is tied to the pound-based interface.

With an adapter, the client talks only to `WeightMachineAdapter` (`getWeightInKg()`). `WeightMachineAdapterImpl` (the adapter) holds the pound-based machine, calls it, and converts the answer into kilograms. Neither the client nor the old machine changes.

---

## Part 3 — The Problem: Incompatible Interfaces

**Files:** [`java/WithoutAdapter/`](java/WithoutAdapter) (Java) and [`javascript-node/src/withoutAdapter/kgReportWithoutAdapter.js`](javascript-node/src/withoutAdapter/kgReportWithoutAdapter.js) (JavaScript).

```java
public interface WeightMachine {                 // existing interface (we cannot change it)
    public double getWeightInPound();
}

public class KgReportWithoutAdapter {            // a client that wants kilograms
    public void print(WeightMachine weightMachine) {
        double kg = weightMachine.getWeightInPound() * 0.45;   // conversion leaks into the client
        System.out.println(kg + " kg");
    }
}
```

**What goes wrong:**
- The client needs one interface (kilograms), but the existing class offers another (pounds). The two **do not fit**.
- We **cannot edit** the existing class: it may be a third-party library, a legacy module, or code that other teams already depend on.
- Without an adapter, **every client** writes the conversion itself, so the same code is copied in many places, and every client is **coupled** to the pound-based interface.
- **(extra)** If the adaptee changes (for example the vendor renames a method), every client must change. With an adapter, only the adapter changes.

---

## Part 4 — What Happens Without the Pattern? (step by step)

1. The client receives a `WeightMachine` and calls `getWeightInPound()`.
2. The client multiplies by 0.45 itself.
3. Every other client that needs kilograms copies the same multiplication.
4. If the vendor renames `getWeightInPound()` or switches to grams, every client must change.

With the adapter, the flow is: the client calls `getWeightInKg()` → the adapter calls the adaptee → the adapter converts → the client gets kilograms. Only the adapter knows about pounds.

---

## Part 5 — The Solution: Adapter Pattern

**Files:** [`java/Adaptee/`](java/Adaptee), [`java/Adapter/`](java/Adapter), [`java/Main.java`](java/Main.java).

**Step 1 — The Adaptee stays as it is** ([`java/Adaptee/WeightMachineForBabies.java`](java/Adaptee/WeightMachineForBabies.java)):

```java
public class WeightMachineForBabies implements WeightMachine {
    @Override public double getWeightInPound() { return 28; }
}
```

**Step 2 — Define the Target, the interface the client wants** ([`java/Adapter/WeightMachineAdapter.java`](java/Adapter/WeightMachineAdapter.java)):

```java
public interface WeightMachineAdapter {
    public double getWeightInKg();
}
```

**Step 3 — The Adapter implements the Target and HAS-A Adaptee** ([`java/Adapter/WeightMachineAdapterImpl.java`](java/Adapter/WeightMachineAdapterImpl.java)):

```java
public class WeightMachineAdapterImpl implements WeightMachineAdapter {
    private final WeightMachine weightMachine;                 // HAS-A adaptee (composition)

    public WeightMachineAdapterImpl(WeightMachine weightMachine) {   // constructor injection
        this.weightMachine = weightMachine;
    }

    @Override
    public double getWeightInKg() {
        double weightInPound = weightMachine.getWeightInPound();     // 1. delegate
        return weightInPound * 0.45;                                 // 2. translate
    }
}
```

**Step 4 — The client uses only the Target** ([`java/Main.java`](java/Main.java)):

```java
WeightMachineAdapter weightMachineAdapter = new WeightMachineAdapterImpl(new WeightMachineForBabies());
System.out.println(weightMachineAdapter.getWeightInKg());   // 12.6
```

**What we gained:**
- **Reuse of existing code:** the old weight machine is used as it is, with no edits.
- **The client is decoupled** from the adaptee: it knows only `WeightMachineAdapter`.
- **The conversion lives in one place** (the adapter), not in every client.
- **(extra) Single Responsibility Principle:** the interface-conversion logic is separated from the business logic.
- **(extra) Open/Closed Principle:** a new adaptee (for example a machine that gives grams) needs a new adapter, not edits to the client.

---

## Part 6 — Keywords / Terms

### Terms of the pattern (the roles in the example)

1. **Adapter Design Pattern** is a structural design pattern that converts the interface of an existing class into another interface that the client expects. It lets classes work together that could not work together otherwise because of incompatible interfaces.

2. **Structural design pattern** is one of the three GoF groups(Gang of Four, referring to the four authors (Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides)). Structural patterns deal with how classes and objects are **composed** into bigger structures (Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy).

3. **Client** is the code that needs some work done and expects a particular interface (in the example, `Main`, which wants kilograms).

4. **Target** is the interface the client expects (`WeightMachineAdapter` with `getWeightInKg()`).

5. **Adaptee** is the existing class (or interface) with useful behaviour but an **incompatible interface** (`WeightMachine` and `WeightMachineForBabies` with `getWeightInPound()`).

6. **Adapter** is the class that implements the Target and translates each call into calls on the Adaptee (`WeightMachineAdapterImpl`).

7. **Incompatible interface** means that the method names, parameters, units or return types that the client expects are different from what the existing class offers (here, kilograms versus pounds).

8. **Plug adapter (charger adapter) analogy** is the usual real-life example: the adapter changes the shape of the plug so that the device fits the socket, without changing the device or the socket.

9. **HAS-A relationship (composition)** is used by the object adapter: the adapter holds a reference to the adaptee. **IS-A relationship (inheritance)** is used between the adapter and the Target (the adapter implements the Target).

10. **Constructor injection** is how the adapter receives the adaptee (`new WeightMachineAdapterImpl(new WeightMachineForBabies())`), so any `WeightMachine` can be adapted.

11. **Delegation + translation** is what every adapter method does: it calls the adaptee (delegation) and converts the input or the output (translation, here `pounds × 0.45`).

12. **Unit conversion** (pounds into kilograms, where 1 pound is about 0.45 kg; exactly 0.45359237 kg) is the translation in the example.

### Extra terms commonly asked in interviews

13. **The GoF definition of Adapter** is: *"Convert the interface of a class into another interface clients expect. Adapter lets classes work together that couldn't otherwise because of incompatible interfaces."* **Wrapper** is another name for the Adapter Pattern.

14. **Object adapter** uses **composition** (the adapter HAS-A adaptee). It works with the adaptee and all its subclasses, and it is the preferred form in Java. See [`java/Adapter/WeightMachineAdapterImpl.java`](java/Adapter/WeightMachineAdapterImpl.java).

15. **Class adapter** uses **inheritance** (the adapter extends the adaptee and implements the Target). It works for only one adaptee class, and in Java it is limited by single inheritance (a class can extend only one class). See [`java/Adapter/WeightMachineClassAdapter.java`](java/Adapter/WeightMachineClassAdapter.java).

16. **Two-way adapter** implements both interfaces, so it can be used as the Target and as the Adaptee.

17. **Adapter vs Decorator:** an adapter **changes** the interface and keeps the behaviour; a decorator **keeps** the interface and **adds** behaviour.

18. **Adapter vs Proxy:** a proxy has the **same** interface as the real object and **controls access** to it (lazy loading, caching, security); an adapter offers a **different** interface.

19. **Adapter vs Facade:** a facade defines a **new, simpler** interface over a **whole subsystem** of many classes; an adapter makes **one** existing interface fit **one** interface that is already expected.

20. **Adapter vs Bridge:** an adapter is usually added **after** the design exists, to make two existing things fit; a bridge is designed **up front** to keep an abstraction and its implementation separate so that both can vary.

21. **Anti-Corruption Layer (ACL)** is the Domain-Driven Design (DDD) name for a layer of adapters that stops another system's model from leaking into your domain model.

22. **Ports and Adapters (Hexagonal Architecture)** is an architecture style in which the core defines **ports** (interfaces) and the outside world (databases, HTTP, message queues) connects through **adapters**.

23. **Real JDK examples of the Adapter Pattern** are `java.util.Arrays.asList()` (an array seen as a `List`), `java.io.InputStreamReader` (a byte stream seen as a character stream), `java.io.OutputStreamWriter`, and `java.util.Collections.list()` / `Collections.enumeration()` (between `Enumeration` and collections).

24. **Spring examples of the Adapter Pattern** are `HandlerAdapter` in Spring MVC (the `DispatcherServlet` calls very different kinds of handlers through one interface), `MessageListenerAdapter` in Spring JMS, and the old `WebMvcConfigurerAdapter`.

### Extra terms for JavaScript / Node / React

25. **Function adapter** means that in JavaScript an adapter can simply be a function that takes the adaptee and returns an object with the Target's shape (`toKgMachine(poundMachine)`).

26. **`util.promisify()`** is a built-in adapter in Node: it converts a **callback-style** function (`(err, result) => …`) into a function that returns a **Promise**. `util.callbackify()` does the opposite.

27. **API response adapter (mapper, DTO → view model)** is the most common adapter in frontend code: it converts the backend's response shape (for example snake_case keys) into the shape that the components use.

28. **Component adapter (wrapper component)** is a React component that renders a third-party or legacy component and translates your props into the props that it expects.

29. **Duck typing** ("if it has a `getWeightInPound()` method, it can be adapted") replaces Java's `implements` check. A runtime guard such as `typeof x?.getWeightInPound === 'function'` fails fast.

30. **Composition root** is the one place (for example `paymentDemo.js`) that knows the concrete SDKs and adapters and wires them together.

---

## Part 7 — UML Class Diagram

```mermaid
classDiagram
    direction LR

    class WeightMachineAdapter {
        <<interface>>
        +getWeightInKg() double
    }

    class WeightMachineAdapterImpl {
        -weightMachine: WeightMachine
        +WeightMachineAdapterImpl(weightMachine: WeightMachine)
        +getWeightInKg() double
    }

    class WeightMachineClassAdapter {
        +getWeightInKg() double
    }

    class WeightMachine {
        <<interface>>
        +getWeightInPound() double
    }

    class WeightMachineForBabies {
        +getWeightInPound() double
    }

    class KgReportWithoutAdapter {
        +print(weightMachine: WeightMachine) void
    }

    class Main {
        +main(args: String[]) void
    }

    WeightMachineAdapter <|.. WeightMachineAdapterImpl : implements / IS-A (Target)
    WeightMachineAdapterImpl o--> WeightMachine : HAS-A (delegates + converts)
    WeightMachine <|.. WeightMachineForBabies : implements / IS-A
    WeightMachineAdapter <|.. WeightMachineClassAdapter : implements / IS-A
    WeightMachineForBabies <|-- WeightMachineClassAdapter : extends / IS-A (class adapter)
    KgReportWithoutAdapter ..> WeightMachine : converts by itself (the problem)
    Main ..> WeightMachineAdapter : uses only the Target
    Main ..> WeightMachineForBabies : creates the adaptee
```

**UML arrow key**

- `<|--` / hollow triangle with a solid line: generalization or inheritance (`extends`).
- `<|..` / hollow triangle with a dashed line: realization (`implements` an interface).
- `o-->` / hollow diamond: aggregation, a HAS-A reference to an object that is created outside and passed in.
- `..>`: dependency, used temporarily (for example a method parameter or a local variable).

### Text version of the UML diagram

```text
                                  ┌───────────────────────────────┐
  ┌──────────┐   uses             │ <<interface>>                 │
  │  Client  │───────────────────▶│ WeightMachineAdapter (Target) │
  │  (Main)  │                    │ + getWeightInKg(): double     │
  └──────────┘                    └───────────────▲───────────────┘
                                                  │ implements (IS-A)
                                  ┌───────────────┴───────────────┐        HAS-A        ┌───────────────────────────┐
                                  │ WeightMachineAdapterImpl      │◇───────────────────▶│ <<interface>>             │
                                  │ (Adapter)                     │                     │ WeightMachine (Adaptee)   │
                                  │ - weightMachine: WeightMachine│                     │ + getWeightInPound(): double│
                                  │ + getWeightInKg(): double     │                     └─────────────▲─────────────┘
                                  │   = pounds × 0.45             │                                   │ implements
                                  └───────────────────────────────┘                     ┌─────────────┴─────────────┐
                                                                                        │ WeightMachineForBabies    │
                                                                                        │ getWeightInPound() = 28   │
                                                                                        └───────────────────────────┘
```

- **The client** depends only on the Target interface.
- **IS-A arrow:** the adapter implements the Target.
- **HAS-A arrow:** the adapter holds the Adaptee (object adapter). In a class adapter, this arrow becomes "extends WeightMachineForBabies".

---

## Part 8 — IS-A and HAS-A Relationships in This Design

| From | To | Relationship | Why? | Java evidence |
|---|---|---|---|---|
| `WeightMachineAdapterImpl` | `WeightMachineAdapter` | IS-A (realization) | The adapter must look like the Target, so the client can use it. | `implements WeightMachineAdapter` |
| `WeightMachineAdapterImpl` | `WeightMachine` | HAS-A (aggregation) | The adapter keeps a reference to the adaptee and forwards each call to it. The adaptee is created outside and passed in. | `private final WeightMachine weightMachine;` |
| `WeightMachineForBabies` | `WeightMachine` | IS-A (realization) | The baby machine is one concrete pound-based machine. | `implements WeightMachine` |
| `WeightMachineClassAdapter` | `WeightMachineForBabies` | IS-A (inheritance) | The class adapter reuses the adaptee by extending it instead of holding it. | `extends WeightMachineForBabies` |
| `WeightMachineClassAdapter` | `WeightMachineAdapter` | IS-A (realization) | The class adapter must also look like the Target. | `implements WeightMachineAdapter` |
| `KgReportWithoutAdapter` | `WeightMachine` | Uses / dependency | Without an adapter, the client depends on the pound-based interface directly. | `print(WeightMachine weightMachine)` |
| `Main` | adapter and adaptee | Uses / dependency | The main method creates the objects as local variables. | local variables in `main` |

**Important distinction:** the adapter has **two** relationships at the same time. It IS-A Target (so the client accepts it) and HAS-A Adaptee (so it can do the real work). Remember it as "**looks like** the Target, **works through** the Adaptee".

---

## Part 9 — Why Does Each Class Exist?

### `WeightMachineAdapter` — Target (interface)
- `WeightMachineAdapter` (the interface the client expects) declares `getWeightInKg()`.
- The client depends only on this interface, so it does not know that a pound-based machine is used.

### `WeightMachine` — Adaptee (interface)
- `WeightMachine` (the existing interface that we cannot change) declares `getWeightInPound()`.
- Its interface is incompatible with what the client needs: the method name and the unit are different.

### `WeightMachineForBabies` — Concrete Adaptee
- `WeightMachineForBabies` (one existing machine) returns 28 pounds.
- It has useful behaviour, so we reuse it as it is instead of rewriting it.

### `WeightMachineAdapterImpl` — Adapter (object adapter)
- `WeightMachineAdapterImpl` (the translator between the two interfaces) implements the Target and holds the Adaptee.
- `getWeightInKg()` calls `getWeightInPound()` (delegation) and multiplies by 0.45 (translation).
- Because it holds the `WeightMachine` interface, it can adapt **any** pound-based machine, not only the baby machine.

### `WeightMachineClassAdapter` — Adapter (class adapter, extra)
- `WeightMachineClassAdapter` (an extra, not claimed to be in the video) shows the inheritance-based form: it extends the adaptee and implements the Target.
- It can adapt only `WeightMachineForBabies`, and it exposes `getWeightInPound()` to the client too, which is why the object adapter is preferred.

### `KgReportWithoutAdapter` — The problem
- `KgReportWithoutAdapter` (a client written without the pattern) converts pounds into kilograms by itself, so the conversion leaks into client code.

### `Main` — Client / demo runner
- `Main` (the entry point) creates the adaptee, wraps it in the adapter, and asks for kilograms through the Target interface only.

---

## Part 10 — What Does This Method Signature Mean?

```java
public WeightMachineAdapterImpl(WeightMachine weightMachine)
```

Read it from left to right:

- `public`: any class can call this constructor.
- `WeightMachineAdapterImpl`: this is a **constructor** (it has the class name and no return type), so it runs when the adapter is created with `new`.
- `WeightMachine`: the parameter type is the **Adaptee interface**, so any pound-based machine can be passed in.
- `weightMachine`: the parameter name. The constructor stores it in the `final` field, so the adapter always wraps the same machine.

```java
@Override
public double getWeightInKg()
```

- `@Override`: this method implements a method declared in `WeightMachineAdapter` (the Target). The compiler checks that the signature really matches.
- `public`: interface methods are public, so the implementation must be public too.
- `double`: the method returns a decimal number (the weight in kilograms).
- `getWeightInKg`: the method name the **client** expects.
- `()`: no parameters; the adapter already holds the machine it needs.

Usage:

```java
WeightMachineAdapter adapter = new WeightMachineAdapterImpl(new WeightMachineForBabies());
double kg = adapter.getWeightInKg();   // 28 × 0.45 = 12.6
```

The variable's declared type is the Target interface (`WeightMachineAdapter`), while the actual object is `WeightMachineAdapterImpl`.

---

## Part 11 — Object Creation and Call Flow

```mermaid
sequenceDiagram
    actor Client as Main
    participant A as WeightMachineAdapterImpl
    participant W as WeightMachineForBabies

    Client->>W: new WeightMachineForBabies()
    Client->>A: new WeightMachineAdapterImpl(babyMachine)
    Note over A,W: Adapter stores a reference to the adaptee

    Client->>A: getWeightInKg()
    A->>W: getWeightInPound()
    W-->>A: 28.0 (pounds)
    A->>A: 28.0 × 0.45
    A-->>Client: 12.6 (kg)
```

---

## Part 12 — Project Structure and How to Run

Each pattern folder has only four entries at the top level: `UML-and-Design-Notes.md` (this file), `java/`, `javascript-node/` and `react/`. The Java role packages are inside `java/`.

```text
AdapterDesignPattern/
├── UML-and-Design-Notes.md                  ← this file (all the notes for this pattern)
│
├── java/                                      ← Java version (JDK 8 or later)
│   ├── Main.java                              ← Client / entry point (like Store.java in ObserverPattern)
│   ├── Adaptee/                               ← package AdapterDesignPattern.java.Adaptee
│   │   ├── WeightMachine.java                 ← Adaptee interface (pounds)
│   │   └── WeightMachineForBabies.java        ← Concrete Adaptee (28 pounds)
│   ├── Adapter/                               ← package AdapterDesignPattern.java.Adapter
│   │   ├── WeightMachineAdapter.java          ← Target interface (kg)
│   │   ├── WeightMachineAdapterImpl.java      ← Adapter (object adapter, composition)
│   │   └── WeightMachineClassAdapter.java     ← (extra) Adapter (class adapter, inheritance)
│   └── WithoutAdapter/                        ← package AdapterDesignPattern.java.WithoutAdapter (the problem)
│       └── KgReportWithoutAdapter.java
│
├── javascript-node/                           ← JavaScript (ES modules) + Node.js
│   ├── package.json
│   └── src/
│       ├── index.js                           ← Client (npm start)
│       ├── adaptee/                           ← WeightMachine (abstract) + WeightMachineForBabies
│       ├── adapter/                           ← WeightMachineAdapter (Target) + WeightMachineAdapterImpl
│       ├── withoutAdapter/                    ← the problem
│       ├── functional/                        ← function adapter + hand-written promisify
│       └── payment/                           ← (extra) Node real-world: payment gateway adapters
│           ├── sdk/                           ← LegacyBankSdk, ModernPayClient (adaptees, made up)
│           ├── PaymentProcessor.js            ← Target
│           ├── adapters/                      ← LegacyBankAdapter, ModernPayAdapter
│           ├── CheckoutService.js             ← Client (knows only the Target)
│           └── paymentDemo.js                 ← composition root (npm run payment)
│
└── react/                                     ← React 18 + Vite
    ├── package.json, vite.config.js, index.html
    └── src/
        ├── App.jsx                            ← shows the 3 demos
        ├── adapters/                          ← weightAdapter.js, userAdapter.js (pure functions)
        ├── api/legacyUserApi.js               ← adaptee: a legacy snake_case API (made up)
        ├── hooks/useUsers.js                  ← fetch + adapt at the boundary
        └── components/
            ├── weight/                        ← WeightDisplay (client, wants kg)
            ├── users/                         ← UserList (reads only adapted fields)
            └── legacy/                        ← LegacyButton (adaptee) + Button (adapter component)
```

### Run the Java version (JDK 8 or later)

The package names start at `DesignPattern/` (for example `AdapterDesignPattern.java.Adapter`), so compile from there:

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern && javac -d /tmp/adapter $(find AdapterDesignPattern/java -name "*.java") && java -cp /tmp/adapter AdapterDesignPattern.java.Main
```

Expected output:

```text
=== The Adaptee on its own (incompatible: pounds) ===
WeightMachineForBabies: 28.0 pounds

=== WITHOUT Adapter (the client converts by itself) ===
Report (client converts by itself): 12.6 kg

=== WITH Adapter (object adapter, composition) ===
Client gets: 12.6 kg

=== (extra) Any WeightMachine can be adapted (lambda as an adaptee) ===
Adult machine: 67.5 kg

=== (extra) Class adapter (inheritance) ===
Class adapter: 12.6 kg
```

### Run the JavaScript / Node version (Node 18 or later, no dependencies)

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/AdapterDesignPattern/javascript-node && npm start
```

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/AdapterDesignPattern/javascript-node && npm run payment
```

Expected output of `npm run payment`:

```text
Order 101 [LegacyBank] -> SUCCESS: Paid ₹300 via LegacyBank (BANK-ravi-30000)
Order 102 [LegacyBank] -> FAILED: LegacyBank refused: LIMIT_EXCEEDED
Order 103 [ModernPay] -> SUCCESS: Paid ₹450.5 via ModernPay (MP-zoya-450.50INR)
Order 104 [ModernPay] -> FAILED: ModernPay refused: CUSTOMER_BLOCKED
```

### Run the React version

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/AdapterDesignPattern/react && npm install && npm run dev
```

Then open the URL that Vite prints (usually http://localhost:5173).

---

## Part 13 — JavaScript / Node Version

### 13.1 Class-based (a direct translation of the Java design)

```js
// adapter/WeightMachineAdapterImpl.js — object adapter with a duck-typing guard
export class WeightMachineAdapterImpl extends WeightMachineAdapter {
  #weightMachine;                                   // private field: the client cannot reach the adaptee
  constructor(weightMachine) {
    super();
    if (typeof weightMachine?.getWeightInPound !== 'function') {
      throw new TypeError('weightMachine must have a getWeightInPound() method');
    }
    this.#weightMachine = weightMachine;
  }
  getWeightInKg() {
    return Number((this.#weightMachine.getWeightInPound() * 0.45).toFixed(2));  // delegate + translate
  }
}
```

`toFixed(2)` removes floating-point noise (for example `150 * 0.45` can print as `67.50000000000001`).

### 13.2 Functional (the idiomatic JavaScript version)

```js
// functional/weightAdapters.js
export const toKgMachine = (poundMachine, factor = 0.45) => ({
  getWeightInKg: () => Number((poundMachine.getWeightInPound() * factor).toFixed(2)),
});

// promisify is a built-in adapter: callback API -> Promise API
export const promisify = (callbackFn) => (...args) =>
  new Promise((resolve, reject) => callbackFn(...args, (err, result) => (err ? reject(err) : resolve(result))));
```

### 13.3 Node real-world: payment gateway adapters

Two made-up SDKs with different APIs are adapted to one `PaymentProcessor` contract: `async pay({ amount, customerId }) -> { success, transactionId, message }`.

| | `LegacyBankSdk` (adaptee 1) | `ModernPayClient` (adaptee 2) |
|---|---|---|
| Method | `makeTransfer(paise, ref, callback)` | `async createCharge({ amount, currency, customer })` |
| Style | callback | Promise |
| Amount | paise (an integer) | rupees as a string (`"450.50"`) |
| Response | `{ status: 'OK' \| 'FAIL', ref, reason }` | `{ ok, data: { txnId }, error: { code } }` |

```js
// payment/adapters/LegacyBankAdapter.js — rupees -> paise, callback -> Promise, response -> our shape
pay({ amount, customerId }) {
  return new Promise((resolve, reject) => {
    this.#sdk.makeTransfer(Math.round(amount * 100), customerId, (err, res) => {
      if (err) return reject(err);
      resolve(res.status === 'OK'
        ? { success: true, transactionId: res.ref, message: `Paid ₹${amount} via LegacyBank` }
        : { success: false, transactionId: null, message: `LegacyBank refused: ${res.reason}` });
    });
  });
}

// payment/CheckoutService.js — the client knows only pay()
const result = await this.#processor.pay({ amount: order.amount, customerId: order.customerId });
```

Key points that interviewers look for in this code:
- **The client never sees an SDK type:** switching from `LegacyBank` to `ModernPay` changes only the composition root.
- **Every adapter returns the same shape** (`{ success, transactionId, message }`), which is LSP.
- **Money in paise as an integer** (`Math.round(amount * 100)`), because floating-point rupees cause rounding bugs.
- **Business failures become results** (`success: false`); only real errors reject, and `Promise.allSettled` keeps one failure from rejecting the whole batch.

---

## Part 14 — React Version

### 14.1 The video's example: a pound machine adapted to kilograms

```jsx
// adapters/weightAdapter.js
export const babyWeightMachine = { getWeightInPound: () => 28 };              // adaptee
export const toKgMachine = (m) => ({ getWeightInKg: () => Number((m.getWeightInPound() * 0.45).toFixed(2)) });

// components/weight/WeightDisplay.jsx — the client knows only getWeightInKg()
export function WeightDisplay({ machine, label }) {
  return <div className="card"><strong>{label}</strong><div>{machine.getWeightInKg()} kg</div></div>;
}

<WeightDisplay label="Baby weight machine (adapted)" machine={toKgMachine(babyWeightMachine)} />
```

### 14.2 API response adapter (the most common React interview use)

```js
// adapters/userAdapter.js — legacy { user_id, first_name, last_name, created_at, status_code } -> UI model
export function adaptLegacyUser(row) {
  return {
    id: row.user_id,
    fullName: `${row.first_name} ${row.last_name}`,
    joinedOn: new Date(row.created_at).toLocaleDateString('en-IN'),
    isActive: row.status_code === 1,
  };
}

// hooks/useUsers.js — adapt at the boundary, right after the fetch
fetchLegacyUsers().then((response) => { if (!cancelled) setUsers(adaptLegacyUsersResponse(response)); });
```

If the backend renames `first_name`, only `userAdapter.js` changes; no component changes.

### 14.3 Component adapter (our props → a legacy component's props)

```jsx
// components/legacy/Button.jsx
const VARIANT_TO_KIND = { primary: 'P', secondary: 'S' };
export function Button({ variant = 'secondary', onClick, children }) {
  return <LegacyButton text={children} clickHandler={onClick} kind={VARIANT_TO_KIND[variant] ?? 'S'} />;
}

// the app uses only our design-system props
<Button variant="primary" onClick={addOne}>Add one</Button>
```

---

## Part 15 — Real-World Uses

### 15.1 Adapters inside the JDK

```java
String[] names = {"Ravi", "Zoya"};
List<String> list = Arrays.asList(names);                  // array (adaptee) seen as a List (target)

Reader reader = new InputStreamReader(System.in, StandardCharsets.UTF_8);
// InputStreamReader is an adapter: InputStream (bytes, adaptee) -> Reader (characters, target)
```

### 15.2 Spring MVC: `HandlerAdapter`

The `DispatcherServlet` can call very different handlers: an `@Controller` method, an old `Controller` interface, or an `HttpRequestHandler`. It does not know their APIs. For each handler it finds a `HandlerAdapter` that `supports(handler)` and calls `adapter.handle(request, response, handler)`. Adding a new handler type means adding a new adapter, not editing the `DispatcherServlet` (OCP).

### 15.3 Where the Adapter Pattern shows up in LLD interview problems

| LLD problem | Target (what your code expects) | Adaptee (what exists) | Adapter |
|---|---|---|---|
| Payment system | `PaymentProcessor.pay()` | Razorpay, Stripe, PayPal SDKs | one adapter per gateway |
| Notification system | `NotificationSender.send()` | an SMS vendor API, an email SDK, FCM | `SmsVendorAdapter`, `EmailAdapter` |
| Logging framework | `Logger.log(level, msg)` | Log4j, java.util.logging | SLF4J bindings (SLF4J is a facade + adapters) |
| Weather / maps app | `WeatherProvider.getTemp(city)` | two weather APIs with Fahrenheit and Celsius | one adapter per API |
| Media player | `MediaPlayer.play(file)` | `VlcPlayer.playVlc()`, `Mp4Player.playMp4()` | `MediaAdapter` |
| Legacy migration | new `OrderRepository` | an old SOAP or XML service | an anti-corruption layer |

---

## Part 16 — Interview-Ready Notes

- Pattern category: **Structural Design Pattern** (GoF). Another name is the **Wrapper**.
- Main intent: convert the interface of a class into another interface that clients expect.
- Participants: Client (`Main`), Target (`WeightMachineAdapter`), Adapter (`WeightMachineAdapterImpl`), Adaptee (`WeightMachine`, `WeightMachineForBabies`).
- Key relationships: the adapter IS-A Target and HAS-A Adaptee.
- Two forms: the **object adapter** (composition, preferred) and the **class adapter** (inheritance, one adaptee class only, limited by Java's single inheritance).
- Analogy: a travel charger / plug adapter.
- Adapter vs Decorator: a different interface versus the same interface with added behaviour.
- Adapter vs Proxy: a different interface versus the same interface with controlled access.
- Adapter vs Facade: one interface made to fit versus a simpler interface over a whole subsystem.
- JDK examples: `Arrays.asList()`, `InputStreamReader`. Spring example: `HandlerAdapter`.
- Architecture: Ports and Adapters (Hexagonal Architecture) and the Anti-Corruption Layer (DDD).

---

## Part 17 — Quick Interview Questions (with answers)

1. Why does `WeightMachineAdapterImpl` implement `WeightMachineAdapter`?
   - So the client can use it wherever the Target is expected. The client only knows the Target, so without this the adapter would be useless to it.
2. Why does the adapter keep a `WeightMachine` field?
   - Because the adapter does not measure weight itself. It forwards the call to the real machine (the adaptee) and only converts the result.
3. Do we change `WeightMachineForBabies` to add kilograms?
   - No. The whole point of the pattern is that the existing class stays untouched; all the conversion lives in the adapter.
4. What would change if a new machine gave grams instead of pounds?
   - We would write a new adapter (for example `GramMachineAdapter`) that divides by 1000. The client would not change, because it still uses `getWeightInKg()`.
5. Is Adapter a creational, structural or behavioural pattern?
   - It is structural, because it is about how classes and objects are combined (wrapped) so that they fit together.
6. Which is better in Java, the object adapter or the class adapter?
   - The object adapter, because it works for every implementation of the adaptee, it can be tested with a mock adaptee, and it does not use up Java's single inheritance.

---

## Part 18 — 10 SDE-2 Level Interview Questions — Set 1 (design + Java, with model answers)

### Q1. What problem does the Adapter Pattern solve? Explain it with the video's example.
It lets a client use an existing class whose interface does not match what the client expects, **without changing either of them**. In the example the client wants `getWeightInKg()`, but the existing `WeightMachineForBabies` only has `getWeightInPound()` and cannot be edited. `WeightMachineAdapterImpl` implements the client's interface, holds the weight machine, calls `getWeightInPound()` and returns `pounds × 0.45`.

### Q2. Name the participants of the Adapter Pattern and map them to the example.
**Client** = `Main`. **Target** = `WeightMachineAdapter` (`getWeightInKg()`). **Adaptee** = `WeightMachine` / `WeightMachineForBabies` (`getWeightInPound()`). **Adapter** = `WeightMachineAdapterImpl`, which implements the Target and HAS-A Adaptee.

### Q3. Object adapter vs class adapter: what is the difference, and which one do you prefer in Java?
An **object adapter** uses composition: it holds a reference to the adaptee, so it can adapt the adaptee **and all its subclasses**, and the adaptee can be swapped or mocked. A **class adapter** extends the adaptee and implements the Target: it works for only **one concrete class**, Java's single inheritance stops it from extending anything else, and it exposes the adaptee's public methods to the client. Prefer the object adapter (composition over inheritance); use a class adapter only when you must override a protected method of the adaptee.

### Q4. Adapter vs Decorator vs Proxy vs Facade: how do you tell them apart?
All four wrap something, so look at the **interface** and the **intent**. **Adapter:** a different interface, the same behaviour (make it fit). **Decorator:** the same interface, added behaviour (stackable). **Proxy:** the same interface, controlled access (lazy, cache, security, remote). **Facade:** a new, simpler interface over a whole subsystem of many classes.

### Q5. Where would you put validation, logging or retries: in the adapter or in the client?
The adapter should only **translate** (method names, units, data shapes, error codes, callback → Promise). Mapping vendor-specific errors into your own exceptions belongs in the adapter, because it is part of the translation. Cross-cutting concerns such as retries, logging and metrics belong in a **decorator** around the Target, so that every adapter gets them the same way and the adapter stays small (SRP).

### Q6. You integrate three payment gateways with different SDKs. Design it.
Define `interface PaymentGateway { PaymentResult pay(PaymentRequest r); RefundResult refund(String txnId, Money m); }` using your own domain types. Write `RazorpayAdapter`, `StripeAdapter` and `PaypalAdapter`, each holding its SDK client and mapping requests, responses and errors. Choose the adapter with a **factory or a `Map<String, PaymentGateway>` registry** (Strategy + Adapter). Keep money as `BigDecimal` or as minor units (paise). Make calls idempotent with an idempotency key. Put retries and circuit breakers in a decorator. Unit-test each adapter with a mocked SDK, and test the service with a fake `PaymentGateway`.

### Q7. Which SOLID principles does the Adapter Pattern support?
**SRP:** the conversion logic is in one class. **OCP:** a new adaptee needs a new adapter, not edits to the client. **DIP:** the client depends on the Target abstraction, not on the vendor's concrete classes. **LSP:** every adapter must honour the Target's contract (the same units, the same exceptions), or clients break.

### Q8. Give examples of the Adapter Pattern in the JDK and in Spring.
JDK: `Arrays.asList()`, `InputStreamReader` / `OutputStreamWriter`, `Collections.list()` / `Collections.enumeration()`, and `javax.xml.bind.annotation.adapters.XmlAdapter`. Spring: `HandlerAdapter` in Spring MVC, `MessageListenerAdapter` in Spring JMS, and `JpaVendorAdapter` (Hibernate, EclipseLink).

### Q9. What are the drawbacks of the Adapter Pattern?
(1) **More classes and one more indirection**, which is overkill when you own both sides (then change the code directly). (2) A **leaky adapter**: if the adaptee's concepts (vendor error codes, vendor types) leak through the Target, the client is still coupled. (3) **Hidden cost or behaviour differences**: an adapter can make a slow remote call look like a cheap local method, so document it. (4) **Lossy translation:** when the two models do not map one to one (for example the adaptee has no refunds), the adapter must throw a clear `UnsupportedOperationException` or the Target must be redesigned.

### Q10. How does the Adapter Pattern relate to Hexagonal Architecture and to an Anti-Corruption Layer?
In **Hexagonal Architecture (Ports and Adapters)**, the core defines **ports** (Target interfaces such as `OrderRepository` or `PaymentGateway`), and the outside world connects through **adapters** (a JPA adapter, a REST controller adapter, a Kafka adapter), so the core does not depend on frameworks. An **Anti-Corruption Layer** in DDD is a group of adapters and translators at the boundary with a legacy or external system, so that the external model does not "corrupt" your domain model. Both apply the Adapter Pattern at the architecture level.

---

## Part 19 — SDE-2 Interview Questions — Set 2 (UML and code, with model answers)

### Q1. Explain the Adapter Pattern in one minute using this code.
The Adapter Pattern makes an existing class usable by a client that expects a different interface, without changing either side. Here the client wants `getWeightInKg()`, but the existing `WeightMachineForBabies` only offers `getWeightInPound()`. `WeightMachineAdapterImpl` implements the client's interface, holds the weight machine, calls `getWeightInPound()` and returns `pounds × 0.45`. The client sees only kilograms, the old machine is reused as it is, and the conversion lives in one place.

### Q2. What exactly does an adapter method do, and what must it NOT do?
An adapter method **delegates** to the adaptee and **translates** between the two interfaces: method names, parameter order, units, data shapes, error codes, and calling styles (for example callback to Promise). It should not contain business rules, and it should not add cross-cutting behaviour such as retries, caching or logging; those belong in the client's domain code or in a decorator around the Target. Keeping the adapter thin makes it easy to replace when the vendor changes.

### Q3. Is the relation between the adapter and the adaptee aggregation or composition?
In this code it is **aggregation**: the adaptee is created outside and passed in through the constructor, and it could also be used by other code. If the adapter created the adaptee itself (for example `new VendorClient(config)` inside its constructor) and nobody else used it, it would be closer to **composition**. Constructor injection is better, because it allows a mock adaptee in tests.

### Q4. How do you handle a method of the Target that the Adaptee cannot support?
First check whether the Target is too big; it may be better to split it (Interface Segregation). If the method must stay, the adapter can emulate it with other adaptee calls (for example "refund" built from "reverse transaction"), or throw a clear `UnsupportedOperationException` and document it. Throwing breaks LSP for callers that expect the method to work, so it is a last resort and should be visible in the design.

### Q5. How would you adapt three SMS vendors with different APIs behind one interface?
Define `interface SmsSender { SendResult send(String phone, String text); }` with your own result type. Write one adapter per vendor, which maps the phone format, authentication, request body and vendor error codes into `SendResult`. A factory or a `Map<String, SmsSender>` chooses the vendor from configuration (Adapter + Strategy). Retries, timeouts and fallback to a second vendor go into a decorator or a composite sender, and each adapter is unit-tested against a mocked vendor client.

### Q6. What is a two-way adapter, and when is it useful?
A two-way adapter implements **both** interfaces, so old code can use it as the old interface and new code can use it as the new interface. It is useful during a gradual migration, when some modules still call the legacy API and others already call the new one. It is more complex and easier to get wrong, so use it only for the migration period.

### Q7. How do Hexagonal Architecture and the Anti-Corruption Layer use this pattern?
In **Hexagonal Architecture (Ports and Adapters)**, the domain defines **ports** (interfaces such as `OrderRepository` or `PaymentGateway`), and infrastructure classes are **adapters** that implement those ports with JPA, REST clients or Kafka. The domain never imports a framework. An **Anti-Corruption Layer** (DDD) is a set of adapters and translators at the boundary with a legacy or external system, so that the external model's names and rules do not leak into your domain model.

### Q8. How does Node's `util.promisify()` relate to the Adapter Pattern?
`util.promisify()` takes a function that uses the Node callback convention `(err, result)` and returns a new function that returns a Promise. The work done is the same; only the calling interface changes, which is exactly what an adapter does. The hand-written version in [`javascript-node/src/functional/weightAdapters.js`](javascript-node/src/functional/weightAdapters.js) shows the idea, and `LegacyBankAdapter` in the payment demo does the same thing inside a class.

### Q9. In React, where should you adapt an API response, and why there?
Adapt it at the boundary: inside the fetch function or the data hook, right after the response arrives (see [`react/src/hooks/useUsers.js`](react/src/hooks/useUsers.js)). Components then use only the UI model (`fullName`, `joinedOn`, `isActive`). A backend change touches only the adapter, the components are simple to test, and the data is not converted again on every render.

### Q10. A teammate wraps a class and adds caching, and calls it an adapter. Is that correct?
No. If the wrapper keeps the **same** interface and adds behaviour, it is a **Decorator** (or a **caching Proxy** if its main purpose is to control access to the real object). An adapter is defined by **changing** the interface so that it fits what the client expects. The names matter in a code review, because they tell the reader what the wrapper is supposed to do and what it must not do.

---

## Part 20 — 5 Interview Questions for JavaScript / Node / React (with model answers)

### J1. JavaScript has no interfaces. How do you write an adapter, and how do you protect the contract?
The simplest adapter is **a function** that takes the adaptee and returns an object with the Target's shape (`toKgMachine(poundMachine)`). For bigger adapters, use a class with a private field (`#adaptee`). Protect the contract with **duck-typing guards** when the adapter is built (`typeof x?.getWeightInPound === 'function'`), and in TypeScript declare `interface WeightMachineAdapter { getWeightInKg(): number }`, so the compiler checks each adapter.

### J2. What does `util.promisify()` do, and why is it an adapter?
It takes a Node-style function whose last argument is a callback `(err, result)` and returns a function that returns a **Promise**, which resolves with `result` or rejects with `err`. The behaviour stays the same; only the **interface** changes (callback → Promise), which is exactly the Adapter Pattern. Functions with a non-standard callback (for example `(result)` with no error first, or several results) need a custom adapter or `util.promisify.custom`.

### J3. Where should an API response adapter run in a React app, and why?
At the **boundary**: inside the data-fetching function or hook (or in the `select` option of TanStack Query), right after the response arrives. Components then use only the UI model. Benefits: a backend change touches one file; the components are easier to test; and data that is adapted once does not need to be converted on every render.

### J4. How do you wrap a third-party React component so that you can replace the library later?
Write an **adapter component** (`<Button variant onClick>`) that renders the library component and maps your props to its props. Forward refs with `forwardRef` if callers need the DOM node, and pass through `aria-*` and `className` props. The rest of the app imports only your component, so replacing the library means editing only the adapter.

### J5. In a Node service, how do you support two SMS vendors behind one interface?
Define the Target `send({ to, text }) -> { ok, messageId, error }`. Write `VendorAAdapter` and `VendorBAdapter`, which map phone formats, auth, request bodies and vendor error codes into your own error codes. Build both in the **composition root** and pick one from config (or use the second as a fallback when the first fails). Add timeouts and retries in a wrapper around the Target, not inside each adapter.

---

## Part 21 — Quick Revision

| Item | Remember this |
|---|---|
| Type | A structural design pattern (GoF), also called the Wrapper. |
| GoF definition | Convert the interface of a class into another interface clients expect. |
| Trigger | The client expects one interface, an existing class offers another, and you cannot change the existing class. |
| Example | `WeightMachineForBabies` gives 28 pounds; `WeightMachineAdapterImpl` returns `28 × 0.45 = 12.6` kg through `getWeightInKg()`. |
| Roles | Client, Target (`WeightMachineAdapter`), Adapter (`WeightMachineAdapterImpl`), Adaptee (`WeightMachine`). |
| Relationships | The adapter IS-A Target (implements) and HAS-A Adaptee (composition). |
| Two kinds | Object adapter (composition, preferred) and class adapter (inheritance, one class only). |
| Analogy | A charger / plug adapter. |
| Compared with | Decorator (same interface, adds behaviour), Proxy (same interface, controls access), Facade (simpler interface over a subsystem), Bridge (designed up front). |
| JDK | `Arrays.asList()`, `InputStreamReader`, `Collections.list()`. |
| Spring | `HandlerAdapter`, `MessageListenerAdapter`, `JpaVendorAdapter`. |
| JavaScript / Node | Function adapter, `util.promisify()`, payment gateway adapters in the composition root. |
| React | API response adapter at the boundary, adapter (wrapper) component. |
| Architecture | Ports and Adapters (Hexagonal), Anti-Corruption Layer (DDD). |

---
