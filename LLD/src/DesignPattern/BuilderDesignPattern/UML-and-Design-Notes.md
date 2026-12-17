# Builder Design Pattern — Complete Notes (video, UML, Java, JavaScript/Node, React, interview Q&A)

**Source video:** "23. Builder Design Pattern with Examples, LLD | Low Level Design Interview Question | System Design"
**Channel (author of the video):** Concept && Coding - by Shrayansh
**Playlist:** Low Level Design from Basics to Advanced (video number 27 in the playlist)
**URL:** https://www.youtube.com/watch?v=qOLRxN5eVC0
**Length:** about 26 minutes 33 seconds
**Related notes:** [1_SolidDesignPattern.md](../1_SolidDesignPattern.md), [StrategyDesignPattern](../StrategyDesignPattern/UML-and-Design-Notes.md), [ObserverPattern](../ObserverPattern/UML-and-Design-Notes.md), [ProxyDesignPattern](../ProxyDesignPattern/UML-and-Design-Notes.md), [AdapterDesignPattern](../AdapterDesignPattern/UML-and-Design-Notes.md)

> **Source note:** This video is **members-only** (the channel's "Unlock Tier-Advanced" membership), and it has no public captions, so **no transcript could be read** for these notes. Part 1 follows the **chapter list from the video's public description**: 00:00 Introduction, 01:30 Problems it solves, 05:06 Example and implementation, 20:40 Builder Pattern vs Decorator Pattern. The example (a `Student` built by an `EngineeringStudentBuilder` or an `MBAStudentBuilder`, with a `Director`) is the channel's standard Builder example. Check it against the video if you are a member and fix anything that differs. The video's description says that its code is shared only in the member community post. Terms and code marked **(extra)** are commonly asked in interviews and are not claimed to be from the video.

---

## Table of Contents

1. [What the Video Covers](#part-1--what-the-video-covers)
2. [What Problem Are We Solving? (short version)](#part-2--what-problem-are-we-solving-short-version)
3. [The Problem: Telescoping Constructors](#part-3--the-problem-telescoping-constructors)
4. [What Happens Without the Pattern? (step by step)](#part-4--what-happens-without-the-pattern-step-by-step)
5. [The Solution: Builder Pattern](#part-5--the-solution-builder-pattern)
6. [Keywords / Terms](#part-6--keywords--terms)
7. [UML Class Diagram](#part-7--uml-class-diagram)
8. [IS-A and HAS-A Relationships in This Design](#part-8--is-a-and-has-a-relationships-in-this-design)
9. [Why Does Each Class Exist?](#part-9--why-does-each-class-exist)
10. [What Does This Method Signature Mean?](#part-10--what-does-this-method-signature-mean)
11. [Object Creation and Call Flow](#part-11--object-creation-and-call-flow)
12. [Builder Pattern vs Decorator Pattern (the video's last chapter)](#part-12--builder-pattern-vs-decorator-pattern-the-videos-last-chapter)
13. [Project Structure and How to Run](#part-13--project-structure-and-how-to-run)
14. [JavaScript / Node Version](#part-14--javascript--node-version)
15. [React Version](#part-15--react-version)
16. [Real-World Uses](#part-16--real-world-uses)
17. [Interview-Ready Notes](#part-17--interview-ready-notes)
18. [Quick Interview Questions (with answers)](#part-18--quick-interview-questions-with-answers)
19. [10 SDE-2 Level Interview Questions — Set 1 (design + Java, with model answers)](#part-19--10-sde-2-level-interview-questions--set-1-design--java-with-model-answers)
20. [SDE-2 Interview Questions — Set 2 (UML and code, with model answers)](#part-20--sde-2-interview-questions--set-2-uml-and-code-with-model-answers)
21. [5 Interview Questions for JavaScript / Node / React (with model answers)](#part-21--5-interview-questions-for-javascript--node--react-with-model-answers)
22. [Quick Revision](#part-22--quick-revision)

---

## Part 1 — What the Video Covers

(The timestamps come from the video's public chapter list. See the source note above.)

- **00:00 — Introduction.** The Builder Design Pattern is a **creational** design pattern. It is used when an object is **complex**: it has many fields, and many of them are optional. The builder creates the object **step by step**, and the last step (`build()`) gives back the finished object.
- **01:30 — Problems it solves.** If a class has many optional fields, we end up writing **many constructors** (one for every combination of fields). This is called the **telescoping constructor** problem. The calls look like `new Student(1, 22, "Sj", null, null, null)`, and nobody can tell which `null` belongs to which field. The alternative (one empty constructor plus setters) leaves the object **half-built and mutable**.
- **05:06 — Example and implementation.**
  - `Student` (the Product) has `rollNumber`, `age`, `name`, `fatherName`, `motherName` and `subjects`. Its constructor takes a `StudentBuilder`.
  - `StudentBuilder` (an abstract class) holds the same fields and has one setter per field. Every setter **returns the builder itself** (`return this;`), so the calls can be chained. `setSubjects()` is **abstract**, and `build()` returns `new Student(this)`.
  - `EngineeringStudentBuilder` and `MBAStudentBuilder` (the concrete builders) fill in different subjects.
  - `Director` takes a builder and knows the **order of the steps** for each kind of student (`createEngineeringStudent()`, `createMBAStudent()`).
  - `Client` (our `Main`) creates two directors, one per builder, and calls `createStudent()` on each.
- **20:40 — Builder Pattern vs Decorator Pattern.** Both seem to "add things" to an object, so they are often confused. A builder is used when the **number of combinations is fixed and known**, and the result is created **once**. A decorator is used when features must be **stacked at runtime in unlimited combinations** (for example pizza toppings), and every layer keeps the same interface. See Part 12.

---

## Part 2 — What Problem Are We Solving? (short version)

A `Student` has two required fields (`rollNumber` and `name`) and four optional ones (`age`, `fatherName`, `motherName` and `subjects`).

With constructors only, we need a constructor for every useful combination, and the call sites become a row of numbers and `null`s that are easy to get wrong. With an empty constructor and setters, the object can be used before all the required fields are set, and anyone can change it later.

With a builder, the client sets **only the fields it needs, by name**, in any order. `build()` checks that the required fields are present and then creates the `Student` **in one go**, as an **immutable** object (its fields are `final`).

---

## Part 3 — The Problem: Telescoping Constructors

The file `java/WithoutBuilder/TelescopingStudent.java` shows the problem:

```java
public TelescopingStudent(int rollNumber, String name)
public TelescopingStudent(int rollNumber, int age, String name)
public TelescopingStudent(int rollNumber, int age, String name, String fatherName)
public TelescopingStudent(int rollNumber, int age, String name, String fatherName, String motherName)
public TelescopingStudent(int rollNumber, int age, String name, String fatherName, String motherName, List<String> subjects)
```

Each constructor calls the next one with one more argument, so the list "telescopes" (gets longer like a telescope).

| Problem | Why it hurts |
|---|---|
| Too many constructors | With *n* optional fields there are up to 2ⁿ combinations. We cannot write a constructor for each one. |
| Unreadable calls | `new TelescopingStudent(1, 22, "Sj", null, null, null)` does not say which value is which. |
| Silent bugs | `fatherName` and `motherName` are both `String`, so swapping them still compiles. |
| Overloading limits | Two constructors with the same parameter types (for example `(int, String)` for "roll number + name" and "roll number + father's name") cannot both exist. |
| Setter alternative is worse | `new Student()` followed by setters leaves the object half-built (an inconsistent state) and mutable, so it cannot be safely shared between threads. |

---

## Part 4 — What Happens Without the Pattern? (step by step)

1. The `Student` class starts with three fields and one constructor.
2. A new requirement adds `fatherName`. We add a second constructor so old callers still work.
3. `motherName` and `subjects` are added. Now there are five constructors, and most callers pass `null` for fields they do not care about.
4. A developer passes the mother's name where the father's name should be. It compiles, and the bug is found only in production.
5. Someone switches to setters to "fix" readability. Now a `Student` without a `name` can be created and passed around, because nothing checks the object as a whole.
6. Every new field makes all of this worse. The class breaks the **Open/Closed Principle** (each change edits the constructors) and is hard to read and test.

---

## Part 5 — The Solution: Builder Pattern

**GoF intent:** "Separate the construction of a complex object from its representation so that the same construction process can create different representations."

In simple words: **a separate object (the builder) collects the values one at a time, and a final `build()` call creates the finished, valid object.**

**Shape of the solution**

```java
// Product: can only be created from a builder
public class Student {
    private final int rollNumber;
    ...
    public Student(StudentBuilder builder) {
        this.rollNumber = builder.rollNumber;
        ...
    }
}

// Builder: one chained setter per field, then build()
public abstract class StudentBuilder {
    public int rollNumber;
    ...
    public StudentBuilder setRollNumber(int rollNumber) {
        this.rollNumber = rollNumber;
        return this;                         // enables chaining
    }
    public abstract StudentBuilder setSubjects();
    public Student build() {
        // validate the whole object once
        return new Student(this);
    }
}
```

**The client then writes:**

```java
Student s = new EngineeringStudentBuilder()
        .setRollNumber(7)
        .setName("Asha")
        .setMotherName("Meera")
        .setSubjects()
        .build();
```

**What we gain**

- **Readable calls:** every value is named by its setter.
- **Only what you need:** optional fields are simply not called.
- **Valid objects only:** `build()` checks the required fields before the object exists.
- **Immutability:** the product's fields are `final`, and there are no setters on the product.
- **Different representations:** `EngineeringStudentBuilder` and `MBAStudentBuilder` build different students with the same steps.
- **Reusable recipes:** the `Director` keeps the standard step order in one place.

---

## Part 6 — Keywords / Terms

### Terms of the pattern (the roles in the example)

| Term | Meaning | In this example |
|---|---|---|
| **Product** | The complex object being built. | `Student` |
| **Builder** (abstract builder) | Declares the build steps and usually holds the values. | `StudentBuilder` |
| **Concrete Builder** | Implements the steps for one variant of the product. | `EngineeringStudentBuilder`, `MBAStudentBuilder` |
| **Director** | Knows the order of the steps for a standard product. It is **optional**. | `Director` |
| **Client** | Chooses a builder (and a director, if any) and gets the product. | `Main` |
| **`build()`** | The final step that validates and returns the product. | `StudentBuilder.build()` |

### Extra terms commonly asked in interviews

| Term | Meaning |
|---|---|
| **Creational pattern** | A GoF category about how objects are created (Singleton, Factory Method, Abstract Factory, Builder, Prototype). |
| **Telescoping constructor** | An anti-pattern: many overloaded constructors, each adding one more parameter. |
| **Fluent interface / method chaining** | Each method returns `this`, so calls can be written as one chain. |
| **Immutable object** | An object whose state cannot change after it is created (`final` fields, no setters). It is thread-safe by design. |
| **Static nested builder** (Joshua Bloch's builder, from the book *Effective Java*, Item 2) | The builder is a `public static` class inside the product, and the product's constructor is `private`. See `java/StaticNestedBuilder/User.java`. |
| **Lombok `@Builder`** | A Java annotation that generates a static nested builder at compile time. |
| **Step builder** | A builder that forces the order of steps by returning a different interface after each step, so required fields cannot be skipped (checked by the compiler). |
| **Test data builder** | A builder used in tests to create objects with sensible defaults (for example `aStudent().withName("X").build()`). |
| **Defensive copy** | Copying a mutable value (such as a list) into the product, so later changes to the builder's list cannot change the product. |
| **Inconsistent state** | An object that exists but is not yet valid (the JavaBeans setter problem). |

### Extra terms for JavaScript / Node / React

| Term | Meaning |
|---|---|
| **Options object** | `createStudent({ rollNumber, name, age = 0 })`: named fields with defaults. It is JavaScript's simplest answer to telescoping constructors. |
| **`Object.freeze()`** | Makes an object immutable at runtime (shallow). |
| **Private class fields (`#field`)** | Real private state in JavaScript classes, used in the SQL query builder. |
| **Query builder** | A library such as Knex.js that builds SQL step by step (`select().from().where()`). |
| **`URLSearchParams`** | A built-in browser and Node class that builds a query string step by step. |

---

## Part 7 — UML Class Diagram

```mermaid
classDiagram
    direction LR

    class Student {
        -rollNumber: int
        -age: int
        -name: String
        -fatherName: String
        -motherName: String
        -subjects: List~String~
        +Student(builder: StudentBuilder)
        +toString() String
    }

    class StudentBuilder {
        <<abstract>>
        +rollNumber: int
        +age: int
        +name: String
        +fatherName: String
        +motherName: String
        +subjects: List~String~
        +setRollNumber(rollNumber: int) StudentBuilder
        +setAge(age: int) StudentBuilder
        +setName(name: String) StudentBuilder
        +setFatherName(fatherName: String) StudentBuilder
        +setMotherName(motherName: String) StudentBuilder
        +setSubjects()* StudentBuilder
        +build() Student
    }

    class EngineeringStudentBuilder {
        +setSubjects() StudentBuilder
    }

    class MBAStudentBuilder {
        +setSubjects() StudentBuilder
    }

    class Director {
        -studentBuilder: StudentBuilder
        +Director(studentBuilder: StudentBuilder)
        +createStudent() Student
        -createEngineeringStudent() Student
        -createMBAStudent() Student
    }

    class Main {
        +main(args: String[]) void
    }

    StudentBuilder <|-- EngineeringStudentBuilder : extends / IS-A
    StudentBuilder <|-- MBAStudentBuilder : extends / IS-A
    StudentBuilder ..> Student : creates (build)
    Student ..> StudentBuilder : reads values in constructor
    Director o--> StudentBuilder : HAS-A (passed in)
    Main ..> Director : uses
    Main ..> EngineeringStudentBuilder : creates
    Main ..> MBAStudentBuilder : creates
```

**UML arrow key**

- `<|--` / hollow triangle with a solid line: generalization or inheritance (`extends`).
- `<|..` / hollow triangle with a dashed line: realization (`implements` an interface).
- `o-->` / hollow diamond: aggregation, a HAS-A reference to an object that is created outside and passed in.
- `..>`: dependency, used temporarily (for example a method parameter, a local variable or a created object).
- A `*` after a method (`setSubjects()*`) or *italics* means the method is abstract.

### Text version of the UML diagram

```text
  ┌──────────┐  creates   ┌───────────────────────────┐   HAS-A   ┌──────────────────────────────────┐
  │  Client  │───────────▶│ Director                  │◇─────────▶│ <<abstract>> StudentBuilder      │
  │  (Main)  │            │ - studentBuilder          │           │ + rollNumber, age, name, ...     │
  └──────────┘            │ + createStudent(): Student│           │ + setRollNumber(): StudentBuilder│
                          └───────────────────────────┘           │ + setName(): StudentBuilder ...  │
                                                                  │ + setSubjects()  (abstract)      │
                                                                  │ + build(): Student ──────────────┼──▶ new Student(this)
                                                                  └───────────────▲──────────────────┘          │
                                                                                  │ extends (IS-A)              ▼
                                                     ┌────────────────────────────┴───────────┐     ┌──────────────────────┐
                                                     │                                        │     │ Student (Product)    │
                                       ┌─────────────┴──────────────┐       ┌─────────────────┴───┐ │ all fields final     │
                                       │ EngineeringStudentBuilder  │       │ MBAStudentBuilder   │ │ only built by builder│
                                       │ setSubjects(): DSA, OS, CA │       │ setSubjects(): Eco, │ └──────────────────────┘
                                       └────────────────────────────┘       │ Business, Ops       │
                                                                            └─────────────────────┘
```

- **IS-A arrow:** each concrete builder extends the abstract builder.
- **HAS-A arrow:** the Director holds one builder, which is passed in through its constructor.
- **Creates arrow:** `build()` is the only place where a `Student` is created.

---

## Part 8 — IS-A and HAS-A Relationships in This Design

| From | To | Relationship | Why? | Java evidence |
|---|---|---|---|---|
| `EngineeringStudentBuilder` | `StudentBuilder` | IS-A (inheritance) | It reuses all the common setters and only supplies its own subjects. | `extends StudentBuilder` |
| `MBAStudentBuilder` | `StudentBuilder` | IS-A (inheritance) | The same reason, with different subjects. | `extends StudentBuilder` |
| `Director` | `StudentBuilder` | HAS-A (aggregation) | The director drives a builder that is created outside and passed in, so any builder can be used. | `private final StudentBuilder studentBuilder;` |
| `StudentBuilder` | `Student` | Creates (dependency) | `build()` creates the product. | `return new Student(this);` |
| `Student` | `StudentBuilder` | Uses (dependency) | The constructor copies the values out of the builder. The student does not keep the builder. | `public Student(StudentBuilder builder)` |
| `Main` | `Director`, builders | Uses (dependency) | The main method creates them as local variables. | local variables in `main` |

**Important distinction:** the `Student` **does not HAS-A** builder. It only reads the builder once in its constructor and then forgets it. The builder is a temporary helper object that is thrown away after `build()`.

---

## Part 9 — Why Does Each Class Exist?

### `Student` — Product
- `Student` (the complex object that the client really wants) has six fields, all `final`.
- Its only constructor takes a builder, so nobody can create a half-built student with `new Student()`.
- It has getters and no setters, so the object is **immutable** after creation. The `subjects` list is copied and wrapped with `Collections.unmodifiableList`, so neither the caller nor a reused builder can change it later.

### `StudentBuilder` — Builder (abstract)
- `StudentBuilder` (the object that collects values one at a time) has the same fields as `Student`.
- Every setter returns `this`, which makes the **fluent chain** possible.
- `setSubjects()` is **abstract** because the subjects depend on the course; this is the step that differs between concrete builders.
- `build()` is the **single place** that validates the whole object (here: `rollNumber > 0` and `name` is not empty) and then creates the `Student`.

### `EngineeringStudentBuilder` and `MBAStudentBuilder` — Concrete Builders
- Each one gives a different **representation** of a student through the same steps (GoF's "same construction process, different representations").
- To support a new course (for example `MedicalStudentBuilder`), we add a new class; no existing class changes (Open/Closed Principle).

### `Director` — Director (optional)
- `Director` (the class that knows the recipe) contains the order of the steps for standard students, so the client does not repeat that sequence everywhere.
- It is optional: in modern Java code (and in the static nested builder) the client usually calls the steps directly.
- **(extra) Design note:** the video's version checks `instanceof` to pick a recipe. This works for the demo, but adding a new builder means editing the director (it breaks Open/Closed). A cleaner design gives the director one method per recipe (`buildEngineeringTopper(builder)`), or lets each builder carry its own preset.

### `TelescopingStudent` — The problem
- `TelescopingStudent` (the "before" picture) shows five telescoping constructors and an unreadable call with three `null`s.

### `User` — (extra) Static nested builder
- `User` (the form used in real projects and asked in interviews) puts the builder **inside** the product as `public static final class Builder`.
- Required fields (`email`, `name`) go into the builder's constructor, so they cannot be forgotten; optional fields have defaults.
- The `User` constructor is `private`, so the builder is the only way to create a `User`. The builder's fields can then be `private` too, unlike `StudentBuilder`, whose fields must be `public` because `Student` is in a different package.

### `Main` — Client / demo runner
- `Main` (the entry point) shows: the problem, the builder with a director, the builder without a director, validation in `build()`, and the static nested builder.

---

## Part 10 — What Does This Method Signature Mean?

| Signature | Meaning |
|---|---|
| `public StudentBuilder setName(String name)` | It stores one value and **returns the same builder**, so the next call can be chained: `.setName("Sj").setAge(22)`. |
| `public abstract StudentBuilder setSubjects()` | Each concrete builder must supply this step. It takes no argument because the subjects are fixed by the builder's course. It also returns the builder, so it stays chainable. |
| `public Student build()` | The terminal operation: it ends the chain, validates, and returns the **product** (not the builder). |
| `public Student(StudentBuilder builder)` | The product's constructor reads all values from the builder at once, so the product is created fully valid in a single step. |
| `public Director(StudentBuilder studentBuilder)` | Constructor injection: the director works with whichever builder it is given. |
| `public Student createStudent()` | The director's public recipe method. It hides the order of the steps from the client. |
| `public static Builder builder(String email, String name)` | (extra) A static factory for the nested builder. Its parameters are the **required** fields. |

**Why do the setters return `StudentBuilder` and not `void`?** With `void` the client would have to write `b.setName("Sj"); b.setAge(22);` on separate lines. Returning `this` lets the whole object be described in one readable expression.

**Why is the return type `StudentBuilder` and not `EngineeringStudentBuilder`?** The setters are written once in the abstract class. A drawback is that after `setName()` the static type is `StudentBuilder`, so a method that exists only in a subclass cannot be chained after it. The fix is the generic "self type" trick (`abstract class Builder<T extends Builder<T>>` with `self()`), which is explained in Set 2, Q7.

---

## Part 11 — Object Creation and Call Flow

```mermaid
sequenceDiagram
    participant C as Main (Client)
    participant D as Director
    participant B as EngineeringStudentBuilder
    participant S as Student

    C->>B: new EngineeringStudentBuilder()
    C->>D: new Director(builder)
    C->>D: createStudent()
    D->>D: instanceof check → createEngineeringStudent()
    D->>B: setRollNumber(1)
    B-->>D: this
    D->>B: setAge(22).setName("Sj")
    B-->>D: this
    D->>B: setSubjects()
    B->>B: subjects = [DSA, OS, Computer Architecture]
    B-->>D: this
    D->>B: build()
    B->>B: validate rollNumber and name
    B->>S: new Student(this)
    S->>B: read all fields
    S-->>B: student (immutable)
    B-->>D: student
    D-->>C: student
```

**Output of `java/Main.java` (checked by running it):**

```text
=== WITHOUT Builder (telescoping constructors) ===
TelescopingStudent{rollNumber=1, age=22, name=Sj, fatherName=null, motherName=null, subjects=null}   <- which null is which?

=== WITH Builder + Director ===
Student{rollNumber=1, age=22, name=Sj, fatherName=null, motherName=null, subjects=[DSA, OS, Computer Architecture]}
Student{rollNumber=2, age=24, name=Sj, fatherName=MyFatherName, motherName=MyMotherName, subjects=[Micro Economics, Business Studies, Operations Management]}

=== WITH Builder, without Director (the client picks the steps) ===
Student{rollNumber=7, age=0, name=Asha, fatherName=null, motherName=Meera, subjects=[DSA, OS, Computer Architecture]}

=== Validation in build() ===
Rejected: rollNumber and name are required

=== (extra) Static nested Builder (Effective Java / Lombok style) ===
User{email=asha@example.com, name=Asha, age=25, phone=not given, newsletter=true}
```

---

## Part 12 — Builder Pattern vs Decorator Pattern (the video's last chapter)

Both patterns can look like "adding things to an object one by one", which is why the video compares them.

**Example: a pizza.** A base pizza can have toppings: cheese, mushroom, olives, and extra cheese again.

- If the options are **a fixed, known list of fields** (size, crust, sauce, cheese: yes/no), use a **Builder**: `new PizzaBuilder().size(LARGE).crust(THIN).cheese(true).build()`. Each field is set once, and the result is one finished object.
- If toppings can be **stacked in any number and any combination**, including the same topping twice, and each one changes the price or behaviour, use a **Decorator**: `new ExtraCheese(new Mushroom(new ExtraCheese(new BasePizza())))`. A builder would need a field (or a list) for every possible stacking, which does not scale.

| Point | Builder | Decorator |
|---|---|---|
| GoF category | Creational | Structural |
| Purpose | Create one complex object step by step. | Add responsibilities to an object at runtime by wrapping it. |
| Number of options | Fixed and known (the builder's setters). | Open-ended; layers can repeat and be combined freely. |
| When is it used? | Once, at creation time. | Any time; wrappers can be added later. |
| Result | A new product object (often immutable). | A chain of wrappers that all share the **same interface** as the original. |
| Interface | The builder's interface is different from the product's. | Each decorator IS-A component and HAS-A component. |
| Each step | Sets a value. | Adds behaviour (for example `cost() = inner.cost() + 20`). |
| Pizza example | Size, crust, sauce, cheese yes/no. | Unlimited, repeatable toppings that each add cost. |
| Java example | `StringBuilder`, `HttpRequest.newBuilder()`. | `BufferedInputStream(new FileInputStream(...))`. |

**One-line rule:** "**Builder:** a fixed set of choices, decided once, gives one object. **Decorator:** an open set of features, stacked at runtime, keeps the same interface."

---

## Part 13 — Project Structure and How to Run

Each pattern folder has only four entries at the top level: `UML-and-Design-Notes.md` (this file), `java/`, `javascript-node/` and `react/`. The Java role packages are inside `java/`.

```text
BuilderDesignPattern/
├── UML-and-Design-Notes.md                    ← this file (all the notes for this pattern)
│
├── java/                                        ← Java version (JDK 8 or later)
│   ├── Main.java                                ← Client / entry point
│   ├── Model/                                   ← package BuilderDesignPattern.java.Model
│   │   └── Student.java                         ← Product (immutable)
│   ├── Builder/                                 ← package BuilderDesignPattern.java.Builder
│   │   ├── StudentBuilder.java                  ← Builder (abstract, fluent setters, build())
│   │   ├── EngineeringStudentBuilder.java       ← Concrete Builder
│   │   └── MBAStudentBuilder.java               ← Concrete Builder
│   ├── Director/                                ← package BuilderDesignPattern.java.Director
│   │   └── Director.java                        ← Director (knows the step order)
│   ├── WithoutBuilder/                          ← the problem
│   │   └── TelescopingStudent.java
│   └── StaticNestedBuilder/                     ← (extra) Effective Java / Lombok style
│       └── User.java
│
├── javascript-node/                             ← JavaScript (ES modules) + Node.js
│   ├── package.json
│   └── src/
│       ├── index.js                             ← Client (npm start)
│       ├── model/Student.js                     ← Product (frozen)
│       ├── builder/                             ← StudentBuilder (abstract guard) + 2 concrete builders
│       ├── director/Director.js                 ← Director (private #methods)
│       ├── withoutBuilder/telescoping.js        ← the problem (positional arguments)
│       ├── functional/optionsObject.js          ← options object + closure builder
│       └── queryBuilder/                        ← (extra) Node real-world: SQL query builder
│           ├── SqlQueryBuilder.js
│           └── queryDemo.js                     ← npm run query
│
└── react/                                       ← React 18 + Vite
    ├── package.json, vite.config.js, index.html
    └── src/
        ├── App.jsx                              ← shows the 2 demos
        ├── builders/
        │   ├── studentBuilders.js               ← the video's builders + director
        │   └── searchQueryBuilder.js            ← search URL builder (URLSearchParams)
        └── components/
            ├── StudentForm.jsx                  ← form → builder → Student
            └── ProductSearch.jsx                ← filters → builder → URL
```

### Run the Java version (JDK 8 or later)

The package names start at `DesignPattern/` (for example `BuilderDesignPattern.java.Builder`), so compile from there:

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern
```

```bash
javac -d /tmp/builder-out $(find BuilderDesignPattern/java -name "*.java") && java -cp /tmp/builder-out BuilderDesignPattern.java.Main
```

### Run the JavaScript / Node version (Node 18 or later, no dependencies)

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/BuilderDesignPattern/javascript-node
```

```bash
npm start
```

```bash
npm run query
```

### Run the React version

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/BuilderDesignPattern/react
```

```bash
npm install && npm run dev
```

---

## Part 14 — JavaScript / Node Version

### 14.1 Class-based (a direct translation of the Java design)

- `StudentBuilder` cannot be marked `abstract` in JavaScript, so its constructor throws if `new.target === StudentBuilder`, and `setSubjects()` throws unless a subclass overrides it.
- Every setter ends with `return this;`, exactly as in Java.
- `Student` copies the values and calls `Object.freeze(this)`, and the `subjects` array is copied and frozen too, so the product is immutable.
- `Director` uses private methods (`#createEngineeringStudent()`), JavaScript's equivalent of Java's `private`.

### 14.2 Functional (the idiomatic JavaScript version)

JavaScript has **named arguments through objects**, so the telescoping problem is usually solved with an **options object** and default values:

```js
export function createStudent({ rollNumber, name, age = 0, fatherName = null, motherName = null, subjects = [] } = {}) {
  if (!rollNumber || !name) throw new Error('rollNumber and name are required');
  return Object.freeze({ rollNumber, name, age, fatherName, motherName, subjects: Object.freeze([...subjects]) });
}
```

A builder is still worth it in JavaScript when the object is **assembled in several places or steps** (for example over a loop, or across function calls), or when the parts must be **put in a fixed order** at the end (as in SQL). The file also shows a closure-based fluent builder (`studentBuilder().rollNumber(4).name('Neha').subject('Physics').build()`).

### 14.3 Node real-world: a SQL query builder (like Knex.js)

```js
const { sql, params } = new SqlQueryBuilder()
  .limit(10)
  .where('course', '=', 'ENGINEERING')
  .from('students')
  .where('age', '>=', 21)
  .select('roll_number', 'name')
  .orderBy('name')
  .build();
// SELECT roll_number, name FROM students WHERE course = $1 AND age >= $2 ORDER BY name ASC LIMIT 10
// [ 'ENGINEERING', 21 ]
```

- The methods are called **in any order**, but `build()` assembles the clauses in the order SQL needs. This is the builder's real strength: it separates **collecting the parts** from **assembling the result**.
- Values go into `params` (a parameterised query), never into the SQL string, which prevents **SQL injection**.
- `build()` validates: `from()` is required, `limit()` must be a positive integer, and the sort direction must be `ASC` or `DESC`.

---

## Part 15 — React Version

### 15.1 The video's example: build a Student from a form

`StudentForm.jsx` lets the user pick a course (this picks the concrete builder), fill only some fields, and click **Build student**. The click handler chains the setters and calls `build()`. If validation fails, the error message is shown instead of a half-built object. **Use Director preset** calls `directorCreateStudent(course)`, which builds the standard student for that course.

### 15.2 A search URL builder with many optional filters

`ProductSearch.jsx` has six optional filters. `SearchQueryBuilder` adds a parameter only when the filter has a value, and `build()` checks that the minimum price is not more than the maximum price. The component builds a new URL on every change with `useMemo`:

```js
new SearchQueryBuilder('/api/products')
  .text(f.q).category(f.category).priceRange(f.min, f.max).inStockOnly(f.inStock).sortBy(f.sort)
  .build();
// /api/products?q=pen&category=books&minPrice=10&inStock=true
```

**Why not keep the builder in state?** A builder is mutable, and React state must be treated as immutable. Keep plain values in state and create a short-lived builder from them when you need the result.

---

## Part 16 — Real-World Uses

### 16.1 Builders inside the JDK
- `StringBuilder` / `StringBuffer`: `append()` returns `this`, and `toString()` is the "build" step.
- `java.net.http.HttpRequest.newBuilder().uri(...).header(...).GET().build()` (Java 11).
- `Stream.builder()`, `Locale.Builder`, `Calendar.Builder`.
- `ProcessBuilder`, which configures a process before `start()`.

### 16.2 Libraries and frameworks
- **Lombok `@Builder`** generates a static nested builder.
- **Spring:** `UriComponentsBuilder`, `ResponseEntity.ok().header(...).body(...)`, `WebClient.builder()`, and `MockMvcRequestBuilders` in tests.
- **OkHttp / Retrofit:** `new Request.Builder().url(...).build()`.
- **Protocol Buffers and gRPC:** every generated message has `newBuilder()`.
- **Node:** Knex.js (SQL), Mongoose queries (`find().where().limit()`), and the `URLSearchParams` and `Headers` classes.

### 16.3 Where the Builder Pattern shows up in LLD interview problems
- **Pizza or burger ordering:** fixed options with a builder (and toppings with a decorator).
- **Notification or email:** `to`, `cc`, `bcc`, `subject`, `body`, attachments.
- **HTTP client or request object design.**
- **Vehicle or computer configuration:** CPU, RAM, storage and GPU.
- **Car rental, hotel booking or flight search:** search requests with many optional filters.
- **Test data setup** in any design, with test data builders.

---

## Part 17 — Interview-Ready Notes

- Pattern category: **Creational Design Pattern** (GoF).
- Main intent: separate the construction of a complex object from its representation, so the same construction process can create different representations.
- Use it when: a class has **many parameters, many of them optional**; the object must be **immutable**; or the object must be **valid before it exists**.
- Participants: Product (`Student`), Builder (`StudentBuilder`), Concrete Builders (`EngineeringStudentBuilder`, `MBAStudentBuilder`), Director (`Director`, optional), Client (`Main`).
- Key mechanics: setters return `this` (a fluent interface); `build()` validates and creates; the product has `final` fields and no setters.
- Two common forms: the **GoF form** (abstract builder + concrete builders + director, as in the video) and the **static nested builder** from *Effective Java* (the everyday form; Lombok's `@Builder`).
- Builder vs Factory: a factory decides **which class** to create, in one call; a builder controls **how one complex object** is put together, in many steps.
- Builder vs Decorator: a fixed set of choices made once versus open-ended behaviour stacked at runtime.
- Drawbacks: more code (a second class per product) and a little extra object creation; it is overkill for classes with two or three fields.
- JDK examples: `StringBuilder`, `HttpRequest.newBuilder()`, `Stream.builder()`, `ProcessBuilder`.

---

## Part 18 — Quick Interview Questions (with answers)

1. Why does every setter in `StudentBuilder` return `this`?
   - So the calls can be chained into one readable expression (a fluent interface). If they returned `void`, each value would need its own statement.
2. Why are the fields of `Student` `final`, and why does it have no setters?
   - So that the student is immutable: once `build()` has validated and created it, nothing can change it. Immutable objects are safe to share between threads and to use as map keys.
3. Is the Director required?
   - No. It is optional. It is useful when the same standard objects are built in many places; otherwise the client calls the builder's steps directly.
4. Why is `setSubjects()` abstract?
   - Because it is the step that differs between the kinds of student. Each concrete builder gives its own subjects, while all other steps are shared.
5. Where should validation go?
   - In `build()`, because only there are all the values known together, so cross-field rules can be checked (for example "if the course is MBA, work experience is required").
6. Is Builder a creational, structural or behavioural pattern?
   - It is creational, because it is about how an object is created.
7. When should you **not** use a builder?
   - When the class has only a few parameters (a plain constructor is clearer), or in JavaScript when an options object with defaults already gives named, readable arguments.
8. What do telescoping constructors mean?
   - Many overloaded constructors, each taking one more parameter than the last. They are hard to read and easy to misuse, and they are the main problem that the Builder solves.

---

## Part 19 — 10 SDE-2 Level Interview Questions — Set 1 (design + Java, with model answers)

### Q1. What problem does the Builder Pattern solve? Explain it with the video's example.
It solves the problem of creating an object that has **many fields, most of them optional**, without telescoping constructors and without leaving the object half-built. In the example a `Student` has `rollNumber`, `age`, `name`, `fatherName`, `motherName` and `subjects`. Instead of writing a constructor for every combination, we use a `StudentBuilder` whose chained setters collect only the values we need, and `build()` creates a valid, immutable `Student` in one step. Concrete builders (`EngineeringStudentBuilder`, `MBAStudentBuilder`) give different subjects, and the `Director` stores the standard recipes.

### Q2. Name the participants of the Builder Pattern and map them to the example.
**Product** = `Student` (the complex object). **Builder** = `StudentBuilder` (declares the steps and `build()`). **Concrete Builders** = `EngineeringStudentBuilder` and `MBAStudentBuilder` (each implements `setSubjects()` differently). **Director** = `Director` (knows the order of steps for a standard student; optional). **Client** = `Main` (chooses a builder and a director and receives the product).

### Q3. Compare the three ways to create an object with many fields: telescoping constructors, JavaBeans setters and the Builder.
**Telescoping constructors** are safe (the object is complete once created) but unreadable, and they explode in number as fields are added; same-type parameters can be swapped silently. **JavaBeans** (`new X()` plus setters) is readable, but the object is **mutable** and can be **used in an inconsistent state** before all required fields are set, and it cannot be made immutable. The **Builder** gives the readability of setters **and** the safety of a constructor: values are named, `build()` validates the whole object, and the product can have `final` fields. Its only cost is the extra builder class.

### Q4. Builder vs Factory (Factory Method / Abstract Factory): what is the difference?
A **factory** answers "**which** class should I create?" and returns the object in **one call**, usually hiding the concrete type (for example `VehicleFactory.get("car")`). A **builder** answers "**how** do I put this one complex object together?" and creates it in **many steps**, with the client controlling which optional parts are set. They combine well: a factory can return a pre-configured builder, and an **Abstract Factory** creates families of simple objects, while a Builder creates one complex object.

### Q5. How do you make the product truly immutable?
Make the class `final` (or give it only a private constructor), make every field `private final`, give it no setters, and take values only from the builder. **Defensively copy** every mutable value: copy the list in the constructor (`new ArrayList<>(builder.subjects)`) and wrap it with `Collections.unmodifiableList`, or use `List.copyOf()` (Java 10). Return copies or unmodifiable views from getters. Without the copy, a builder that is reused (or a caller who kept the list) could change the product after it was built.

### Q6. Is a builder thread-safe? Can one builder be reused?
A builder is **not** thread-safe: it is a mutable object meant to be used by one thread, briefly, and thrown away. Never share a builder between threads or store it in a field shared by requests. The **product** is thread-safe if it is immutable. Reusing one builder to build several objects is possible, but each later `set` changes the builder's state, so the products must defensively copy mutable fields (as `Student` does). The simplest rule is "one builder per object".

### Q7. How do you make sure that required fields are never forgotten?
There are three levels. (1) **Runtime:** check them in `build()` and throw `IllegalStateException` (as `StudentBuilder.build()` does). (2) **Constructor:** take the required fields as parameters of the builder's constructor or factory method (`User.builder(email, name)`), so the code cannot compile without them. (3) **Step builder:** each step returns a different interface (`RollNumberStep → NameStep → OptionalStep`), and only the last one has `build()`, so the compiler enforces both presence and order. Option 2 is the usual balance; option 3 is used when there are several required fields.

### Q8. Which SOLID principles does the Builder Pattern support?
**Single Responsibility:** the product holds data and behaviour; the builder handles assembly and validation; the director holds recipes. **Open/Closed:** a new kind of student is a new concrete builder, without changing `Student` or the other builders (but the video's `instanceof` director must be edited, which is a weak spot). **Liskov Substitution:** any concrete builder can be passed wherever a `StudentBuilder` is expected. **Dependency Inversion:** the director depends on the abstract `StudentBuilder`, not on a concrete one.

### Q9. Give examples of the Builder Pattern in the JDK, Spring and Lombok.
**JDK:** `StringBuilder` (`append()` returns `this`, `toString()` builds), `HttpRequest.newBuilder()`, `Stream.builder()`, `Locale.Builder`, `ProcessBuilder`. **Spring:** `UriComponentsBuilder`, `ResponseEntity.ok().header(...).body(...)`, `WebClient.builder()`, `MockMvcRequestBuilders`. **Lombok:** `@Builder` on a class generates a static nested builder with a `builder()` method, chained setters named after the fields, and `build()`; `@Builder(toBuilder = true)` also adds `toBuilder()` to copy and modify an existing object.

### Q10. What are the drawbacks of the Builder Pattern?
It adds code: a second class with a copy of every field, which must be kept in sync with the product (Lombok removes this). It creates an extra short-lived object for each product (usually negligible). Validation happens at runtime in `build()` unless you use the constructor or step-builder techniques. For a class with two or three fields it is over-engineering, and in the GoF form, a director that uses `instanceof` must change whenever a builder is added.

---

## Part 20 — SDE-2 Interview Questions — Set 2 (UML and code, with model answers)

### Q1. Explain the Builder Pattern in one minute using this code.
"`Student` has many fields, so instead of many constructors it has one constructor that takes a `StudentBuilder`. The builder has one chained setter per field, each returning `this`; `setSubjects()` is abstract, so `EngineeringStudentBuilder` and `MBAStudentBuilder` supply different subjects. `build()` validates and returns `new Student(this)`, and the student's fields are `final`, so it is immutable. A `Director` holds the standard recipes, and the client just calls `new Director(new MBAStudentBuilder()).createStudent()`."

### Q2. In the UML, what is the relationship between `Director` and `StudentBuilder`, and between `StudentBuilder` and `Student`?
`Director` → `StudentBuilder` is **aggregation (HAS-A)**: the director keeps a reference to a builder that was created outside and passed into its constructor, so the builder can exist without the director. `StudentBuilder` → `Student` is a **dependency ("creates")**: the builder creates the student in `build()` but does not keep it. `Student` → `StudentBuilder` is also only a dependency, because the constructor reads the builder once and does not store it. The concrete builders → `StudentBuilder` is **inheritance (IS-A)**.

### Q3. Why are the builder's fields public in the video's code, and how does the static nested builder avoid that?
`Student` is in a different package from `StudentBuilder`, and its constructor must read the builder's values, so the fields must be `public` (or have getters). That exposes the builder's internals. In the **static nested builder**, the builder class lives **inside** the product class, and Java lets a nested class and its outer class read each other's `private` members, so all the fields can be `private` and the product's constructor can also be `private`. That is why the nested form is preferred in real code.

### Q4. Write a static nested builder for a `User` with a required email and name and optional age and phone.
See `java/StaticNestedBuilder/User.java`. The key points: `User` is `final` and has a `private User(Builder b)` constructor; `public static Builder builder(String email, String name)` takes the required fields; the `Builder` has `private` fields with defaults (`age = 0`, `phone = "not given"`) and chained methods (`age(int)`, `phone(String)`) that return `this`; and `build()` validates (the email contains `@`, the age is not negative) before calling `new User(this)`. Usage: `User.builder("a@b.com", "Asha").age(25).build()`.

### Q5. The video's `Director` uses `instanceof`. What is wrong with that, and how would you improve it?
The director must know every concrete builder class, so adding `MedicalStudentBuilder` means editing the director (breaking Open/Closed), and a builder that is not recognised silently returns `null`. Better designs are: give the director **one public method per recipe** that accepts any builder (`buildTopper(StudentBuilder b)`), so the recipe is chosen by the caller; or move each preset into the builder itself through an overridable method (`applyDefaults()`); or use a `Map<Course, Supplier<Student>>`. Also throw an exception instead of returning `null`.

### Q6. What is a step builder, and when would you use it?
A step builder makes each step return a **different interface**, so the compiler forces the order and the presence of the required fields. For example `Student.builder()` returns `RollNumberStep` (only `rollNumber()`), which returns `NameStep` (only `name()`), which returns `OptionalStep` (`age()`, `fatherName()`, … and `build()`). One private class implements all the interfaces. Use it when there are several required fields and missing one must be a compile error; the cost is more interfaces to write.

### Q7. How do you write a builder hierarchy so that subclass methods can still be chained (the "self type" problem)?
In the video's code, `setName()` returns `StudentBuilder`, so after it you cannot chain a method that exists only in `MBAStudentBuilder` (for example `setWorkExperience()`). The fix is a recursive generic: `abstract class StudentBuilder<T extends StudentBuilder<T>>` with `protected abstract T self();`, and every setter returns `self()` instead of `this`. Then `class MBAStudentBuilder extends StudentBuilder<MBAStudentBuilder>` returns itself from `self()`, and the chain keeps the subclass type. *Effective Java* (Item 2) uses this for its `Pizza` hierarchy.

### Q8. How does Lombok's `@Builder` relate to this pattern, and what are its pitfalls?
`@Builder` generates the static nested builder at compile time: a `builder()` method, a `XBuilder` class with one chained method per field, and `build()`, which calls an all-arguments constructor. The pitfalls are: by default it does **no validation** (add checks in the constructor or a custom `build()`); fields are not defaulted unless they are marked `@Builder.Default`; with inheritance you need `@SuperBuilder`; and adding `@Data` would make the product mutable, so use `@Value` for an immutable product.

### Q9. How would you use builders in unit tests?
Use **test data builders** (also called the Object Mother's better cousin): `aStudent()` returns a builder already filled with valid defaults, and each test overrides only what matters to it, for example `aStudent().withAge(17).build()` for an "under-age" test. Tests become shorter and focus on the important field, and when a new required field is added, only the test builder needs a default, not every test.

### Q10. Design an HTTP request object for a client library using the Builder Pattern.
The `HttpRequest` product is immutable, with `method`, `url`, `headers` (an unmodifiable map), `body`, `timeout` and `retries`. `HttpRequest.newBuilder(url)` takes the required URL. The chained methods are `GET()`, `POST(body)`, `header(name, value)` (adds to a map, so it can be called many times), `timeout(Duration)` and `retries(int)`. `build()` validates that a body exists only for POST/PUT, that the timeout is positive, and that the URL is absolute, then copies the headers map. This matches `java.net.http.HttpRequest`, and it shows why a builder suits repeatable calls such as `header()` that constructors cannot express.

---

## Part 21 — 5 Interview Questions for JavaScript / Node / React (with model answers)

### J1. JavaScript has named arguments through objects. Do you still need the Builder Pattern?
For simple creation, no: an **options object with defaults** (`createStudent({ rollNumber, name, age = 0 })`) already removes the telescoping problem, because every value is named and optional values can be left out. A builder is still useful when (a) the object is **assembled over several steps or places** (for example adding filters in a loop), (b) the parts must be **ordered or combined** when finished (SQL clauses, URLs), (c) some methods can be **called many times** (`where()`, `header()`), or (d) you want one place to **validate the whole object** before it exists.

### J2. How do you make a builder's product immutable in JavaScript?
Copy the values out of the builder in the product's constructor, copy arrays and objects (`[...subjects]`), and call `Object.freeze()` on the product and on the nested arrays, because `Object.freeze` is **shallow**. Keep the builder's own state private with `#fields` so nobody can change it from outside. In TypeScript, you can also add `readonly` properties and `ReadonlyArray<string>` for compile-time checks.

### J3. How does a query builder like Knex.js use the Builder Pattern, and why is it safer than string concatenation?
Each method (`select()`, `from()`, `where()`, `orderBy()`, `limit()`) records a part of the query and returns the builder, so the methods can be called in any order; `build()` (Knex's `toSQL()` or the `await`) assembles them in the order SQL needs. Values are kept in a separate **parameters array** and sent to the database as bound parameters (`$1`, `$2`), so user input is never mixed into the SQL text, which prevents **SQL injection**. `build()` can also validate (for example, `from()` is required).

### J4. In React, should you keep a builder object in `useState`?
No. A builder is **mutable** (its methods change it and return the same object), but React expects state to be replaced, not mutated, so changes would not trigger a re-render and could cause stale UI. Keep **plain values** in state (or in `useReducer`), and create a short-lived builder from those values when you need the result, for example inside an event handler or a `useMemo`, as `ProductSearch.jsx` does.

### J5. Where does the Builder Pattern appear in Node and front-end code you use every day?
`URLSearchParams` (`append()` / `set()`, then `toString()`), `Headers`, `FormData`, Knex.js and other SQL query builders, Mongoose query chains (`Model.find().where('age').gte(21).limit(10)`), Joi and Yup schema builders (`Joi.string().email().required()`), test libraries' request builders (`supertest(app).get('/x').set('Auth', t).expect(200)`), and Express route chains (`router.route('/x').get(...).post(...)`).

---

## Part 22 — Quick Revision

| Item | Remember this |
|---|---|
| Type | A creational design pattern (GoF). |
| GoF definition | Separate the construction of a complex object from its representation, so the same construction process can create different representations. |
| Trigger | Many fields, many optional; telescoping constructors; the object must be immutable and valid before use. |
| Example | `new Director(new EngineeringStudentBuilder()).createStudent()` → a Student with DSA, OS and Computer Architecture. |
| Roles | Product (`Student`), Builder (`StudentBuilder`), Concrete Builders (`EngineeringStudentBuilder`, `MBAStudentBuilder`), Director (optional), Client. |
| Mechanics | Setters return `this` (fluent); `build()` validates and calls `new Student(this)`; product fields are `final`. |
| Relationships | Concrete builders IS-A `StudentBuilder`; `Director` HAS-A builder; the builder creates the Student; the Student does not keep the builder. |
| Two forms | The GoF form (abstract builder + director) and the static nested builder (*Effective Java*, Lombok `@Builder`). |
| Required fields | Check in `build()`, take them in the builder's constructor, or use a step builder. |
| Compared with | Factory (which class, one call) and Decorator (open-ended behaviour stacked at runtime, same interface). |
| Pizza rule | Fixed options → Builder; unlimited stackable toppings → Decorator. |
| JDK | `StringBuilder`, `HttpRequest.newBuilder()`, `Stream.builder()`, `ProcessBuilder`, `Locale.Builder`. |
| Spring and others | `UriComponentsBuilder`, `ResponseEntity`, `WebClient.builder()`, OkHttp `Request.Builder`, Protobuf `newBuilder()`. |
| JavaScript / Node | Options object, closure builder, Knex-style SQL query builder with parameters. |
| React | Plain values in state; a short-lived builder (search URL) built in a handler or `useMemo`. |

---
