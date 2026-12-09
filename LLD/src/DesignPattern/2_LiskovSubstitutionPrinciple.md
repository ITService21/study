# Liskov Substitution Principle (LSP) — Problem and Solution in Java, JavaScript, Node and React

**Source video:** "1.1 Liskov Substitution Principle (LSP) with Solution in Java - SOLID Principles of Low Level Design"
**Channel (author of the video):** Concept && Coding - by Shrayansh
**Playlist:** Low Level Design from Basics to Advanced (video number 4 in the playlist)
**URL:** https://www.youtube.com/watch?v=129QkkXUHeQ
**Related notes:** [1_SolidDesignPattern.md](1_SolidDesignPattern.md) (the overview video of all five SOLID principles), [StrategyDesignPattern](StrategyDesignPattern/UML-and-Design-Notes.md)

> **Note about the transcript:** This video is members-only (channel membership tier "Unlock Tier-Advanced"), so a verbatim transcript could not be downloaded. The video description says it "covers both the Problem and the Solution" of LSP. These notes are rebuilt from the lecture's standard content (the Vehicle → Motorcycle / Car / Bicycle problem, the `hasEngine()` NullPointerException, and the `EngineVehicle` solution). The formal LSP rules in Part 4 are added for interview depth. Watch the video once and correct anything that differs.

---

## Table of Contents

1. [Keywords / Terms](#part-1--keywords--terms)
2. [The Problem (code that violates LSP) — Java, JavaScript, Node, React](#part-2--the-problem-code-that-violates-lsp)
3. [The Solution (code that follows LSP) — Java, JavaScript, Node, React](#part-3--the-solution-code-that-follows-lsp)
4. [The Formal LSP Rules (with code)](#part-4--the-formal-lsp-rules-with-code)
5. [Other Classic LSP Examples](#part-5--other-classic-lsp-examples)
6. [Full Runnable Java Program](#part-6--full-runnable-java-program)
   - [Full Runnable JavaScript / Node Program](#part-6b--full-runnable-javascript--node-program)
7. [10 SDE-2 Level Interview Questions](#part-7--10-sde-2-level-interview-questions-with-model-answers)
8. [Quick Revision](#part-8--quick-revision)

---

## Part 1 — Keywords / Terms

1. **Liskov Substitution Principle (LSP)** is the "L" in SOLID. It says that *"if class B is a subtype of class A, then we should be able to replace an object of A with an object of B without breaking the behaviour of the program"*.

2. **Barbara Liskov** (an American computer scientist at MIT, Turing Award 2008) introduced this principle in her 1987 keynote "Data Abstraction and Hierarchy". **Barbara Liskov and Jeannette Wing** (a computer scientist) gave the formal definition in their 1994 paper "A Behavioral Notion of Subtyping".

3. **The formal definition** (from the 1994 paper) is: *"Let φ(x) be a property provable about objects x of type T. Then φ(y) should be true for objects y of type S, where S is a subtype of T."* In simple words, everything that is true for the parent must also be true for the child.

4. **The video's one-line rule:** *"A subclass should EXTEND the capability of the parent class, not NARROW IT DOWN."*

5. **Narrowing down** means that a child class takes away something the parent promised. The three common forms of narrowing down are:
   - The child throws an exception (for example `UnsupportedOperationException`) for a parent method.
   - The child returns `null` (or a dummy value) where the parent returned a real value.
   - The child leaves the method body empty (a "do-nothing" override).

6. **Substitutability** (the ability to replace a parent object with a child object) is the property that LSP protects. **Polymorphism** (a parent reference pointing to a child object, for example `Vehicle v = new Bicycle();`) is the place where LSP violations become bugs.

7. **Client code** is the code that uses the parent type (for example a `for` loop over `List<Vehicle>`). LSP is always judged from the client code's point of view: if the client code needs an `instanceof` check or a `try/catch` for one specific child, LSP is violated.

8. **IS-A relationship** (inheritance) must be a **behavioural IS-A**, not a real-world IS-A. "A bicycle is a vehicle" is true in the real world, but a `Bicycle` class is not a valid subtype of a `Vehicle` class whose contract says "every vehicle has an engine".

9. **Contract** (also called the "behavioural contract") is the set of promises a parent type makes: which inputs it accepts, which outputs it returns, which exceptions it throws, and which rules always stay true.

10. **Design by Contract** (an idea by **Bertrand Meyer**, the creator of the Eiffel language) is the formal basis of LSP. It uses three terms:
    - **Precondition:** what must be true BEFORE a method runs (the input rules).
    - **Postcondition:** what must be true AFTER a method runs (the output promises).
    - **Invariant:** what must ALWAYS be true for an object (for example "balance is never negative").

11. **The LSP rules** are grouped into three groups (this grouping is popular in LLD interviews):
    - **Signature rules:** the method argument rule, the return type rule, and the exception rule.
    - **Property rules:** the class invariant rule and the history constraint rule.
    - **Method rules:** the precondition rule and the postcondition rule.

12. **Method argument rule (contravariance of arguments):** the child's overriding method must accept the same argument types as the parent, or broader ones. (In Java, a method with a different parameter type is an overload, not an override, so Java enforces the "same type" form of this rule.)

13. **Return type rule (covariance of return types):** the child's overriding method may return the same type or a narrower subtype. (For example, the parent returns `Object` and the child returns `String`. Java has allowed covariant return types since Java 5.)

14. **Exception rule:** the child's overriding method may throw the same exceptions, fewer exceptions, or narrower exceptions, but never new or broader checked exceptions. (Java enforces this rule for checked exceptions at compile time. For unchecked exceptions such as `UnsupportedOperationException`, the compiler cannot check it, so the developer must follow it.)

15. **Class invariant rule:** the child must keep every invariant of the parent (for example, if the parent `BankAccount` promises that the balance is never negative, the child must keep that promise).

16. **History constraint rule:** the child must not allow state changes that the parent does not allow (for example, if the parent is immutable, the child must not add a setter that changes the parent's state).

17. **Precondition rule:** the child must not **strengthen** (tighten) the precondition. It can only keep it the same or **weaken** (relax) it. (For example, if the parent accepts any password of length ≥ 8, the child cannot demand length ≥ 12.)

18. **Postcondition rule:** the child must not **weaken** (loosen) the postcondition. It can only keep it the same or **strengthen** it. (For example, if the parent promises a non-null result, the child cannot return `null`.)

19. **Mnemonic for the method rules:** *"Demand no more, promise no less."* (The child demands no more input than the parent, and promises no less output than the parent.)

20. **Rectangle–Square problem** (also called the **Circle–Ellipse problem**) is the most famous LSP violation: `Square extends Rectangle` breaks client code that sets the width and the height separately.

21. **Bird–Ostrich problem** (also called the **Bird–Penguin problem**) is another classic LSP violation: `Ostrich extends Bird` cannot implement `fly()`.

22. **`instanceof` smell:** if client code checks `if (v instanceof Bicycle)` before calling a method, the hierarchy probably violates LSP.

23. **Refused Bequest** (a code smell named by Martin Fowler) means a subclass inherits methods it does not want and overrides them to do nothing or to throw. Refused Bequest is a strong sign of an LSP violation.

24. **Composition over inheritance** (prefer HAS-A over IS-A) is a common way to avoid LSP violations when the IS-A relationship is not truly behavioural.

25. **Relation to the Open/Closed Principle (OCP):** LSP makes OCP possible. OCP says "extend with new subclasses"; LSP guarantees that those new subclasses do not break the existing client code.

26. **Relation to the Interface Segregation Principle (ISP):** a fat parent class or interface often forces children to narrow down methods. Splitting it into smaller interfaces (ISP) usually fixes the LSP violation.

### JavaScript / Node / React terms for LSP

27. **Runtime-only LSP checking:** JavaScript has no compiler checks for overriding, so LSP violations show up only at runtime (for example `TypeError: Cannot read properties of null`). **TypeScript** adds compile-time checks for method signatures, return types and readonly types.

28. **Structural typing** (TypeScript) means a type is compatible if it has the right **shape**, not because it `extends` a class. LSP still applies: anything that matches the shape must also honour the behaviour.

29. **Bivariant method parameters** is a TypeScript quirk: method parameters are checked in both directions by default. `strictFunctionTypes` and function-typed properties give the safer **contravariant** check that the argument rule asks for.

30. **`ReadonlyArray<T>` / `readonly T[]`** is TypeScript's separate type for arrays without mutating methods, which fixes the `Object.freeze` narrowing-down problem at compile time.

31. **Stream contract (Node.js):** a custom `Writable` must call `callback` in `_write`, a `Readable` must `push(null)` at the end, and errors must be passed to `callback(err)` or emitted as `'error'`. Breaking this stalls `pipeline()`.

32. **Error class hierarchy:** in JavaScript, the exception rule means a child throws (or rejects with) the same error class or a subclass, so `instanceof` checks and Express error middleware keep working.

33. **Component substitutability (React):** a wrapper component that replaces a native element (`<input>`, `<button>`) must forward all props and the `ref` (`forwardRef`, `...rest`) and keep controlled behaviour (`value` + `onChange`).

34. **Hook contract (React):** a custom hook's return shape (for example `{ data, error, isLoading }`) is a postcondition; every hook used in the same place must return that shape in every state.

---

## Part 2 — The Problem (code that violates LSP)

The video starts with a `Vehicle` parent class that has two methods: `getNumberOfWheels()` and `hasEngine()`. This looks fine while there are only `Motorcycle` and `Car`.

```java
class Vehicle {
    public Integer getNumberOfWheels() {
        return 2;
    }

    public Boolean hasEngine() {
        return true;
    }
}

class Motorcycle extends Vehicle {
    // inherits both methods: 2 wheels, has an engine
}

class Car extends Vehicle {
    @Override
    public Integer getNumberOfWheels() {
        return 4;
    }
}
```

Then a new requirement arrives: add a `Bicycle`. A bicycle is a vehicle in the real world, so the developer extends `Vehicle`. But a bicycle has no engine, so the developer returns `null`:

```java
class Bicycle extends Vehicle {
    @Override
    public Boolean hasEngine() {
        return null;   // NARROWING DOWN: the parent promised a real Boolean
    }
}
```

The client code is written against the parent type `Vehicle`. It worked for `Motorcycle` and `Car`, and it breaks for `Bicycle`:

```java
List<Vehicle> vehicleList = new ArrayList<>();
vehicleList.add(new Motorcycle());
vehicleList.add(new Car());
vehicleList.add(new Bicycle());

for (Vehicle vehicle : vehicleList) {
    System.out.println(vehicle.hasEngine().toString());   // NullPointerException for Bicycle!
}
```

**Why this is an LSP violation:** we replaced a `Vehicle` object with a `Bicycle` object, and the program broke. The child `Bicycle` narrowed down the capability (`hasEngine()`) that the parent `Vehicle` promised.

**The same problem with an exception instead of `null`** (the other form of narrowing down):

```java
class Bicycle extends Vehicle {
    @Override
    public Boolean hasEngine() {
        throw new UnsupportedOperationException("Bicycle has no engine");
    }
}
```

**Wrong fixes that interviewers reject:**
- Adding `if (vehicle instanceof Bicycle) continue;` in the client code. This moves the problem into every client and violates OCP (every new engine-less vehicle needs a new `if`).
- Returning `false` from `Bicycle.hasEngine()`. This avoids the crash here, but the design is still wrong if the parent also has engine-only methods such as `turnOnEngine()`, which a bicycle cannot honour.

### Part 2 in JavaScript / Node / React

#### JavaScript version of the problem

```js
class Vehicle {
  getNumberOfWheels() { return 2; }
  hasEngine() { return true; }
}
class Motorcycle extends Vehicle {}
class Car extends Vehicle { getNumberOfWheels() { return 4; } }
class Bicycle extends Vehicle {
  hasEngine() { return null; }               // NARROWING DOWN
}

const vehicleList = [new Motorcycle(), new Car(), new Bicycle()];
for (const vehicle of vehicleList) {
  console.log(vehicle.hasEngine().toString());   // TypeError: Cannot read properties of null (reading 'toString')
}
```

In JavaScript the failure is a `TypeError` instead of a `NullPointerException`, and there is no compiler to warn you, so LSP violations are found **only at runtime**. This is one of the main reasons teams adopt TypeScript.

#### Node.js version of the problem (breaking a built-in contract: Writable streams)

A Node `Writable` stream promises that `_write(chunk, encoding, callback)` **calls `callback`** when the chunk is handled. A subclass that "forgets" the callback narrows down the parent's contract: `pipeline()` waits forever.

```js
import { Writable } from 'node:stream';

// BAD: a subtype of Writable that never calls callback -> backpressure stalls, the pipeline never finishes.
class BadAuditLogStream extends Writable {
  _write(chunk, encoding, callback) {
    console.log(`audit: ${chunk}`);
    // callback() is missing -> after the first chunk, nothing else is written
  }
}
```

#### React version of the problem (a wrapper that breaks the controlled-input contract)

```jsx
// BAD: TextInput claims to be a drop-in replacement for <input>,
// but it ignores `value` and `onChange`. A form that worked with <input value onChange>
// silently stops working when it switches to <TextInput value onChange>.
function BadTextInput({ label }) {
  const [text, setText] = useState('');           // keeps its own state, ignores the parent's value
  return (
    <label>
      {label}
      <input value={text} onChange={(e) => setText(e.target.value)} />
    </label>
  );
}
```

---

## Part 3 — The Solution (code that follows LSP)

**Idea from the video:** put only the GENERIC (common) methods in the parent class. Move the SPECIFIC methods into an intermediate class, and let only the children that truly support those methods extend it.

```text
                 Vehicle
           (getNumberOfWheels)
              /            \
     EngineVehicle        Bicycle
      (hasEngine)
       /       \
 Motorcycle    Car
```

```java
// Parent: only the behaviour that EVERY vehicle supports.
class Vehicle {
    public Integer getNumberOfWheels() {
        return 2;
    }
}

// Intermediate class: behaviour that only engine vehicles support.
class EngineVehicle extends Vehicle {
    public Boolean hasEngine() {
        return true;
    }
}

class Motorcycle extends EngineVehicle {
}

class Car extends EngineVehicle {
    @Override
    public Integer getNumberOfWheels() {
        return 4;
    }
}

// Bicycle extends Vehicle directly, so it never inherits hasEngine().
class Bicycle extends Vehicle {
}
```

The client code now chooses the right parent type for the behaviour it needs:

```java
// Every Vehicle can tell its number of wheels -> safe for Motorcycle, Car AND Bicycle.
List<Vehicle> vehicleList = Arrays.asList(new Motorcycle(), new Car(), new Bicycle());
for (Vehicle vehicle : vehicleList) {
    System.out.println(vehicle.getNumberOfWheels());
}

// Only EngineVehicles are asked about the engine -> Bicycle cannot even be added here.
List<EngineVehicle> engineVehicles = Arrays.asList(new Motorcycle(), new Car());
for (EngineVehicle vehicle : engineVehicles) {
    System.out.println(vehicle.hasEngine());
}

// engineVehicles.add(new Bicycle());   // COMPILE ERROR — the compiler now protects us
```

**Why this follows LSP:** every child can replace its parent without breaking anything. A `Bicycle` can replace a `Vehicle` (it supports `getNumberOfWheels()`), and a `Motorcycle` or a `Car` can replace an `EngineVehicle` (they support `hasEngine()`). The mistake is now caught at compile time instead of at runtime.

**The same solution with interfaces** (a more flexible version that interviewers like, because a class can implement many interfaces):

```java
interface Vehicle       { int getNumberOfWheels(); }
interface EnginePowered { void turnOnEngine(); }

class Motorcycle implements Vehicle, EnginePowered {
    public int getNumberOfWheels() { return 2; }
    public void turnOnEngine()     { System.out.println("Engine on"); }
}

class Bicycle implements Vehicle {
    public int getNumberOfWheels() { return 2; }
}
```

### Part 3 in JavaScript / Node / React

#### JavaScript version of the solution

```js
class Vehicle {
  getNumberOfWheels() { return 2; }
}
class EngineVehicle extends Vehicle {
  hasEngine() { return true; }
}
class Motorcycle extends EngineVehicle {}
class Car extends EngineVehicle { getNumberOfWheels() { return 4; } }
class Bicycle extends Vehicle {}                 // never inherits hasEngine()

const vehicleList = [new Motorcycle(), new Car(), new Bicycle()];
vehicleList.forEach((v) => console.log(v.getNumberOfWheels()));

const engineVehicles = [new Motorcycle(), new Car()];
engineVehicles.forEach((v) => console.log(v.hasEngine()));
```

**TypeScript version** (the compiler now blocks the mistake, like Java):

```ts
const engineVehicles: EngineVehicle[] = [new Motorcycle(), new Car()];
// engineVehicles.push(new Bicycle());   // compile error: Property 'hasEngine' is missing in type 'Bicycle'
```

**Interface (capability) version in JavaScript**, using composition instead of a deep class tree:

```js
const withWheels = (n) => ({ getNumberOfWheels: () => n });
const withEngine = () => ({ turnOnEngine: () => 'Engine on' });

const motorcycle = { name: 'Motorcycle', ...withWheels(2), ...withEngine() };
const bicycle    = { name: 'Bicycle',    ...withWheels(2) };    // no turnOnEngine at all
```

#### Node.js version of the solution (honour the parent stream's contract)

```js
import { Writable } from 'node:stream';

// GOOD: always calls callback (with an Error on failure), so it can replace any Writable.
class AuditLogStream extends Writable {
  constructor(lines = []) {
    super();
    this.lines = lines;
  }
  _write(chunk, encoding, callback) {
    try {
      this.lines.push(chunk.toString());
      callback();                                  // the postcondition the parent promises
    } catch (err) {
      callback(err);                               // errors go through the contract, not around it
    }
  }
}
// await pipeline(Readable.from(['login', 'logout']), new AuditLogStream());   // finishes correctly
```

#### React version of the solution (a wrapper that honours the `<input>` contract)

```jsx
// GOOD: controlled when the parent passes value/onChange, and every other <input> prop
// (name, disabled, placeholder, aria-*, ref) still works. It only ADDS a label.
const TextInput = forwardRef(function TextInput({ label, id, ...inputProps }, ref) {
  const autoId = useId();                          // hooks are always called, never conditionally
  const inputId = id ?? autoId;
  return (
    <>
      <label htmlFor={inputId}>{label}</label>
      <input id={inputId} ref={ref} {...inputProps} />
    </>
  );
});

// Works exactly like <input>:
// <TextInput label="Email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={saving} />
```

---

## Part 4 — The Formal LSP Rules (with code)

### 4.1 Signature rule — Method argument rule

The child's overriding method must accept the same argument types as the parent. (In theory a broader type is also allowed, which is called contravariance; in Java a different parameter type creates an overload, not an override.)

**Java version:**

```java
class Parent {
    public void print(String msg) { System.out.println("Parent: " + msg); }
}

class Child extends Parent {
    @Override
    public void print(String msg) { System.out.println("Child: " + msg); }   // same argument type -> OK
}
```

**JavaScript / TypeScript version:** JavaScript does not check argument types at all, so the rule is the developer's job. The child must accept **every argument the parent accepts**.

```js
class Logger {
  log(message, level = 'INFO') { return `[${level}] ${message}`; }
}

// BAD: the child requires a third argument the parent never needed -> old callers break.
class BadJsonLogger extends Logger {
  log(message, level, context) { return JSON.stringify({ level, message, user: context.userId }); }   // TypeError if context is missing
}

// GOOD: same arguments (extra ones optional, with safe defaults).
class JsonLogger extends Logger {
  log(message, level = 'INFO', context = {}) { return JSON.stringify({ level, message, ...context }); }
}
```

In TypeScript, method parameters are checked **bivariantly** by default, so enable `strictFunctionTypes` and prefer function-typed properties (`log: (m: string) => string`) to get the safer, contravariant check.

### 4.2 Signature rule — Return type rule

The child's overriding method may return the same type or a narrower subtype (covariant return type). It must never return a broader type.

**Java version:**

```java
class Animal { }
class Dog extends Animal { }

class AnimalShelter {
    public Animal adopt() { return new Animal(); }
}

class DogShelter extends AnimalShelter {
    @Override
    public Dog adopt() { return new Dog(); }   // narrower return type (covariant) -> OK
}
```

**JavaScript / TypeScript version:** the child must return the **same shape** (or a richer one with extra fields), never a different or poorer shape.

```js
class UserRepository {
  async findById(id) { return { id, name: 'Ravi' }; }               // promise of { id, name }
}

// GOOD (covariant): returns the same shape plus extra fields.
class CachedUserRepository extends UserRepository {
  async findById(id) { return { id, name: 'Ravi', cachedAt: Date.now() }; }
}

// BAD: returns a different shape -> callers reading user.name get undefined.
class BadLegacyUserRepository extends UserRepository {
  async findById(id) { return [id, 'Ravi']; }                        // array instead of object
}
// BAD: async parent, sync child -> callers using .then() crash.
// class BadSyncRepo extends UserRepository { findById(id) { return { id, name: 'Ravi' }; } }
```

### 4.3 Signature rule — Exception rule

The child's overriding method may throw the same, fewer or narrower exceptions, never broader or new checked ones.

**Java version:**

```java
class FileReaderBase {
    public String read() throws java.io.IOException { return "data"; }
}

class SafeFileReader extends FileReaderBase {
    @Override
    public String read() throws java.io.FileNotFoundException {   // narrower exception -> OK
        return "data";
    }
}

// class BadReader extends FileReaderBase {
//     @Override
//     public String read() throws Exception { ... }   // COMPILE ERROR — broader exception
// }
```

**JavaScript / Node version:** JavaScript has no checked exceptions, so document the errors a method may throw (or reject with) and make children throw the **same error types or narrower subclasses**, never brand-new kinds.

```js
class NotFoundError extends Error {}
class UserNotFoundError extends NotFoundError {}            // narrower subclass: OK

class Store {
  async get(key) { throw new NotFoundError(key); }          // contract: may reject with NotFoundError
}

class UserStore extends Store {
  async get(key) { throw new UserNotFoundError(key); }      // GOOD: still `instanceof NotFoundError`
}

class BadRemoteStore extends Store {
  async get(key) { throw new Error('ECONNRESET'); }         // BAD: callers only handle NotFoundError
}

// Client written for Store:
// try { await store.get('42'); } catch (e) { if (e instanceof NotFoundError) return null; throw e; }
```

In an Express app, this is why error middleware maps error **classes** to HTTP codes (`NotFoundError` → 404); a subclass that throws a random `Error` turns a 404 into a 500.

### 4.4 Property rule — Class invariant rule

The child must keep every invariant of the parent.

**Java version:**

```java
// Invariant of the parent: the balance is NEVER negative.
class BankAccount {
    protected double balance;

    public void withdraw(double amount) {
        if (amount > balance) {
            throw new IllegalArgumentException("Insufficient balance");
        }
        balance -= amount;
    }
}

// VIOLATION: the child allows the balance to go negative through the same API.
class BadOverdraftAccount extends BankAccount {
    @Override
    public void withdraw(double amount) {
        balance -= amount;   // the balance can now be negative -> invariant broken
    }
}
// FIX: do not make OverdraftAccount a subtype of BankAccount; give both a common
// interface (Account) with a contract that does not promise "never negative".
```

**JavaScript version:**

```js
class BankAccount {
  #balance = 0;                                   // invariant: never negative
  get balance() { return this.#balance; }
  deposit(amount) { this.#balance += amount; }
  withdraw(amount) {
    if (amount > this.#balance) throw new Error('Insufficient balance');
    this.#balance -= amount;
  }
}

// BAD: re-implements withdraw and lets the balance go negative.
class BadOverdraftAccount extends BankAccount {
  #debt = 0;
  withdraw(amount) {
    const fromBalance = Math.min(amount, this.balance);
    super.withdraw(fromBalance);
    this.#debt += amount - fromBalance;           // "balance" is effectively negative -> invariant broken
  }
}
```

Private fields (`#balance`) help protect invariants, because a subclass cannot write the field directly; it must go through the parent's methods.

### 4.5 Property rule — History constraint rule

The child must not allow state changes that the parent does not allow.

**Java version:**

```java
// Parent: once created, the id NEVER changes.
class Employee {
    protected final String id;
    Employee(String id) { this.id = id; }
    public String getId() { return id; }
}

// VIOLATION: the child adds a way to change state that the parent forbids.
class BadContractEmployee extends Employee {
    private String overriddenId;
    BadContractEmployee(String id) { super(id); }
    public void changeId(String newId) { this.overriddenId = newId; }    // new mutation
    @Override
    public String getId() { return overriddenId != null ? overriddenId : id; }
}
```

**JavaScript version:**

```js
// Parent: the id never changes after creation (frozen object).
class Employee {
  constructor(id) {
    this.id = id;
    Object.freeze(this);                      // history constraint: no later mutation allowed
  }
}

// BAD: the child adds a mutable way to change what getId() returns.
class BadContractEmployee extends Employee {
  #overriddenId = null;                       // private fields are allowed even on frozen objects
  changeId(newId) { this.#overriddenId = newId; }
  getId() { return this.#overriddenId ?? this.id; }
}
```

**React connection:** props are read-only and React state must be treated as immutable. A component or hook that mutates a prop object (`props.user.name = 'x'`) breaks the same "no unexpected state change" promise that the history constraint describes.

### 4.6 Method rule — Precondition rule

The child must not strengthen the precondition (it must not demand more input).

**Java version:**

```java
class User {
    // Precondition: the password length is at least 8.
    public void setPassword(String password) {
        if (password.length() < 8) throw new IllegalArgumentException("Min 8 chars");
        System.out.println("Password set");
    }
}

// VIOLATION: the child demands MORE (at least 12) -> code that worked with User breaks.
class BadAdminUser extends User {
    @Override
    public void setPassword(String password) {
        if (password.length() < 12) throw new IllegalArgumentException("Min 12 chars");
        System.out.println("Admin password set");
    }
}

// OK: the child demands LESS or the same (weakens the precondition).
class GuestUser extends User {
    @Override
    public void setPassword(String password) {
        if (password.length() < 6) throw new IllegalArgumentException("Min 6 chars");
        System.out.println("Guest password set");
    }
}
```

**JavaScript version:**

```js
class User {
  setPassword(password) {
    if (password.length < 8) throw new Error('Min 8 chars');
    return 'Password set';
  }
}

class BadAdminUser extends User {             // BAD: demands MORE (strengthened precondition)
  setPassword(password) {
    if (password.length < 12) throw new Error('Min 12 chars');
    return 'Admin password set';
  }
}

class GuestUser extends User {                // OK: demands LESS (weakened precondition)
  setPassword(password) {
    if (password.length < 6) throw new Error('Min 6 chars');
    return 'Guest password set';
  }
}
```

**React version:** a component variant must not **require** props that the base component treats as optional.

```jsx
// Base contract: <Modal open onClose> — `title` is optional.
function Modal({ open, onClose, title, children }) { /* ... */ }

// BAD: a "drop-in" variant that crashes without a prop the base never required.
function BadConfirmModal({ open, onClose, title, children }) {
  return <Modal open={open} onClose={onClose} title={title.toUpperCase()}>{children}</Modal>;   // TypeError when title is missing
}

// GOOD: same requirements as the base (title stays optional).
function ConfirmModal({ title = 'Are you sure?', ...rest }) {
  return <Modal title={title.toUpperCase()} {...rest} />;
}
```

### 4.7 Method rule — Postcondition rule

The child must not weaken the postcondition (it must not promise less output).

**Java version:**

```java
class Car {
    protected int speed;

    // Postcondition: after brake(), the speed is LOWER than before.
    public void brake() {
        speed = Math.max(0, speed - 20);
    }
}

// OK: the child keeps the postcondition (speed reduces) and ADDS more (strengthens it).
class HybridCar extends Car {
    protected int charge;

    @Override
    public void brake() {
        speed = Math.max(0, speed - 20);
        charge += 10;   // regenerative braking: extra behaviour, the promise is still kept
    }
}

// VIOLATION: the child's brake() does not reduce the speed -> the promise is broken.
class BadRaceCar extends Car {
    @Override
    public void brake() {
        // does nothing
    }
}
```

**JavaScript version:**

```js
class Car {
  constructor() { this.speed = 60; }
  brake() { this.speed = Math.max(0, this.speed - 20); }     // postcondition: speed goes DOWN
}

class HybridCar extends Car {                                 // OK: keeps the promise and adds more
  constructor() { super(); this.charge = 0; }
  brake() { super.brake(); this.charge += 10; }
}

class BadRaceCar extends Car {                                // BAD: weakens the postcondition
  brake() {}
}
```

**React version (custom hooks have postconditions too):** if every data hook in the codebase promises `{ data, error, isLoading }`, a new hook must return the same shape in every state.

```jsx
// Contract used by every screen: const { data, error, isLoading } = useSomething();
function useUsers() {
  const [state, setState] = useState({ data: null, error: null, isLoading: true });
  useEffect(() => {
    fetch('/api/users')
      .then((r) => r.json())
      .then((data) => setState({ data, error: null, isLoading: false }))
      .catch((error) => setState({ data: null, error, isLoading: false }));
  }, []);
  return state;                                               // GOOD: always the full shape
}

// BAD: returns undefined while loading and a raw array when done
// -> `const { data } = useBadUsers()` crashes on the first render.
function useBadUsers() {
  const [users, setUsers] = useState();
  useEffect(() => { fetch('/api/users').then((r) => r.json()).then(setUsers); }, []);
  return users;
}
```

---

## Part 5 — Other Classic LSP Examples

### 5.1 Rectangle–Square problem

**Java version:**

```java
class Rectangle {
    protected int width, height;
    public void setWidth(int w)  { this.width = w; }
    public void setHeight(int h) { this.height = h; }
    public int area()            { return width * height; }
}

class Square extends Rectangle {
    @Override public void setWidth(int w)  { this.width = w; this.height = w; }
    @Override public void setHeight(int h) { this.width = h; this.height = h; }
}

// Client code written for Rectangle:
// Rectangle r = new Square();
// r.setWidth(5); r.setHeight(4);
// r.area() is 16, but the client expects 20 -> LSP violated.

// FIX: no inheritance between them; both implement Shape.
interface Shape { int area(); }
```

**JavaScript version:**

```js
class Rectangle {
  setWidth(w)  { this.width = w; }
  setHeight(h) { this.height = h; }
  area()       { return this.width * this.height; }
}
class Square extends Rectangle {
  setWidth(w)  { this.width = w; this.height = w; }
  setHeight(h) { this.width = h; this.height = h; }
}

const r = new Square();
r.setWidth(5); r.setHeight(4);
console.log(r.area());           // 16, the client expected 20 -> LSP violated

// FIX: immutable shapes with a shared area() contract and no inheritance between them.
const rectangle = (w, h) => Object.freeze({ area: () => w * h });
const square    = (s)    => Object.freeze({ area: () => s * s });
```

### 5.2 Bird–Ostrich problem

**Java version:**

```java
// BAD
class Bird    { public void fly() { System.out.println("Flying"); } }
class Ostrich extends Bird {
    @Override public void fly() { throw new UnsupportedOperationException("Ostrich cannot fly"); }
}

// GOOD
class Bird2 { public void eat() { System.out.println("Eating"); } }
class FlyingBird extends Bird2 { public void fly() { System.out.println("Flying"); } }
class Sparrow extends FlyingBird { }
class Ostrich2 extends Bird2 { }   // never inherits fly()
```

**JavaScript version:**

```js
// BAD
class Bird    { fly() { return 'Flying'; } }
class Ostrich extends Bird { fly() { throw new Error('Ostrich cannot fly'); } }

// GOOD: capabilities composed only where they exist
const canEat = { eat() { return `${this.name} eating`; } };
const canFly = { fly() { return `${this.name} flying`; } };

const sparrow = Object.assign({ name: 'Sparrow' }, canEat, canFly);
const ostrich = Object.assign({ name: 'Ostrich' }, canEat);       // has no fly() at all
```

### 5.3 LSP inside the JDK

`Collections.unmodifiableList(list)` and `List.of(...)` return a `List` that throws `UnsupportedOperationException` on `add()`. The JDK documents `add()` as an "optional operation", so the `List` contract technically allows it. It is still the most-quoted real-world example of narrowing down.

**The same idea in JavaScript / Node / React:**

- `Object.freeze([1, 2, 3])` is still an `Array`, but `push()` throws a `TypeError` in strict mode (and ES modules are always strict). Code that receives "an array" cannot know whether it is frozen, which is the same narrowing-down as `Collections.unmodifiableList()`.
- **TypeScript's fix** is a separate, narrower type: `ReadonlyArray<T>` (or `readonly T[]`) has no `push()` at all, so the compiler stops the call. This is ISP being used to fix an LSP problem, the same idea as Kotlin's `List` vs `MutableList`.
- **Node.js:** every custom `Readable`, `Writable` or `Transform` stream and every `EventEmitter` subclass must keep the base contract (call callbacks, emit `'error'` instead of throwing, emit `'end'`/`'finish'`), or `pipeline()` and `stream.finished()` break.
- **React:** in development, React freezes the `props` object, so `props.title = 'x'` throws. Components receive props through a read-only contract and must not narrow it.

```js
const frozen = Object.freeze([1, 2, 3]);
try {
  frozen.push(4);
} catch (e) {
  console.log(e.constructor.name);   // TypeError
}
```

---

## Part 6 — Full Runnable Java Program

Copy this into a file named `LiskovSubstitutionPrinciple.java` and run it (JDK 8 or later, no external libraries):

```bash
javac LiskovSubstitutionPrinciple.java && java LiskovSubstitutionPrinciple
```

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class LiskovSubstitutionPrinciple {

    // ======================= PROBLEM: violates LSP =======================
    static class BadVehicle {
        public Integer getNumberOfWheels() {
            return 2;
        }

        public Boolean hasEngine() {
            return true;
        }
    }

    static class BadMotorcycle extends BadVehicle {
    }

    static class BadCar extends BadVehicle {
        @Override
        public Integer getNumberOfWheels() {
            return 4;
        }
    }

    static class BadBicycle extends BadVehicle {
        @Override
        public Boolean hasEngine() {
            return null;   // narrowing down
        }
    }

    // ======================= SOLUTION: follows LSP =======================
    static class Vehicle {
        public Integer getNumberOfWheels() {
            return 2;
        }
    }

    static class EngineVehicle extends Vehicle {
        public Boolean hasEngine() {
            return true;
        }
    }

    static class Motorcycle extends EngineVehicle {
    }

    static class Car extends EngineVehicle {
        @Override
        public Integer getNumberOfWheels() {
            return 4;
        }
    }

    static class Bicycle extends Vehicle {
    }

    // ======================= RULE DEMO: precondition =======================
    static class User {
        public void setPassword(String password) {
            if (password.length() < 8) {
                throw new IllegalArgumentException("Min 8 chars");
            }
            System.out.println("  " + getClass().getSimpleName() + ": password accepted");
        }
    }

    static class BadAdminUser extends User {
        @Override
        public void setPassword(String password) {
            if (password.length() < 12) {   // strengthened precondition
                throw new IllegalArgumentException("Min 12 chars");
            }
            System.out.println("  BadAdminUser: password accepted");
        }
    }

    // ======================= RULE DEMO: postcondition =======================
    static class SimpleCar {
        protected int speed = 60;

        public void brake() {
            speed = Math.max(0, speed - 20);
        }
    }

    static class HybridCar extends SimpleCar {
        protected int charge;

        @Override
        public void brake() {
            speed = Math.max(0, speed - 20);
            charge += 10;
        }
    }

    static class BadRaceCar extends SimpleCar {
        @Override
        public void brake() {
            // weakened postcondition: speed does not reduce
        }
    }

    // ======================= RULE DEMO: Rectangle–Square =======================
    static class Rectangle {
        protected int width;
        protected int height;

        public void setWidth(int w) {
            this.width = w;
        }

        public void setHeight(int h) {
            this.height = h;
        }

        public int area() {
            return width * height;
        }
    }

    static class Square extends Rectangle {
        @Override
        public void setWidth(int w) {
            this.width = w;
            this.height = w;
        }

        @Override
        public void setHeight(int h) {
            this.width = h;
            this.height = h;
        }
    }

    public static void main(String[] args) {
        System.out.println("=== PROBLEM: Bicycle extends Vehicle and returns null ===");
        List<BadVehicle> badList = new ArrayList<BadVehicle>();
        badList.add(new BadMotorcycle());
        badList.add(new BadCar());
        badList.add(new BadBicycle());
        for (BadVehicle v : badList) {
            try {
                System.out.println("  " + v.getClass().getSimpleName()
                        + " hasEngine = " + v.hasEngine().toString());
            } catch (NullPointerException e) {
                System.out.println("  " + v.getClass().getSimpleName()
                        + " -> NullPointerException (LSP violated)");
            }
        }

        System.out.println("\n=== SOLUTION: Vehicle -> EngineVehicle hierarchy ===");
        List<Vehicle> vehicles = Arrays.asList(new Motorcycle(), new Car(), new Bicycle());
        for (Vehicle v : vehicles) {
            System.out.println("  " + v.getClass().getSimpleName()
                    + " wheels = " + v.getNumberOfWheels());
        }
        List<EngineVehicle> engineVehicles = Arrays.asList(new Motorcycle(), new Car());
        for (EngineVehicle v : engineVehicles) {
            System.out.println("  " + v.getClass().getSimpleName()
                    + " hasEngine = " + v.hasEngine());
        }

        System.out.println("\n=== RULE: precondition must not be strengthened ===");
        List<User> users = Arrays.asList(new User(), new BadAdminUser());
        for (User u : users) {
            try {
                u.setPassword("pass1234");   // valid for the parent (8 chars)
            } catch (IllegalArgumentException e) {
                System.out.println("  " + u.getClass().getSimpleName()
                        + " rejected a valid parent input -> LSP violated (" + e.getMessage() + ")");
            }
        }

        System.out.println("\n=== RULE: postcondition must not be weakened ===");
        List<SimpleCar> cars = Arrays.asList(new SimpleCar(), new HybridCar(), new BadRaceCar());
        for (SimpleCar c : cars) {
            int before = c.speed;
            c.brake();
            String verdict = c.speed < before ? "OK" : "LSP violated";
            System.out.println("  " + c.getClass().getSimpleName()
                    + " speed " + before + " -> " + c.speed + " (" + verdict + ")");
        }

        System.out.println("\n=== CLASSIC: Rectangle–Square ===");
        List<Rectangle> shapes = Arrays.asList(new Rectangle(), new Square());
        for (Rectangle r : shapes) {
            r.setWidth(5);
            r.setHeight(4);
            String verdict = r.area() == 20 ? "OK" : "LSP violated";
            System.out.println("  " + r.getClass().getSimpleName()
                    + " area = " + r.area() + " (expected 20, " + verdict + ")");
        }
    }
}
```

### Expected output

```text
=== PROBLEM: Bicycle extends Vehicle and returns null ===
  BadMotorcycle hasEngine = true
  BadCar hasEngine = true
  BadBicycle -> NullPointerException (LSP violated)

=== SOLUTION: Vehicle -> EngineVehicle hierarchy ===
  Motorcycle wheels = 2
  Car wheels = 4
  Bicycle wheels = 2
  Motorcycle hasEngine = true
  Car hasEngine = true

=== RULE: precondition must not be strengthened ===
  User: password accepted
  BadAdminUser rejected a valid parent input -> LSP violated (Min 12 chars)

=== RULE: postcondition must not be weakened ===
  SimpleCar speed 60 -> 40 (OK)
  HybridCar speed 60 -> 40 (OK)
  BadRaceCar speed 60 -> 60 (LSP violated)

=== CLASSIC: Rectangle–Square ===
  Rectangle area = 20 (expected 20, OK)
  Square area = 16 (expected 20, LSP violated)
```

---

## Part 6B — Full Runnable JavaScript / Node Program

Copy this into a file named `lspDemo.mjs` and run it (Node 18 or later, no dependencies). It covers the problem, the solution, three rules, Rectangle–Square and the Node stream contract.

```bash
node lspDemo.mjs
```

```js
import { Writable, Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

// ======================= PROBLEM: violates LSP =======================
class BadVehicle {
  getNumberOfWheels() { return 2; }
  hasEngine() { return true; }
}
class BadMotorcycle extends BadVehicle {}
class BadCar extends BadVehicle { getNumberOfWheels() { return 4; } }
class BadBicycle extends BadVehicle { hasEngine() { return null; } }

// ======================= SOLUTION: follows LSP =======================
class Vehicle { getNumberOfWheels() { return 2; } }
class EngineVehicle extends Vehicle { hasEngine() { return true; } }
class Motorcycle extends EngineVehicle {}
class Car extends EngineVehicle { getNumberOfWheels() { return 4; } }
class Bicycle extends Vehicle {}

// ======================= RULE: precondition =======================
class User {
  setPassword(password) {
    if (password.length < 8) throw new Error('Min 8 chars');
    return `${this.constructor.name}: password accepted`;
  }
}
class BadAdminUser extends User {
  setPassword(password) {
    if (password.length < 12) throw new Error('Min 12 chars');
    return 'BadAdminUser: password accepted';
  }
}

// ======================= RULE: postcondition =======================
class SimpleCar {
  constructor() { this.speed = 60; }
  brake() { this.speed = Math.max(0, this.speed - 20); }
}
class HybridCar extends SimpleCar {
  constructor() { super(); this.charge = 0; }
  brake() { super.brake(); this.charge += 10; }
}
class BadRaceCar extends SimpleCar { brake() {} }

// ======================= RULE: exception =======================
class NotFoundError extends Error {}
class UserNotFoundError extends NotFoundError {}
class Store { async get(key) { throw new NotFoundError(key); } }
class UserStore extends Store { async get(key) { throw new UserNotFoundError(key); } }
class BadRemoteStore extends Store { async get() { throw new Error('ECONNRESET'); } }

// ======================= CLASSIC: Rectangle–Square =======================
class Rectangle {
  setWidth(w) { this.width = w; }
  setHeight(h) { this.height = h; }
  area() { return this.width * this.height; }
}
class Square extends Rectangle {
  setWidth(w) { this.width = w; this.height = w; }
  setHeight(h) { this.width = h; this.height = h; }
}

// ======================= NODE: stream contract =======================
class BadAuditLogStream extends Writable {
  _write(chunk, encoding, callback) { /* callback never called */ }
}
class AuditLogStream extends Writable {
  constructor(lines) { super(); this.lines = lines; }
  _write(chunk, encoding, callback) { this.lines.push(chunk.toString()); callback(); }
}

const withTimeout = (promise, ms) =>
  Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error('timed out')), ms))]);

// ======================= DEMO =======================
console.log('=== PROBLEM: Bicycle extends Vehicle and returns null ===');
for (const v of [new BadMotorcycle(), new BadCar(), new BadBicycle()]) {
  try {
    console.log(`  ${v.constructor.name} hasEngine = ${v.hasEngine().toString()}`);
  } catch (e) {
    console.log(`  ${v.constructor.name} -> ${e.constructor.name} (LSP violated)`);
  }
}

console.log('\n=== SOLUTION: Vehicle -> EngineVehicle hierarchy ===');
[new Motorcycle(), new Car(), new Bicycle()].forEach((v) =>
  console.log(`  ${v.constructor.name} wheels = ${v.getNumberOfWheels()}`));
[new Motorcycle(), new Car()].forEach((v) =>
  console.log(`  ${v.constructor.name} hasEngine = ${v.hasEngine()}`));

console.log('\n=== RULE: precondition must not be strengthened ===');
for (const u of [new User(), new BadAdminUser()]) {
  try {
    console.log(`  ${u.setPassword('pass1234')}`);
  } catch (e) {
    console.log(`  ${u.constructor.name} rejected a valid parent input -> LSP violated (${e.message})`);
  }
}

console.log('\n=== RULE: postcondition must not be weakened ===');
for (const c of [new SimpleCar(), new HybridCar(), new BadRaceCar()]) {
  const before = c.speed;
  c.brake();
  console.log(`  ${c.constructor.name} speed ${before} -> ${c.speed} (${c.speed < before ? 'OK' : 'LSP violated'})`);
}

console.log('\n=== RULE: exceptions must stay in the parent\'s error family ===');
for (const s of [new Store(), new UserStore(), new BadRemoteStore()]) {
  try {
    await s.get('42');
  } catch (e) {
    const ok = e instanceof NotFoundError;
    console.log(`  ${s.constructor.name} threw ${e.constructor.name} (${ok ? 'OK' : 'LSP violated: client cannot handle it'})`);
  }
}

console.log('\n=== CLASSIC: Rectangle–Square ===');
for (const r of [new Rectangle(), new Square()]) {
  r.setWidth(5);
  r.setHeight(4);
  console.log(`  ${r.constructor.name} area = ${r.area()} (expected 20, ${r.area() === 20 ? 'OK' : 'LSP violated'})`);
}

console.log('\n=== NODE: Writable stream contract ===');
const lines = [];
await pipeline(Readable.from(['login', 'logout']), new AuditLogStream(lines));
console.log(`  AuditLogStream finished, wrote ${lines.length} lines (OK)`);
try {
  await withTimeout(pipeline(Readable.from(['login', 'logout']), new BadAuditLogStream()), 200);
} catch (e) {
  console.log(`  BadAuditLogStream pipeline ${e.message} (LSP violated: callback never called)`);
}
process.exit(0);   // the bad pipeline is still pending forever, so exit explicitly
```

### Expected output

```text
=== PROBLEM: Bicycle extends Vehicle and returns null ===
  BadMotorcycle hasEngine = true
  BadCar hasEngine = true
  BadBicycle -> TypeError (LSP violated)

=== SOLUTION: Vehicle -> EngineVehicle hierarchy ===
  Motorcycle wheels = 2
  Car wheels = 4
  Bicycle wheels = 2
  Motorcycle hasEngine = true
  Car hasEngine = true

=== RULE: precondition must not be strengthened ===
  User: password accepted
  BadAdminUser rejected a valid parent input -> LSP violated (Min 12 chars)

=== RULE: postcondition must not be weakened ===
  SimpleCar speed 60 -> 40 (OK)
  HybridCar speed 60 -> 40 (OK)
  BadRaceCar speed 60 -> 60 (LSP violated)

=== RULE: exceptions must stay in the parent's error family ===
  Store threw NotFoundError (OK)
  UserStore threw UserNotFoundError (OK)
  BadRemoteStore threw Error (LSP violated: client cannot handle it)

=== CLASSIC: Rectangle–Square ===
  Rectangle area = 20 (expected 20, OK)
  Square area = 16 (expected 20, LSP violated)

=== NODE: Writable stream contract ===
  AuditLogStream finished, wrote 2 lines (OK)
  BadAuditLogStream pipeline timed out (LSP violated: callback never called)
```

---

## Part 7 — 10 SDE-2 Level Interview Questions (with model answers)

### Q1. Define LSP in one line, and explain how you would check whether a hierarchy follows it.
LSP says that a child object must be usable everywhere a parent object is used, without the client noticing any difference in correctness. To check it, take the client code written against the parent type, replace the object with each child, and ask three questions: does any child throw where the parent did not, return `null` or a dummy value where the parent returned a real value, or need an `instanceof` check? If the answer is yes, the hierarchy violates LSP.

### Q2. In the video's example, why is `Bicycle extends Vehicle` wrong when a bicycle IS a vehicle in real life?
Because LSP is about the **behavioural** IS-A relationship, not the real-world one. The `Vehicle` class promised `hasEngine()` with a real `Boolean` value; `Bicycle` cannot keep that promise, so it returns `null` and the client loop crashes. The fix keeps only the common behaviour (`getNumberOfWheels()`) in `Vehicle` and moves `hasEngine()` into `EngineVehicle`, which only `Motorcycle` and `Car` extend.

### Q3. Why is adding `if (vehicle instanceof Bicycle)` in the client a bad fix?
It hides the design problem instead of fixing it. Every client of `Vehicle` must now know about `Bicycle`, and every new engine-less vehicle (Skateboard, Rickshaw) requires editing every client. That violates the Open/Closed Principle and creates tight coupling between the client and concrete classes. The correct fix is to change the hierarchy so the compiler stops a `Bicycle` from entering an engine-only list.

### Q4. Explain the precondition and postcondition rules with an example. What is the mnemonic?
**Precondition rule:** the child must not demand more than the parent (if the parent `User.setPassword()` accepts 8+ characters, `AdminUser` cannot demand 12+ characters, because code that passes 10 characters to a `User` would break with an `AdminUser`). **Postcondition rule:** the child must not promise less than the parent (if `Car.brake()` promises that the speed reduces, `RaceCar.brake()` cannot leave the speed unchanged). The mnemonic is **"demand no more, promise no less"**.

### Q5. Which LSP rules does the Java compiler enforce, and which ones must the developer enforce?
The compiler enforces the **signature rules**: the overriding method must have the same parameter types (otherwise it becomes an overload), its return type must be the same or covariant (narrower), it cannot throw broader or new **checked** exceptions, and it cannot reduce visibility (for example from `public` to `protected`). The developer must enforce the **behavioural rules**: preconditions, postconditions, class invariants, history constraints, and unchecked exceptions such as `UnsupportedOperationException` or returning `null`.

### Q6. Explain the Rectangle–Square problem and give two different fixes.
`Square extends Rectangle` overrides `setWidth()` to also set the height. Client code that does `setWidth(5); setHeight(4);` expects an area of 20 but gets 16 for a `Square`, so `Square` is not substitutable. **Fix 1:** remove the inheritance and let both implement a `Shape` interface with `area()`. **Fix 2:** make both classes immutable (no setters, values set only in the constructor), so the conflicting mutation never exists; then a `Square` can safely be a special `Rectangle` created with equal sides.

### Q7. Is `Collections.unmodifiableList()` an LSP violation? How would you design it differently?
Technically the `List` contract marks `add()` and `remove()` as **"optional operations"** that may throw `UnsupportedOperationException`, so the JDK designers made it legal by weakening the contract itself. Practically, it behaves like an LSP violation, because client code that receives a `List` cannot know whether `add()` will work. A cleaner design separates the interfaces, for example a `ReadableList` with `get()`/`size()` and a `MutableList extends ReadableList` with `add()`/`remove()` (Kotlin's `List` and `MutableList` follow this idea). This is ISP being used to fix an LSP problem.

### Q8. How are LSP, OCP and ISP related?
**OCP** says new behaviour should come from new subclasses or implementations; **LSP** guarantees that those new subclasses can be plugged in without breaking existing clients, so LSP is what makes OCP safe. **ISP** prevents fat parent types; when a parent type has too many methods, some children are forced to narrow them down (an LSP violation), and splitting the type into small role interfaces removes the problem. In the video's example, splitting `Vehicle` and `EngineVehicle` is the same idea as ISP applied to a class hierarchy.

### Q9. You are reviewing a pull request where a new `ReadOnlyRepository extends JpaRepository` overrides `save()` and `delete()` to throw `UnsupportedOperationException`. What feedback do you give?
This is an LSP violation (and the Refused Bequest smell): any service that holds a `JpaRepository` reference and receives this object will fail at runtime instead of compile time. The fix is to invert the hierarchy: define a narrow interface (Spring Data offers `Repository` as a marker interface, so you can declare only `findById()` and `findAll()` on a custom read-only interface), and let read-only clients depend on that narrow interface. Write operations then exist only on the types that truly support them.

### Q10. When should you prefer composition over inheritance to avoid LSP problems? Give an example.
Prefer composition when the child wants to **reuse code** from the parent but cannot honour the parent's **full contract**. For example, a `Stack` that extends `ArrayList` (or `java.util.Stack` extending `Vector`) inherits `add(index, element)` and `remove(index)`, which break the LIFO invariant of a stack, so it is not a valid subtype. A better design is `class Stack<T> { private final Deque<T> items = new ArrayDeque<>(); push(); pop(); peek(); }`: the stack HAS-A deque and exposes only the operations that keep its invariant. Use inheritance only when the child is a true behavioural subtype of the parent.

---

## Part 8 — Quick Revision

| Item | Remember this |
|---|---|
| Definition | A child object must replace a parent object without breaking the program. |
| Video's rule | The child should EXTEND the parent's capability, not NARROW it down. |
| Video's problem | `Bicycle extends Vehicle` and returns `null` from `hasEngine()`, which causes a `NullPointerException` in the client loop. |
| Video's solution | `Vehicle` (common: `getNumberOfWheels`) → `EngineVehicle` (specific: `hasEngine`) → `Motorcycle`, `Car`; `Bicycle` extends `Vehicle` directly. |
| Signature rules | Same argument types; same or narrower return type; same, fewer or narrower exceptions. |
| Property rules | Keep the parent's invariants; do not allow state changes the parent forbids (history constraint). |
| Method rules | "Demand no more, promise no less" (do not strengthen preconditions, do not weaken postconditions). |
| Smells | `throw new UnsupportedOperationException()`, returning `null`, empty overrides, `instanceof` checks in clients, Refused Bequest. |
| Fixes | Move specific methods down into an intermediate class, split interfaces (ISP), or use composition over inheritance. |
| Classic examples | Rectangle–Square, Bird–Ostrich, `Collections.unmodifiableList()`, `java.util.Stack extends Vector`. |
