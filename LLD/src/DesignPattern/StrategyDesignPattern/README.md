# Strategy Design Pattern — LLD Notes + Java, JavaScript/Node and React Code

**Source video:** "2. Strategy Design Pattern explanation (Hindi) | LLD System Design | Design pattern in Java"
**Channel (author of the video):** Concept && Coding - by Shrayansh
**Playlist:** Low Level Design from Basics to Advanced (video number 5 in the playlist)
**URL:** https://www.youtube.com/watch?v=u8DttUrXtEw
**Related notes:** [1_SolidDesignPattern.md](../1_SolidDesignPattern.md), [2_LiskovSubstitutionPrinciple.md](../2_LiskovSubstitutionPrinciple.md), [ObserverPattern](../ObserverPattern)

> **Source note:** These notes come from the video's real transcript (Hindi auto-captions, about 17 minutes long). Part 1 is a timestamped English summary of the transcript. Every term the video uses is in Part 4. Terms and code marked **(extra)** are not in the video but are commonly asked in interviews.

---

## Table of Contents

1. [Transcript Summary (timestamped, in English)](#part-1--transcript-summary-timestamped-in-english)
2. [The Problem: Normal Inheritance](#part-2--the-problem-normal-inheritance)
3. [The Solution: Strategy Pattern](#part-3--the-solution-strategy-pattern)
4. [Keywords / Terms](#part-4--keywords--terms)
5. [UML Diagram](#part-5--uml-diagram)
6. [Project Structure and How to Run (Java, Node, React)](#part-6--project-structure-and-how-to-run)
7. [JavaScript / Node Version](#part-7--javascript--node-version)
8. [React Version](#part-8--react-version)
9. [Real-World Uses (JDK, Spring, LLD problems)](#part-9--real-world-uses)
10. [10 SDE-2 Interview Questions (design + Java)](#part-10--10-sde-2-level-interview-questions-design--java)
11. [5 Interview Questions for JavaScript / Node / React](#part-11--5-interview-questions-for-javascript--node--react)
12. [Quick Revision](#part-12--quick-revision)

---

## Part 1 — Transcript Summary (timestamped, in English)

| Time | What the video says |
|---|---|
| 0:00 | The topic is design patterns. The video says design patterns are the most important part of Low Level Design (LLD), and that weak design-pattern knowledge causes a lot of trouble in LLD. |
| 0:23 | **What is a design pattern?** Design patterns are principles for object-oriented programming. Because of design patterns we build **manageable, scalable and reusable** software, which helps a lot when the system scales. The first pattern of the series is the Strategy Design Pattern. |
| 0:45 | In UML, one arrow sign means an **IS-A relationship** and another sign means a **HAS-A relationship**. An IS-A relationship is nothing but **inheritance**. The plan is to look at normal inheritance first, find the situation where it stops being scalable, and then see how the Strategy Pattern helps. |
| 1:19 | **Example:** a `Vehicle` **base class** with a `drive()` method that holds the "normal drive capability" algorithm. It has three **children**: `PassengerVehicle`, `OffRoadVehicle` and `SportsVehicle`. Each one IS-A Vehicle (a parent–child relationship). |
| 2:08 | `PassengerVehicle` does not write its own `drive()`; it uses the parent's normal capability. `OffRoadVehicle` needs a **special drive capability**, so it **overrides** `drive()`. `SportsVehicle` also needs the special capability and overrides `drive()` too. |
| 3:05 | If the special capability of `SportsVehicle` is the same as that of `OffRoadVehicle`, it is **duplicate code**. With more features (for example `display()`), several children may again need the same non-base behaviour, so duplication grows. |
| 4:15 | Inheritance works fine while capabilities flow from parent to child. The problem starts when **children at the same level share a capability that the base class does not have**: that code cannot be reused (the base does not have it), so it has to be duplicated. |
| 4:58 | As features grow (drive, display, fuel capacity, seating arrangement, …) and as children grow (the system scales), **the duplicate code grows too**. Summary of the problem: **code reusability issue + not scalable**. |
| 6:10 | **Solution with the Strategy Pattern:** create an interface `DriveStrategy` with a `drive()` method, and concrete classes `NormalDriveStrategy` and `SpecialDriveStrategy` (later called `SportsDriveStrategy`). Any future drive type (for example an "XYZ drive") just becomes one more class that defines its own capability. |
| 7:32 | The big mistake before was defining every capability in the base class. Now the `Vehicle` **HAS-A** `DriveStrategy` (the interface is the strategy). The video uses a capital "D" for the naming convention. |
| 8:23 | **Who decides which strategy goes into the `Vehicle`'s object?** The children decide. That duty is given to the child. `Vehicle` gets a constructor that receives a `DriveStrategy` object and assigns it to its field. In technical terms this is called **constructor injection**. |
| 9:19 | The video says not to write `new NormalDriveStrategy()` inside `Vehicle`, because then it is no longer scalable. The child passes the object it needs through the constructor. `Vehicle.drive()` simply calls `obj.drive()`, so whichever strategy object was injected runs. |
| 10:03 | **Code walkthrough without the pattern:** `Vehicle` (normal drive), with the children `SportsVehicle`, `PassengerVehicle`, `OffRoadVehicle` and `GoodsVehicle`. `SportsVehicle` and `OffRoadVehicle` both write the same "sports drive capability" code, which is duplication, not reuse. |
| 11:14 | **Code walkthrough with the pattern:** the `DriveStrategy` interface, `NormalDriveStrategy`, `SportsDriveStrategy`, and a future `XYZDriveStrategy`. |
| 12:10 | `Vehicle` HAS-A `DriveStrategy`. It does not do `new NormalDriveStrategy()`, because that would **bind** the field to one behaviour and force a new hard-coded object for every new strategy. The video wants it **dynamic**, so it uses an interface-typed field plus constructor injection. |
| 13:11 | `OffRoadVehicle`'s constructor calls the parent constructor (`super(...)`) with `new SportsDriveStrategy()`. `SportsVehicle` does the same. `GoodsVehicle` passes `new NormalDriveStrategy()`. When `drive()` is called, the object inside calls its own `drive()`, so the output is either "Sports Drive Capability" or "Normal Drive Capability". |
| 15:16 | **When to use the Strategy Pattern:** when, in a parent–child design, **children have the same code (functionality) that is not present in the base class**. Then use the Strategy Pattern, so that duplicate code does not grow as features grow. |
| 16:08 | The video says that upcoming videos will cover the **Observer** and **Factory** design patterns. The author also says that many candidates have a knowledge gap in LLD and design patterns, which makes interviews end quickly and go badly. |

---

## Part 2 — The Problem: Normal Inheritance

**Files:** [`WithoutStrategy/`](WithoutStrategy) (Java) and [`javascript-node/src/withoutStrategy/oldVehicles.js`](javascript-node/src/withoutStrategy/oldVehicles.js) (JavaScript).

```java
public class OldVehicle {                          // base class holds the capability
    public void drive() { System.out.println("Normal Drive Capability"); }
}

public class OldPassengerVehicle extends OldVehicle { }   // uses the parent's capability

public class OldSportsVehicle extends OldVehicle {        // special capability -> override
    @Override public void drive() { System.out.println("Sports Drive Capability"); }
}

public class OldOffRoadVehicle extends OldVehicle {       // SAME special capability -> SAME code copied
    @Override public void drive() { System.out.println("Sports Drive Capability"); }
}
```

**What goes wrong (the video's argument):**
- `OldSportsVehicle` and `OldOffRoadVehicle` are **siblings at the same level**. They share a capability, but that capability is **not in the base class**, so neither can reuse it from the parent and the code is **duplicated**.
- Every new feature (`display()`, fuel capacity, seating arrangement, …) can repeat the same problem.
- Every new child (the system scales) can repeat it again. Duplicate code grows as **features × children**, so the design is **not scalable**.
- **(extra)** A bug fix in the "sports drive" logic must be made in every copy (shotgun surgery), and if one copy is missed the behaviour becomes inconsistent.

---

## Part 3 — The Solution: Strategy Pattern

**Files:** [`Strategy/`](Strategy), [`Vehicle/`](Vehicle), [`Main.java`](Main.java).

**Step 1 — Pull the varying behaviour out into an interface** ([`Strategy/DriveStrategy.java`](Strategy/DriveStrategy.java)):

```java
public interface DriveStrategy {
    public void drive();
}
```

**Step 2 — Write each behaviour once, as a concrete strategy** ([`NormalDriveStrategy`](Strategy/NormalDriveStrategy.java), [`SportsDriveStrategy`](Strategy/SportsDriveStrategy.java), [`XYZDriveStrategy`](Strategy/XYZDriveStrategy.java)):

```java
public class SportsDriveStrategy implements DriveStrategy {
    @Override public void drive() { System.out.println("Sports Drive Capability"); }
}
```

**Step 3 — The context HAS-A strategy and receives it through constructor injection** ([`Vehicle/Vehicle.java`](Vehicle/Vehicle.java)):

```java
public class Vehicle {
    private DriveStrategy driveObject;            // interface type, NOT "new NormalDriveStrategy()"

    public Vehicle(DriveStrategy driveObject) {   // constructor injection
        this.driveObject = driveObject;
    }

    public void drive() {
        driveObject.drive();                      // delegation
    }
}
```

**Step 4 — Each child chooses its strategy with `super(...)`** ([`Vehicle/OffRoadVehicle.java`](Vehicle/OffRoadVehicle.java) and its siblings):

```java
public class OffRoadVehicle extends Vehicle {
    public OffRoadVehicle() {
        super(new SportsDriveStrategy());         // REUSES the same class as SportsVehicle
    }
}
```

**Step 5 — The client** ([`Main.java`](Main.java)): `new GoodsVehicle().drive()` prints "Normal Drive Capability"; `new OffRoadVehicle().drive()` prints "Sports Drive Capability".

**What we gained:**
- **Reusability:** the "sports drive" logic lives in exactly one class and is shared.
- **Scalability:** a new drive type means one new class; a new vehicle just picks an existing strategy.
- **(extra) Open/Closed Principle:** adding a strategy needs no edit to `Vehicle`.
- **(extra) Dependency Inversion Principle:** `Vehicle` depends on the `DriveStrategy` abstraction.
- **(extra) Testability:** a test can inject a fake `DriveStrategy`.

---

## Part 4 — Keywords / Terms

### Terms the video uses

1. **Design patterns** are principles (well-known, reusable solutions) for object-oriented programming. Design patterns help us build **manageable**, **scalable** and **reusable** software.

2. **Low Level Design (LLD)** is the part of system design that deals with classes, interfaces, relationships and design patterns. The video calls design patterns the most important part of LLD. **High Level Design (HLD)** is the other part of system design (services, databases, scaling), and the video mentions it at the end.

3. **Strategy Design Pattern** is the first design pattern of this series. It moves a varying behaviour (for example "how to drive") out of a class hierarchy into a separate family of classes behind one interface, so the behaviour can be reused and swapped.

4. **IS-A relationship** is shown with one arrow sign in UML. **An IS-A relationship is nothing but inheritance** (for example `SportsVehicle` IS-A `Vehicle`).

5. **HAS-A relationship** is shown with another sign in UML. It means one class holds a reference to another class (for example `Vehicle` HAS-A `DriveStrategy`). **(extra)** The formal names are **association**, **aggregation** (a hollow diamond in UML) and **composition** (a filled diamond in UML).

6. **Base class** (also called the **parent class**) is the class at the top of the hierarchy (`Vehicle`). **Child class** (also called the **subclass**) is a class that extends the base class (`PassengerVehicle`, `OffRoadVehicle`, `SportsVehicle`, `GoodsVehicle`).

7. **Parent–child relationship** is the video's everyday name for inheritance.

8. **Capability** is the video's word for a behaviour or an algorithm (for example the "normal drive capability" and the "special/sports drive capability").

9. **Override** (method overriding) means a child writes its own version of a parent method. In the problem, `OffRoadVehicle` and `SportsVehicle` override `drive()`.

10. **Duplicate code** (code duplication) is the core problem shown in the video: two siblings write the same overriding code because the base class does not have it.

11. **Code reusability** is what we lose with plain inheritance in this situation, and what we gain with the Strategy Pattern.

12. **Scalability / not scalable** in the video means that as the system grows (more features and more children), the design must not need more and more duplicate code.

13. **"Children at the same level share a capability that the base class does not have"** is the exact trigger for the Strategy Pattern according to the video.

14. **Interface** (`DriveStrategy`) is the abstraction for the family of behaviours. The video names it with a capital "D" for the Java naming convention.

15. **Concrete class** (also called a **concrete strategy**) is a class that implements the interface with real logic (`NormalDriveStrategy`, `SportsDriveStrategy`, `XYZDriveStrategy`).

16. **Constructor injection** is the technical term the video uses for passing the strategy object into `Vehicle` through its constructor instead of creating it inside `Vehicle` with `new`.

17. **"Do not write `new NormalDriveStrategy()` inside the base class"** is the video's rule: hard-coding the object **binds** the field to one behaviour and makes the design not scalable. The field must be **dynamic** (interface-typed and injected).

18. **`super(...)` call** is how each child passes its chosen strategy up to the `Vehicle` constructor (for example `super(new SportsDriveStrategy())`).

19. **Delegation** **(extra name for what the video shows)**: `Vehicle.drive()` does not contain the logic; it calls `driveObject.drive()`, so it delegates the work to the strategy object.

20. **Observer Design Pattern** and **Factory Design Pattern** are the next patterns the video says it will cover.

### Extra terms commonly asked in interviews

21. **GoF (Gang of Four)** are the four authors Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides. They wrote the 1994 book "Design Patterns: Elements of Reusable Object-Oriented Software", which defines 23 patterns in three groups: **creational**, **structural** and **behavioural**.

22. **The GoF definition of Strategy** is: *"Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it."* The Strategy Pattern is a **behavioural** pattern. **Policy Pattern** is another name for it.

23. **The three participants of the Strategy Pattern** are:
    - **Context:** the class that uses a strategy (`Vehicle`).
    - **Strategy:** the common interface (`DriveStrategy`).
    - **Concrete Strategy:** each implementation (`NormalDriveStrategy`, `SportsDriveStrategy`).

24. **Composition over inheritance** is the design principle behind the Strategy Pattern: reuse behaviour by holding an object (HAS-A) instead of inheriting it (IS-A).

25. **"Encapsulate what varies"** is the design principle that says the part of the code that changes (the drive algorithm) should be separated from the part that stays the same (the vehicle).

26. **"Program to an interface, not an implementation"** is the design principle behind declaring the field as `DriveStrategy` instead of `SportsDriveStrategy`.

27. **Runtime strategy switching** (setter injection) means the context exposes `setDriveStrategy(...)` so the behaviour can change while the program is running (for example switching a car from normal mode to sports mode).

28. **Functional interface** is an interface with exactly one abstract method. `DriveStrategy` is one, so in Java 8 and later a strategy can be written as a **lambda** (`() -> System.out.println("Eco drive")`).

29. **Real JDK examples of the Strategy Pattern** are `java.util.Comparator` (passed to `Collections.sort()` or `List.sort()`), `java.util.concurrent.RejectedExecutionHandler` (passed to `ThreadPoolExecutor`), and `javax.servlet.Filter` chains.

30. **Spring examples of the Strategy Pattern** are injecting `List<PaymentStrategy>` or `Map<String, PaymentStrategy>` of beans, the `PlatformTransactionManager` implementations, and the `AuthenticationProvider` implementations in Spring Security.

31. **Strategy vs State pattern:** both have the same class diagram. In Strategy, the **client chooses** the algorithm and the strategies do not know about each other. In State, the **object changes its own state** internally, and each state usually decides the next state.

32. **Strategy vs Template Method pattern:** Strategy changes the **whole algorithm** through composition (decided at runtime). Template Method keeps a fixed skeleton in a base class and lets subclasses change **some steps** through inheritance (decided at compile time).

33. **Strategy + Factory:** the Strategy Pattern says how to plug in a behaviour; a Factory (or a registry map) decides **which** strategy object to create, for example from a string such as `"UPI"` or `"CARD"`. See [`Factory/DriveStrategyFactory.java`](Factory/DriveStrategyFactory.java).

34. **Class explosion** is the downside of the Strategy Pattern: every algorithm becomes a class. Lambdas reduce this for small strategies.

### Extra terms for JavaScript / Node / React

35. **First-class functions** (functions can be stored in variables, passed as arguments and returned) mean that in JavaScript **a strategy can simply be a function**. A "family of strategies" is often a frozen object or a `Map` of functions.

36. **Duck typing** ("if it has a `drive()` method, it is a strategy") replaces Java's `implements` check. A runtime guard such as `typeof s?.drive === 'function'` fails fast.

37. **Abstract base class in JavaScript** is simulated with `new.target` (blocks `new DriveStrategy()`) plus methods that throw "must implement". In **TypeScript**, a real `interface DriveStrategy { drive(): string }` gives the check at compile time.

38. **Private class fields** (`#driveStrategy`, ES2022) keep the injected strategy hidden, like `private` in Java.

39. **Composition root** is the one place (for example `paymentDemo.js` or the app's bootstrap file) that knows the concrete classes and wires them together. The rest of the code depends only on abstractions.

40. **Props injection** is the React form of dependency injection: a component receives its strategy (a function, an object or a component) through props, just like `Vehicle` receives it through its constructor.

41. **Custom hook** (for example `useDriveStrategy`) holds the context's state logic (the current strategy and a setter), so any component can reuse it.

42. **Component as a strategy (render strategy)** means a registry maps a key to a React component (`{ UPI: UpiForm, CARD: CardForm }`), which replaces long ternary or `switch` chains in JSX.

---

## Part 5 — UML Diagram

```text
  ┌──────────────────────────────┐   HAS-A    ┌──────────────────────────┐
  │ Vehicle  (Context)           │◇──────────▶│ <<interface>>            │
  │ - driveObject: DriveStrategy │            │ DriveStrategy (Strategy) │
  │ + Vehicle(DriveStrategy)     │            │ + drive(): void          │
  │ + drive(): void              │            └────────────▲─────────────┘
  └──────────────▲───────────────┘                         │ implements (IS-A)
                 │ extends (IS-A)               ┌──────────┼──────────┐
   ┌─────────────┼─────────────┬──────────┐     │          │          │
   │             │             │          │   Normal     Sports      XYZ
Passenger     Sports       OffRoad     Goods  Drive      Drive       Drive
Vehicle       Vehicle      Vehicle     Vehicle Strategy  Strategy    Strategy
(Normal)      (Sports)     (Sports)    (Normal)  └─ Concrete Strategies ─┘
```

- **IS-A arrows** (inheritance): each vehicle extends `Vehicle`; each concrete strategy implements `DriveStrategy`.
- **HAS-A arrow** (composition/association): `Vehicle` holds a `DriveStrategy`.
- `SportsVehicle` and `OffRoadVehicle` both point to the same `SportsDriveStrategy`, so the shared code exists only once.

---

## Part 6 — Project Structure and How to Run

```text
StrategyDesignPattern/
├── README.md                          ← these notes
│
├── Main.java                          ← Client / entry point (like Store.java in ObserverPattern)
├── Strategy/                          ← package StrategyDesignPattern.Strategy
│   ├── DriveStrategy.java             ← Strategy (interface)
│   ├── NormalDriveStrategy.java       ← Concrete Strategy
│   ├── SportsDriveStrategy.java       ← Concrete Strategy
│   └── XYZDriveStrategy.java          ← Concrete Strategy (future capability)
├── Vehicle/                           ← package StrategyDesignPattern.Vehicle
│   ├── Vehicle.java                   ← Context (HAS-A DriveStrategy, constructor injection)
│   ├── PassengerVehicle.java          ← Concrete Context → NormalDriveStrategy
│   ├── SportsVehicle.java             ← Concrete Context → SportsDriveStrategy
│   ├── OffRoadVehicle.java            ← Concrete Context → SportsDriveStrategy (reuse)
│   └── GoodsVehicle.java              ← Concrete Context → NormalDriveStrategy
├── WithoutStrategy/                   ← package StrategyDesignPattern.WithoutStrategy (the problem)
│   ├── OldVehicle.java
│   ├── OldPassengerVehicle.java
│   ├── OldSportsVehicle.java
│   └── OldOffRoadVehicle.java         ← duplicate code
├── Factory/                           ← (extra) package StrategyDesignPattern.Factory
│   └── DriveStrategyFactory.java      ← Strategy + Factory / registry
│
├── javascript-node/                   ← JavaScript (ES modules) + Node.js
│   ├── package.json
│   └── src/
│       ├── index.js                   ← Client (npm start)
│       ├── strategy/                  ← DriveStrategy (abstract) + 3 concrete strategies
│       ├── vehicle/                   ← Vehicle (context) + 4 vehicles
│       ├── withoutStrategy/           ← the problem
│       ├── factory/                   ← driveStrategyFactory.js (Map registry)
│       ├── functional/                ← idiomatic JS: strategies as plain functions
│       └── payment/                   ← (extra) Node real-world: async payment service
│           ├── strategies/            ← PaymentStrategy + UpiPayment, CardPayment, WalletPayment
│           ├── paymentStrategyRegistry.js
│           ├── PaymentService.js      ← Context (no if/else)
│           └── paymentDemo.js         ← composition root (npm run payment)
│
└── react/                             ← React 18 + Vite
    ├── package.json, vite.config.js, index.html
    └── src/
        ├── App.jsx                    ← shows the 3 demos
        ├── strategies/                ← driveStrategies.js, sortStrategies.js (pure functions)
        ├── hooks/useDriveStrategy.js  ← context state as a custom hook
        └── components/
            ├── drive/                 ← VehicleCard (context), DriveModeSelector
            ├── products/              ← ProductList (sort strategy chosen at runtime)
            └── payment/               ← PaymentMethodForm + forms/ (component as a strategy)
```

### Run the Java version (JDK 8 or later)

The package names start at `DesignPattern/`, the same as ObserverPattern, so compile from there:

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern && javac -d /tmp/strategy $(find StrategyDesignPattern -name "*.java") && java -cp /tmp/strategy StrategyDesignPattern.Main
```

Expected output:

```text
=== WITHOUT Strategy Pattern (duplicate code) ===
OldPassengerVehicle: Normal Drive Capability
OldSportsVehicle: Sports Drive Capability
OldOffRoadVehicle: Sports Drive Capability   <- duplicate of OldSportsVehicle.drive()

=== WITH Strategy Pattern (constructor injection) ===
PassengerVehicle: Normal Drive Capability
SportsVehicle: Sports Drive Capability
OffRoadVehicle: Sports Drive Capability
GoodsVehicle: Normal Drive Capability

=== (extra) Switching the strategy at runtime ===
Normal Drive Capability
Sports Drive Capability

=== (extra) Lambda as a strategy (Java 8+) ===
Eco Drive Capability

=== (extra) Strategy chosen by a factory ===
XYZ Drive Capability
```

### Run the JavaScript / Node version (Node 18 or later, no dependencies)

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/StrategyDesignPattern/javascript-node && npm start
```

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/StrategyDesignPattern/javascript-node && npm run payment
```

Expected output of `npm run payment`:

```text
Supported types: UPI, CARD, WALLET

Order 101 [UPI] -> SUCCESS: Paid ₹300 via UPI
Order 102 [CARD] -> SUCCESS: Paid ₹1020.00 by card (2% fee)
Order 103 [WALLET] -> SUCCESS: Paid ₹400 from wallet
Order 104 [WALLET] -> FAILED: Insufficient wallet balance (₹100)
Order 105 [NETBANKING] -> ERROR: Unsupported payment type: NETBANKING
```

### Run the React version

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/StrategyDesignPattern/react && npm install && npm run dev
```

Then open the URL that Vite prints (usually http://localhost:5173).

---

## Part 7 — JavaScript / Node Version

### 7.1 Class-based (a direct translation of the Java design)

```js
// strategy/DriveStrategy.js — the "interface" as an abstract base class
export class DriveStrategy {
  constructor() {
    if (new.target === DriveStrategy) throw new TypeError('DriveStrategy is abstract');
  }
  drive() { throw new Error(`${this.constructor.name} must implement drive()`); }
}

// strategy/SportsDriveStrategy.js — a concrete strategy
export class SportsDriveStrategy extends DriveStrategy {
  drive() { return 'Sports Drive Capability'; }
}

// vehicle/Vehicle.js — the context with constructor injection + duck-typing guard
export class Vehicle {
  #driveStrategy;
  constructor(driveStrategy) { this.setDriveStrategy(driveStrategy); }
  setDriveStrategy(s) {
    if (typeof s?.drive !== 'function') throw new TypeError('driveStrategy must have a drive() method');
    this.#driveStrategy = s;
  }
  drive() { return this.#driveStrategy.drive(); }
}

// vehicle/OffRoadVehicle.js — the child chooses its strategy through super()
export class OffRoadVehicle extends Vehicle {
  constructor() { super(new SportsDriveStrategy()); }
}
```

### 7.2 Functional (the idiomatic JavaScript version)

```js
// functional/driveStrategies.js
export const driveStrategies = Object.freeze({
  normal: () => 'Normal Drive Capability',
  sports: () => 'Sports Drive Capability',
  xyz:    () => 'XYZ Drive Capability',
});

export const createVehicle = (name, driveStrategy) => ({ name, drive: () => driveStrategy() });

// usage
createVehicle('Jeep', driveStrategies.sports).drive();   // 'Sports Drive Capability'
```

**When to use which:** use plain functions when a strategy is one stateless function (most JS/React code). Use classes when a strategy has several methods, holds dependencies (for example `WalletPayment` gets a balance store), or when the team writes TypeScript with interfaces.

### 7.3 Node real-world: async payment service (no if/else)

```js
// payment/PaymentService.js — Context
export class PaymentService {
  #registry;
  constructor(registry) { this.#registry = registry; }      // DI
  async checkout(order) {
    const strategy = this.#registry.get(order.paymentType); // throws for unknown types
    const result = await strategy.pay(order);               // every strategy: same async contract
    return { orderId: order.id, type: order.paymentType, ...result };
  }
}

// payment/paymentDemo.js — composition root (the only file that knows concrete classes)
const registry = new PaymentStrategyRegistry([new UpiPayment(), new CardPayment(), new WalletPayment(balances)]);
const paymentService = new PaymentService(registry);

// Express route:
// app.post('/checkout', async (req, res, next) => {
//   try { res.json(await paymentService.checkout(req.body)); } catch (err) { next(err); }
// });
```

Key points that interviewers look for in this code:
- **No `if/else` or `switch`** on the payment type: the registry (`Map`) picks the strategy.
- **The same return shape** (`{ success, transactionId, message }`) from every strategy, which is LSP.
- **A `Map`, not a plain object,** for the registry, so a key such as `"__proto__"` cannot cause prototype-pollution bugs.
- **Duplicate-type detection** when the registry is built, so a configuration mistake fails at startup.
- **`Promise.allSettled`**, so one failing order does not reject the whole batch.

---

## Part 8 — React Version

### 8.1 The video's example: strategy injected through props + a custom hook

```jsx
// strategies/driveStrategies.js — strategy family + each vehicle's default (like super(new ...))
export const driveStrategies = Object.freeze({
  normal: { label: 'Normal', drive: () => 'Normal Drive Capability' },
  sports: { label: 'Sports', drive: () => 'Sports Drive Capability' },
  xyz:    { label: 'XYZ',    drive: () => 'XYZ Drive Capability' },
});
export const vehicles = [
  { id: 'offroad', name: 'Off-Road Vehicle', defaultStrategy: 'sports' },  // reuses "sports"
  /* ... */
];

// hooks/useDriveStrategy.js — context state (current strategy + runtime switch)
export function useDriveStrategy(initialKey) {
  const [strategyKey, setStrategyKey] = useState(initialKey);
  const changeStrategy = useCallback((key) => {
    if (!driveStrategies[key]) throw new Error(`Unknown drive strategy: ${key}`);
    setStrategyKey(key);
  }, []);
  return { strategyKey, strategy: driveStrategies[strategyKey], changeStrategy };
}

// components/drive/VehicleCard.jsx — Context component
export function VehicleCard({ name, defaultStrategy }) {
  const { strategyKey, strategy, changeStrategy } = useDriveStrategy(defaultStrategy);
  return (
    <div className="card">
      <strong>{name}</strong>
      <div>{strategy.drive()}</div>
      <DriveModeSelector value={strategyKey} onChange={changeStrategy} />
    </div>
  );
}
```

### 8.2 Sort strategies (the most common React interview use)

```jsx
// strategies/sortStrategies.js
export const sortStrategies = Object.freeze({
  relevance:    { label: 'Relevance',          compare: () => 0 },
  priceLowHigh: { label: 'Price: low to high', compare: (a, b) => a.price - b.price },
  priceHighLow: { label: 'Price: high to low', compare: (a, b) => b.price - a.price },
  nameAZ:       { label: 'Name: A to Z',       compare: (a, b) => a.name.localeCompare(b.name) },
});
export const sortProducts = (products, key) =>
  [...products].sort((sortStrategies[key] ?? sortStrategies.relevance).compare);   // copy: never mutate state

// components/products/ProductList.jsx
const [sortKey, setSortKey] = useState('relevance');
const sorted = useMemo(() => sortProducts(products, sortKey), [products, sortKey]);
```

### 8.3 Component as a strategy (replaces ternary chains in JSX)

```jsx
// components/payment/paymentFormStrategies.js
export const paymentFormStrategies = Object.freeze({
  UPI:    { label: 'UPI',    Component: UpiForm },
  CARD:   { label: 'Card',   Component: CardForm },
  WALLET: { label: 'Wallet', Component: WalletForm },
});

// components/payment/PaymentMethodForm.jsx
export function PaymentMethodForm() {
  const [method, setMethod] = useState('UPI');
  const [lastResult, setLastResult] = useState(null);
  const { Component } = paymentFormStrategies[method];        // capital C: JSX treats it as a component
  return <Component key={method} onSubmit={setLastResult} />; // same props contract for every form
}
```

**BAD (what this replaces):**

```jsx
{method === 'UPI' ? <UpiForm onSubmit={f} /> : method === 'CARD' ? <CardForm onSubmit={f} /> : <WalletForm onSubmit={f} />}
```

---

## Part 9 — Real-World Uses

### 9.1 `Comparator` is the Strategy Pattern inside the JDK

```java
List<String> names = new ArrayList<>(Arrays.asList("Ravi", "Aarav", "Zoya"));
names.sort(Comparator.naturalOrder());                  // strategy 1: alphabetical
names.sort(Comparator.comparing(String::length));       // strategy 2: by length
// List.sort() is the context; each Comparator is a concrete strategy.
// JavaScript equivalent: array.sort((a, b) => a.price - b.price) — the comparator is the strategy.
```

### 9.2 Spring Boot: a payment service without `if/else`

```java
public interface PaymentStrategy {
    String type();                  // "UPI", "CARD", "WALLET"
    void pay(BigDecimal amount);
}

@Service
public class PaymentService {
    private final Map<String, PaymentStrategy> strategies;

    // Spring injects every PaymentStrategy bean; we index them by type.
    public PaymentService(List<PaymentStrategy> all) {
        this.strategies = all.stream().collect(Collectors.toMap(PaymentStrategy::type, s -> s));
    }

    public void pay(String type, BigDecimal amount) {
        PaymentStrategy strategy = strategies.get(type);
        if (strategy == null) throw new IllegalArgumentException("Unsupported payment type: " + type);
        strategy.pay(amount);
    }
}
// Adding NetBanking = one new @Component class. PaymentService never changes (OCP).
```

### 9.3 Where the Strategy Pattern shows up in LLD interview problems

| LLD problem | Context | Strategy interface | Concrete strategies |
|---|---|---|---|
| Parking Lot | `ParkingLot` / `EntranceGate` | `ParkingSpotFindingStrategy`, `PricingStrategy` | NearestToEntrance, NearestToElevator; HourlyPricing, MinutePricing |
| Elevator System | `ElevatorController` | `ElevatorSelectionStrategy` | NearestElevator, LeastBusy, ZoneBased |
| Ride Booking (Uber) | `RideMatcher` | `DriverMatchingStrategy`, `FareStrategy` | NearestDriver, HighestRated; SurgePricing |
| Splitwise | `Expense` | `SplitStrategy` | EqualSplit, ExactSplit, PercentSplit |
| Rate Limiter | `RateLimiter` | `RateLimitingAlgorithm` | TokenBucket, LeakyBucket, SlidingWindow |
| Cache | `Cache` | `EvictionPolicy` | LRU, LFU, FIFO |
| Notification System | `NotificationService` | `NotificationChannel` | Email, SMS, Push |
| Frontend form library | `<Form>` | `ValidationStrategy` | required, email, minLength, custom |

---

## Part 10 — 10 SDE-2 Level Interview Questions (design + Java)

### Q1. What problem does the Strategy Pattern solve? Explain it with the exact situation where plain inheritance fails.
Plain inheritance fails when **sibling classes at the same level need the same behaviour, but that behaviour is not in the parent**. Each sibling must override and copy the same code (in the video, `SportsVehicle` and `OffRoadVehicle` both copy the sports-drive logic). Duplicate code grows with features × subclasses, bug fixes must be repeated, and the design does not scale. The Strategy Pattern pulls that behaviour into its own class hierarchy behind an interface, so every class that needs it reuses one implementation through composition.

### Q2. Name the participants of the Strategy Pattern and map them to the video's example.
**Context** = `Vehicle` (holds a reference and delegates). **Strategy** = the `DriveStrategy` interface. **Concrete Strategies** = `NormalDriveStrategy`, `SportsDriveStrategy`, `XYZDriveStrategy`. **Client** = the code (or the subclass constructor) that chooses which concrete strategy to give the context.

### Q3. Why must `Vehicle` not write `new NormalDriveStrategy()` itself? Which SOLID principles does constructor injection satisfy?
Creating the concrete object inside the context **hard-codes** one behaviour (tight coupling), so every new behaviour means editing `Vehicle`, which violates the **Open/Closed Principle**. Declaring the field as the interface and injecting it follows the **Dependency Inversion Principle** (depend on abstractions) and lets a unit test pass a mock. It also follows **Single Responsibility**: the vehicle manages vehicle state and the strategy owns the algorithm.

### Q4. How do you change a strategy at runtime, and what thread-safety concerns does that create?
Add a setter (`setDriveStrategy(...)`), or pass the strategy as a method argument (`drive(DriveStrategy s)`). If the context is shared across threads, a plain field can be read while another thread writes it. Make it `volatile` (for visibility) or use an `AtomicReference<DriveStrategy>`, and keep the strategies themselves **stateless** so one instance can be shared safely (for example as a Spring singleton bean). If a strategy must hold per-request state, create a new instance per call, or pass the state in as a parameter.

### Q5. What is the difference between the Strategy Pattern and the State Pattern? Their UML looks identical.
The structure is the same (a context delegates to an interface), but the **intent** and **who switches** differ. In **Strategy**, the client picks the algorithm, the strategies are independent and unaware of each other, and the choice is usually made once (for example the payment method). In **State**, the context's behaviour changes because its **internal state** changes, the states usually know the next state and trigger transitions themselves (for example a vending machine moving from `Idle` to `HasCoin` to `Dispensing`), and the switching happens many times during the object's life.

### Q6. Strategy Pattern vs Template Method Pattern: when would you choose each?
**Template Method** uses **inheritance**: a base class fixes the skeleton of an algorithm (`final process() { validate(); transform(); save(); }`) and subclasses override some steps; it is decided at compile time and suits algorithms whose order never changes. **Strategy** uses **composition**: the whole algorithm is swapped and can be changed at runtime or combined independently (a vehicle's drive strategy and its fuel strategy can vary separately without 2 × 2 subclasses). Prefer Strategy when you would otherwise face a subclass explosion or need runtime switching.

### Q7. You have `if (type.equals("UPI")) … else if ("CARD") … else if ("WALLET") …` in a service. Refactor it. How does the code pick the right strategy without an if/else?
Create a `PaymentStrategy` interface with `type()` and `pay()`, with one class per payment type. Build a `Map<String, PaymentStrategy>` registry. In Spring, inject `List<PaymentStrategy>` and collect it into a map by `type()`, or inject `Map<String, PaymentStrategy>` directly, where the bean name is the key. The service does `strategies.get(type).pay(amount)` and throws a clear exception for unknown types. This is **Strategy + Factory/registry**; adding a type means adding one bean, with no edit to the service.

### Q8. What are the drawbacks of the Strategy Pattern, and how do you reduce them?
(1) **Class explosion:** one class per algorithm. For small, stateless strategies use **lambdas** or enum-based strategies (`enum DriveMode implements DriveStrategy { NORMAL { … }, SPORTS { … } }`). (2) **The client must know the strategies** to choose one; hide this behind a factory or registry. (3) **Communication overhead:** the context may pass data that some strategies do not need; pass a small context object, or pass only what all strategies need. (4) It is **overkill** when there are only one or two stable algorithms; then a simple method is better (YAGNI).

### Q9. Show where the Strategy Pattern appears in the JDK and in Spring.
JDK: `Comparator` passed to `List.sort()` or `TreeMap`; `RejectedExecutionHandler` passed to `ThreadPoolExecutor` (`AbortPolicy`, `CallerRunsPolicy`, `DiscardPolicy`); `java.util.function` interfaces passed to the Streams API; `LayoutManager` in Swing. Spring: `PlatformTransactionManager` (JDBC, JPA, JTA), the `AuthenticationProvider` list in Spring Security, `ResourceLoader`, `HandlerMapping`, and the `PasswordEncoder` implementations (BCrypt, Argon2). Being able to quote one or two of these shows real experience in an interview.

### Q10. Design the pricing module of a Parking Lot so that pricing can differ by vehicle type and by time of day, and new rules can be added without code changes in the core.
Define `interface PricingStrategy { Money calculate(Ticket ticket); }` with `HourlyPricing`, `FlatRatePricing` and `WeekendSurgePricing`. `ParkingLot` (or `ExitGate`) is the **context** and holds a strategy that a `PricingStrategyFactory` resolves from configuration (vehicle type plus time slot), so the rules can change by config. To combine rules (base hourly rate + weekend surcharge + EV discount), use the **Decorator pattern** around a strategy, or a `CompositePricingStrategy` that chains strategies. Keep strategies stateless and unit-test each one alone. Mention OCP (a new rule is a new class), DIP (the gate depends on the interface), and that the same idea applies to `ParkingSpotFindingStrategy` (nearest to the entrance, nearest to the elevator).

---

## Part 11 — 5 Interview Questions for JavaScript / Node / React

### J1. JavaScript has no interfaces. How do you implement the Strategy Pattern, and how do you protect the contract?
The simplest way is **a function per strategy** (first-class functions) in a frozen object or a `Map`. For multi-method strategies, use classes with an abstract base (a `new.target` guard plus methods that throw "must implement"). Protect the contract at runtime with **duck-typing guards** (`typeof s?.drive === 'function'`) at the point of injection, so errors fail fast. In TypeScript, declare `interface DriveStrategy { drive(): string }` so the compiler checks every implementation.

### J2. In a Node/Express service, how would you add a new payment provider without touching existing code? How do you handle unknown types and partial failures?
Each provider is a strategy module with the same async contract (`type` and `pay(order)` returning the same result shape). A **registry** built from a list of strategies in the **composition root** maps type → strategy; adding a provider means writing one module and adding it to that list. Unknown types throw a typed error that an Express error middleware turns into HTTP 400. For batches, use `Promise.allSettled` so one failure does not reject everything, and add timeouts or retries inside each strategy, because they differ per provider.

### J3. Why use a `Map` instead of a plain object for a strategy registry in JavaScript?
A plain object inherits from `Object.prototype`, so a lookup such as `registry['constructor']` or `registry['__proto__']` returns something that is not a strategy. With user-supplied keys (for example `req.body.paymentType`) this can cause bugs or prototype-pollution issues. A `Map` has no inherited keys, accepts any key type, keeps insertion order and has `.has()` / `.size`. If you must use an object, create it with `Object.create(null)` or check `Object.hasOwn(registry, key)`.

### J4. How does the Strategy Pattern appear in React? Give two examples and the pitfalls.
(1) **A function or object passed through props**, for example a comparator for sorting, a validation function, or a pricing function (props injection is DI). (2) **Component as a strategy**: a registry `{ UPI: UpiForm, CARD: CardForm }` and `const { Component } = registry[method]; <Component onSubmit={...} />`, which replaces ternary chains. Pitfalls: the variable holding a component must start with a capital letter; define strategy objects **outside** the component (or memoize them) so they are not recreated on every render and do not break `React.memo` or `useEffect` dependencies; never sort state in place (sort a copy); add `key={method}` when switching forms so old input state does not leak into the new form.

### J5. Strategy vs Higher-Order Component vs custom hook in React: when do you use which?
A **strategy** chooses *which algorithm or component* runs for a given key or prop (sorting, validation, payment form). A **custom hook** reuses *stateful logic* across components (`useDriveStrategy` keeps the current strategy and the switcher). A **Higher-Order Component** wraps a component to add behaviour (auth guard, logging); it is mostly replaced by hooks in modern React. They combine naturally: a custom hook can hold the selected strategy, and the component renders the strategy chosen from a registry.

---

## Part 12 — Quick Revision

| Item | Remember this |
|---|---|
| Type | A behavioural design pattern (GoF), also called the Policy Pattern. |
| GoF definition | Define a family of algorithms, encapsulate each one, and make them interchangeable. |
| Video's trigger | Children at the same level need the same capability, and the base class does not have it, which causes duplicate code and poor scalability. |
| Video's example | `Vehicle` HAS-A `DriveStrategy`; `NormalDriveStrategy`, `SportsDriveStrategy`, `XYZDriveStrategy`; `SportsVehicle` and `OffRoadVehicle` both reuse `SportsDriveStrategy`. |
| Key technique | Constructor injection (`super(new SportsDriveStrategy())`), never `new` inside the base class. |
| Relationships | IS-A = inheritance (vehicles, strategies); HAS-A = composition (`Vehicle` → `DriveStrategy`). |
| Principles | Composition over inheritance, encapsulate what varies, program to an interface, OCP, DIP. |
| Participants | Context, Strategy (interface), Concrete Strategy, Client. |
| JavaScript | A strategy can be just a function; registry = frozen object or `Map`; duck-typing guard; TypeScript interface. |
| Node | Async strategies with the same result shape, a registry in the composition root, `Promise.allSettled`, error middleware. |
| React | Strategy via props, custom hook for the current strategy, component as a strategy (registry instead of ternaries). |
| JDK examples | `Comparator`, `RejectedExecutionHandler`. |
| Compared with | State (the object switches itself), Template Method (inheritance, fixed skeleton), Factory (decides which strategy to create). |
| Drawbacks | Class explosion (use lambdas or functions), the client must know the strategies (use a factory or registry). |
| Next in the series | Observer Design Pattern, Factory Design Pattern. |
