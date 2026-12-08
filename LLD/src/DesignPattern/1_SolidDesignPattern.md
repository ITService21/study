# SOLID Principles — Low Level Design (LLD) Notes + Java, JavaScript, Node and React Code

**Source video:** "1. SOLID Principles with Easy Examples (Hindi) | OOPs SOLID Principles - Low Level Design"
**Channel (author of the video):** Concept && Coding - by Shrayansh
**URL:** https://www.youtube.com/watch?v=XI7zep97c-Y (English version: https://youtu.be/AfXamPmQfuc)

> **Note about the transcript:** Both versions of the video (the Hindi one and the English one) are members-only (channel membership tiers "Unlock Tier-Basic" and "Unlock Tier-Advanced"), so a verbatim transcript could not be downloaded. These notes are rebuilt from the lecture's standard content and examples (Marker/Invoice, InvoiceDao, Bike/Vehicle, RestaurantEmployee, MacBook/Keyboard). Watch the video once and correct anything that differs.

---

## Table of Contents

1. [Keywords / Terms](#part-1--keywords--terms)
2. [The Video's Examples](#part-2--the-videos-examples)
3. [Code for Each Principle (Bad vs Good) — Java, JavaScript, Node, React](#part-3--code-for-each-principle-bad-vs-good)
4. [Full Runnable Java Program](#part-4--full-runnable-java-program)
   - [Full Runnable JavaScript / Node Program](#part-4b--full-runnable-javascript--node-program)
5. [10 SDE-2 Level Interview Questions](#part-5--10-sde-2-level-interview-questions-with-model-answers)
6. [Quick Revision Table](#part-6--quick-revision-table)

---

## Part 1 — Keywords / Terms

1. **SOLID** is an acronym (made of the first letters of five principles):
   - **S** = Single Responsibility Principle (SRP)
   - **O** = Open/Closed Principle (OCP)
   - **L** = Liskov Substitution Principle (LSP)
   - **I** = Interface Segregation Principle (ISP)
   - **D** = Dependency Inversion Principle (DIP)

2. **Robert C. Martin** (nickname **"Uncle Bob"**) collected these five principles in his 2000 paper "Design Principles and Design Patterns". **Michael Feathers** (a software engineer) later coined the acronym "SOLID" (around 2004).

3. **Why we follow SOLID** (advantages the video lists):
   - It helps us **avoid duplicate code**.
   - It makes the code **easy to maintain**.
   - It makes the code **easy to understand** (readability).
   - It makes the software **flexible** (new features can be added easily).
   - It **reduces complexity**.

   **Problems when we do NOT follow SOLID:** the code becomes hard to maintain, hard to read, hard to test, and every new change introduces more bugs.

4. **Single Responsibility Principle (SRP)** says that *"a class should have only one reason to change"*. This means a class should do only one job.

5. **"Reason to change"** is the key phrase of SRP. If a class can change because of a pricing rule, because of a printing format AND because of a database change, then it has three reasons to change and it violates SRP.

6. **God class** (also called **"God object"**) is a class that does too many things. A God class is the classic SRP violation.

7. **High cohesion** (all members of a class serve one purpose) and **low coupling** (classes depend on each other as little as possible) are the goals behind SRP.

8. **Open/Closed Principle (OCP)** says that *"a class should be open for extension but closed for modification"*. This means we add new behaviour by writing new code (a new class), not by editing tested and live code.

9. **Bertrand Meyer** (a computer scientist) first stated OCP in 1988 in his book "Object-Oriented Software Construction". Meyer's version used inheritance; the modern version (**Polymorphic OCP**, by Robert C. Martin) uses interfaces.

10. **"Already tested and live code"** is the reason behind OCP: modifying a class that is already in production can break existing features, so we extend it instead.

11. **Liskov Substitution Principle (LSP)** says that *"if class B is a subtype of class A, then we should be able to replace an object of A with an object of B without breaking the behaviour of the program"*.

12. **Barbara Liskov** (a computer scientist, Turing Award 2008) introduced LSP in her 1987 keynote "Data Abstraction and Hierarchy".

13. The video's one-line rule for LSP: *"a subclass should **EXTEND** the capability of the parent class, not **NARROW IT DOWN**"*.

14. **Narrowing down** (an LSP violation) means that a child class throws an exception (for example `UnsupportedOperationException`), returns `null`, or does nothing for a method that the parent promised.

15. **Design by Contract** (an idea by Bertrand Meyer) is the formal form of LSP:
    - A subclass must NOT **strengthen preconditions** (it cannot demand more input).
    - A subclass must NOT **weaken postconditions** (it cannot promise less output).
    - A subclass must **preserve the invariants** (rules that are always true) of the parent.

16. **Classic LSP examples** asked in interviews (other than the video's Bike example):
    - **Rectangle–Square problem** (Square extends Rectangle breaks `setWidth()`/`setHeight()`).
    - **Bird–Ostrich / Bird–Penguin problem** (Ostrich extends Bird cannot `fly()`).
    - **`Collections.unmodifiableList()`** returns a List that throws on `add()`, which is an LSP violation inside the JDK itself.

17. **Interface Segregation Principle (ISP)** says that *"interfaces should be such that the client does not have to implement unnecessary functions it does not need"*. In short: many small, specific interfaces are better than one fat interface.

18. **Fat interface** (also called **"polluted interface"** or **"interface pollution"**) is an interface with too many unrelated methods. A fat interface is the classic ISP violation.

19. **Role interface** is a small interface that describes one role (for example `WaiterInterface` or `ChefInterface`). Role interfaces are the fix for ISP.

20. **Dependency Inversion Principle (DIP)** says that *"a class should depend on interfaces (abstractions) rather than on concrete classes"*. The formal two-line definition is:
    - (a) High-level modules should not depend on low-level modules; both should depend on abstractions.
    - (b) Abstractions should not depend on details; details should depend on abstractions.

21. **High-level module** (the business logic, for example `MacBook` or `InvoiceService`) and **low-level module** (the detail, for example `WiredKeyboard` or a MySQL DAO) are the two sides of DIP.

22. **Tight coupling** (a class creates its dependency with `new WiredKeyboard()`) versus **loose coupling** (a class receives a `Keyboard` interface from outside).

23. **Dependency Injection (DI)** is the TECHNIQUE used to achieve DIP. The three types of DI are:
    - **Constructor injection** (preferred, makes the dependency mandatory and `final`).
    - **Setter injection** (for optional dependencies).
    - **Field injection** (for example `@Autowired` on a field in Spring; not preferred).

24. **Inversion of Control (IoC)** is the broader idea that a framework (for example the **Spring IoC container**) creates objects and wires dependencies instead of the class doing it itself.
    **Difference to remember:** DIP is a **PRINCIPLE**, DI is a **TECHNIQUE**, IoC is a broader **CONCEPT**, and the Spring container is a **TOOL**.

25. **Has-a relationship** (composition/association) is used in the fixes for SRP and DIP (for example `InvoicePrinter` HAS-A `Invoice`; `MacBook` HAS-A `Keyboard`). **Is-a relationship** (inheritance) is what LSP checks (`Motorcycle` IS-A `Vehicle`).

26. **DAO (Data Access Object)** is the class that talks to storage. The video uses `InvoiceDao` to save invoices; this class is used for both SRP and OCP.

27. **Strategy Design Pattern** is the pattern that naturally follows from OCP + DIP (one interface, many interchangeable implementations chosen at runtime).

### JavaScript / Node / React terms for SOLID

28. **Fat controller** is the Node/Express form of a God class: one route handler that validates, runs business logic, queries the database and sends emails. The SRP fix is the **layered architecture** (controller → service → repository), where each layer has one reason to change.

29. **Container (smart) component vs presentational (dumb) component** is the React form of SRP: the container fetches data and holds state (often through a **custom hook**), and the presentational component only renders props.

30. **Composition with `children` and slots** (for example `<Card header={...} footer={...}>`) and **config maps** are the React ways to follow OCP: new variants are added without editing the component.

31. **Middleware** (`app.use(...)` in Express) is Node's built-in OCP mechanism: new cross-cutting behaviour (logging, auth, rate limiting) is plugged in without editing the existing handlers.

32. **Component substitutability** is LSP for React: a custom `<PrimaryButton>` that replaces `<button>` must accept and forward the same props (`onClick`, `disabled`, `type`, `aria-*`) and the `ref` (with `forwardRef`), and only ADD behaviour.

33. **Duck typing** ("if it has a `save()` method, it is a DAO") replaces Java interfaces in JavaScript. **TypeScript interfaces** bring compile-time checks for OCP, LSP and ISP.

34. **Mixins / role objects** (`Object.assign(obj, canServe, canCook)`) are a JavaScript way to follow ISP: an object gets only the small roles it needs instead of inheriting a fat base class.

35. **Minimal props** is ISP for React: pass `imageUrl` and `name` instead of the whole `user` object, so the component is reusable and re-renders less.

36. **Composition root** is the single file (for example `app.js` / `server.js`) that creates the concrete classes and injects them. Everything else depends on abstractions (DIP).

37. **React Context as a DI container**: an `<ApiProvider api={...}>` injects a service, so components call `useApi().getUsers()` instead of calling `fetch` directly; tests pass a mock API (DIP).

38. **NestJS** (an IoC container with `@Injectable()` and constructor injection, the closest thing to Spring in Node), **awilix** and **inversify** are DI libraries for Node.

---

## Part 2 — The Video's Examples

| Principle | Bad design (violation) | Good design (fix) |
|---|---|---|
| **SRP** (Marker shop) | `Invoice` has `calculateTotal()`, `printInvoice()` and `saveToDB()`, so it has three reasons to change. | `Invoice` (only calculates), `InvoiceDao` (only saves), `InvoicePrinter` (only prints). |
| **OCP** (saving the invoice) | A new requirement "save to file" makes us edit the existing, tested `InvoiceDao` class and add `saveToFile()`. | `InvoiceDao` becomes an interface; `DatabaseInvoiceDao` and `FileInvoiceDao` implement it. A new storage type means a new class, with no edits. |
| **LSP** (Bike) | `Bike` interface has `turnOnEngine()` and `accelerate()`; `Bicycle` implements `Bike` and throws an exception in `turnOnEngine()`, so it narrows the parent down. | Do not force a Bicycle into an engine contract. |
| **LSP** (Vehicle) | `Vehicle` has `getNumberOfWheels()` and `hasEngine()`; `Bicycle` returns `null` for `hasEngine()`, and the client loop crashes with a `NullPointerException`. | `Vehicle` has only `getNumberOfWheels()`; `EngineVehicle extends Vehicle` and adds `hasEngine()`; `Motorcycle` and `Car` extend `EngineVehicle`; `Bicycle` extends `Vehicle` directly. |
| **ISP** (Restaurant) | `RestaurantEmployee` has `washDishes()`, `serveCustomers()` and `cookFood()`, so `Waiter` is forced to implement `cookFood()` and `washDishes()`. | `WaiterInterface` (`serveCustomers`, `takeOrder`) and `ChefInterface` (`cookFood`, `decideMenu`); each class implements only what it needs. |
| **DIP** (MacBook) | `MacBook` creates `new WiredKeyboard()` and `new WiredMouse()` inside itself, so it cannot switch to a Bluetooth keyboard without editing `MacBook`. | `MacBook` depends on the `Keyboard` and `Mouse` interfaces and receives them through its constructor (constructor injection). |

---

## Part 3 — Code for Each Principle (Bad vs Good)

### S — Single Responsibility Principle

> "A class should have only one reason to change."

#### S — Java version

```java
// Marker is a plain data class (the product sold in the video's marker shop).
class Marker {
    String name;
    String color;
    int year;
    int price;

    Marker(String name, String color, int year, int price) {
        this.name = name;
        this.color = color;
        this.year = year;
        this.price = price;
    }
}

// BAD: this Invoice has THREE reasons to change:
//   1) the pricing/discount/GST logic changes,
//   2) the print format changes,
//   3) the database changes.
class BadInvoice {
    private final Marker marker;
    private final int quantity;

    BadInvoice(Marker marker, int quantity) {
        this.marker = marker;
        this.quantity = quantity;
    }

    public int calculateTotal() { return marker.price * quantity; }   // reason #1
    public void printInvoice()  { /* printing logic */ }              // reason #2
    public void saveToDB()      { /* database logic */ }              // reason #3
}

// GOOD: Invoice only calculates (one reason to change: the pricing logic).
class Invoice {
    private final Marker marker;
    private final int quantity;

    Invoice(Marker marker, int quantity) {
        this.marker = marker;
        this.quantity = quantity;
    }

    public int calculateTotal() { return marker.price * quantity; }
}

// GOOD: InvoicePrinter only prints (one reason to change: the print format).
// InvoicePrinter HAS-A Invoice (composition).
class InvoicePrinter {
    private final Invoice invoice;

    InvoicePrinter(Invoice invoice) { this.invoice = invoice; }

    public void print() {
        System.out.println("Total = " + invoice.calculateTotal());
    }
}
// (The SRP-compliant InvoiceDao is in the OCP section, because the video reuses it there.)
```

#### S — JavaScript version

```js
// BAD: one class, three reasons to change (pricing, printing, storage).
class BadInvoice {
  constructor(marker, quantity) { this.marker = marker; this.quantity = quantity; }
  calculateTotal() { return this.marker.price * this.quantity; }
  printInvoice()   { console.log(`Total = ${this.calculateTotal()}`); }   // reason #2
  saveToDB()       { /* db.insert(...) */ }                              // reason #3
}

// GOOD: one job per class.
class Invoice {
  constructor(marker, quantity) { this.marker = marker; this.quantity = quantity; }
  calculateTotal() { return this.marker.price * this.quantity; }
}

class InvoicePrinter {
  constructor(invoice) { this.invoice = invoice; }                       // HAS-A Invoice
  print() { console.log(`Total = ${this.invoice.calculateTotal()}`); }
}

class InvoiceDao {
  save(invoice) { console.log(`Saved invoice, total = ${invoice.calculateTotal()}`); }
}
```

#### S — Node.js version (layered backend: controller → service → repository)

In Node/Express, SRP usually means **splitting by layer**. Each file has one reason to change:

```js
// invoice.repository.js — reason to change: the database (SQL → Mongo, table rename)
export class InvoiceRepository {
  constructor(db) { this.db = db; }
  async save(invoice) { return this.db.insert('invoices', invoice); }
}

// invoice.service.js — reason to change: business rules (pricing, GST, discounts)
export class InvoiceService {
  constructor(invoiceRepository) { this.invoiceRepository = invoiceRepository; }
  async createInvoice({ price, quantity }) {
    const invoice = { price, quantity, total: price * quantity };
    return this.invoiceRepository.save(invoice);
  }
}

// invoice.controller.js — reason to change: the HTTP contract (routes, status codes, validation)
export const createInvoiceHandler = (invoiceService) => async (req, res, next) => {
  try {
    const saved = await invoiceService.createInvoice(req.body);
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
};
```

**BAD in Node:** an Express route handler that validates the request, calculates the price, runs SQL and formats the email in one 80-line function (a "fat controller", which is the Node form of a God class).

#### S — React version (hook for data + pure function for logic + presentational component)

```jsx
// BAD: one component fetches, calculates, formats AND renders (four reasons to change).
function BadInvoicePage({ invoiceId }) {
  const [invoice, setInvoice] = useState(null);
  useEffect(() => {
    fetch(`/api/invoices/${invoiceId}`).then((r) => r.json()).then(setInvoice);
  }, [invoiceId]);
  if (!invoice) return <p>Loading…</p>;
  const total = invoice.price * invoice.quantity;              // business logic inside UI
  return <h2>Total: ₹{total.toLocaleString('en-IN')}</h2>;
}

// GOOD: each piece has one job.
// utils/invoice.js — pure business logic (unit-testable without React)
export const calculateTotal = ({ price, quantity }) => price * quantity;

// hooks/useInvoice.js — data fetching only
export function useInvoice(invoiceId) {
  const [invoice, setInvoice] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`/api/invoices/${invoiceId}`)
      .then((r) => r.json())
      .then((data) => { if (!cancelled) setInvoice(data); });
    return () => { cancelled = true; };                         // avoid setting state after unmount
  }, [invoiceId]);
  return invoice;
}

// components/InvoiceView.jsx — rendering only (presentational)
export function InvoiceView({ total }) {
  return <h2>Total: ₹{total.toLocaleString('en-IN')}</h2>;
}

// pages/InvoicePage.jsx — container that wires them together
export function InvoicePage({ invoiceId }) {
  const invoice = useInvoice(invoiceId);
  if (!invoice) return <p>Loading…</p>;
  return <InvoiceView total={calculateTotal(invoice)} />;
}
```

### O — Open/Closed Principle

> "Open for extension, closed for modification."

#### O — Java version

```java
// BAD: a new requirement "also save to a file" forces us to EDIT this tested, live class.
class BadInvoiceDao {
    private final Invoice invoice;

    BadInvoiceDao(Invoice invoice) { this.invoice = invoice; }

    public void saveToDB() { /* save to DB */ }
    public void saveToFile(String fileName) { /* added later -> MODIFICATION! */ }
}

// GOOD: an abstraction. New storage = new class. Existing classes stay untouched.
interface InvoiceDao {
    void save(Invoice invoice);
}

class DatabaseInvoiceDao implements InvoiceDao {
    @Override
    public void save(Invoice invoice) { System.out.println("Saved to DB"); }
}

class FileInvoiceDao implements InvoiceDao {
    @Override
    public void save(Invoice invoice) { System.out.println("Saved to file"); }
}

// Extension added later WITHOUT touching any class above.
class MongoInvoiceDao implements InvoiceDao {
    @Override
    public void save(Invoice invoice) { System.out.println("Saved to MongoDB"); }
}
```

#### O — JavaScript version

```js
// BAD: every new storage type edits this tested function.
function badSaveInvoice(invoice, type) {
  if (type === 'DB') { /* save to DB */ }
  else if (type === 'FILE') { /* save to file */ }
  // else if (type === 'MONGO') ...   <- MODIFICATION every time
}

// GOOD: one "interface" (a save() method), many implementations. New storage = new class.
class DatabaseInvoiceDao { save(invoice) { console.log(`DB saved ${invoice.calculateTotal()}`); } }
class FileInvoiceDao     { save(invoice) { console.log(`File saved ${invoice.calculateTotal()}`); } }
class MongoInvoiceDao    { save(invoice) { console.log(`Mongo saved ${invoice.calculateTotal()}`); } }  // added later

const daos = [new DatabaseInvoiceDao(), new FileInvoiceDao(), new MongoInvoiceDao()];
daos.forEach((dao) => dao.save(invoice));                    // the client code never changes
```

#### O — Node.js version (storage adapters chosen by configuration)

```js
// storage/index.js — a registry of adapters. Adding S3 = one new adapter + one line here.
import { writeFile } from 'node:fs/promises';

const adapters = new Map([
  ['db',   { save: async (invoice) => db.insert('invoices', invoice) }],
  ['file', { save: async (invoice) => writeFile(`invoice-${invoice.id}.json`, JSON.stringify(invoice)) }],
]);

export function getInvoiceStore(kind = process.env.INVOICE_STORE ?? 'db') {
  const store = adapters.get(kind);
  if (!store) throw new Error(`Unknown invoice store: ${kind}`);
  return store;
}
```

**(extra) Node's own OCP:** Express middleware (`app.use(...)`) lets you add logging, auth or rate limiting **without editing** existing route handlers.

#### O — React version (extend through props/children/config, not by editing the component)

```jsx
// BAD: every new alert type means editing this component's if/else chain.
function BadAlert({ type, message }) {
  if (type === 'success') return <div style={{ color: 'green' }}>✅ {message}</div>;
  if (type === 'error')   return <div style={{ color: 'red' }}>❌ {message}</div>;
  // if (type === 'warning') ...   <- MODIFICATION every time
  return <div>{message}</div>;
}

// GOOD (1): a config map. Adding "warning" = one new entry; Alert itself never changes.
const ALERT_TYPES = {
  success: { color: 'green', icon: '✅' },
  error:   { color: 'red',   icon: '❌' },
  warning: { color: 'orange', icon: '⚠️' },
};

function Alert({ type, children }) {
  const { color, icon } = ALERT_TYPES[type] ?? { color: 'inherit', icon: '' };
  return <div style={{ color }}>{icon} {children}</div>;
}

// GOOD (2): composition with children/slots. The caller extends the content freely.
function Card({ header, footer, children }) {
  return (
    <div className="card">
      {header && <header>{header}</header>}
      <section>{children}</section>
      {footer && <footer>{footer}</footer>}
    </div>
  );
}
// <Card header={<h3>Invoice</h3>} footer={<button>Pay</button>}>…</Card>
```

### L — Liskov Substitution Principle

> "If B is a subtype of A, we must be able to replace A with B without breaking the program."
> A subclass should **extend** the parent's capability, not **narrow it down**.

#### L — Java version

```java
// ---- BAD example 1: Bike / Bicycle ----
interface Bike {
    void turnOnEngine();
    void accelerate();
}

class BadMotorcycle implements Bike {
    boolean isEngineOn;
    int speed;
    public void turnOnEngine() { isEngineOn = true; }
    public void accelerate()   { speed += 10; }
}

class BadBicycle implements Bike {
    public void turnOnEngine() {
        // NARROWING DOWN: the parent promised turnOnEngine(), the child refuses.
        throw new UnsupportedOperationException("Bicycle has no engine");
    }
    public void accelerate() { /* pedal faster */ }
}

// ---- BAD example 2: Vehicle.hasEngine() returns null for a Bicycle ----
class BadVehicle {
    public Integer getNumberOfWheels() { return 2; }
    public Boolean hasEngine()         { return true; }
}

class BadCycle extends BadVehicle {
    @Override
    public Boolean hasEngine() {
        return null;   // weakens the postcondition -> NullPointerException in the client
    }
}

// ---- GOOD: put only COMMON behaviour in the parent, specialise in the middle ----
class Vehicle {
    public Integer getNumberOfWheels() { return 2; }
}

class EngineVehicle extends Vehicle {
    public Boolean hasEngine() { return true; }
}

class Motorcycle extends EngineVehicle { }

class Car extends EngineVehicle {
    @Override
    public Integer getNumberOfWheels() { return 4; }
}

class Bicycle extends Vehicle { }   // no hasEngine() at all -> nothing to break

// Client code:
//   List<Vehicle> vehicles       -> can safely call getNumberOfWheels() on everyone.
//   List<EngineVehicle> engines  -> can safely call hasEngine() on everyone.
```

#### L — JavaScript version

```js
// BAD: Bicycle narrows down hasEngine() -> the client crashes.
class BadVehicle   { getNumberOfWheels() { return 2; } hasEngine() { return true; } }
class BadCar       extends BadVehicle { getNumberOfWheels() { return 4; } }
class BadBicycle   extends BadVehicle { hasEngine() { return null; } }

for (const v of [new BadCar(), new BadBicycle()]) {
  console.log(v.hasEngine().toString());   // TypeError: Cannot read properties of null (reading 'toString')
}

// GOOD: common behaviour in the parent, engine-only behaviour in EngineVehicle.
class Vehicle       { getNumberOfWheels() { return 2; } }
class EngineVehicle extends Vehicle { hasEngine() { return true; } }
class Motorcycle    extends EngineVehicle {}
class Car           extends EngineVehicle { getNumberOfWheels() { return 4; } }
class Bicycle       extends Vehicle {}                        // never inherits hasEngine()

[new Motorcycle(), new Car(), new Bicycle()].forEach((v) => console.log(v.getNumberOfWheels()));
[new Motorcycle(), new Car()].forEach((v) => console.log(v.hasEngine()));
```

JavaScript has no compiler to stop `engineVehicles.push(new Bicycle())`. Use **TypeScript** (`const list: EngineVehicle[] = []`), or check with `instanceof EngineVehicle` where the list is built, not in every client loop.

#### L — React version (a custom component must be substitutable for the element it replaces)

```jsx
// BAD: PrimaryButton looks like a <button> but silently drops onClick, disabled, type and aria-*.
// Replacing <button> with it breaks forms and accessibility, which is an LSP violation for components.
function BadPrimaryButton({ label }) {
  return <button className="primary">{label}</button>;
}

// GOOD: honours the full <button> contract. It forwards every prop and the ref, and only ADDS styling.
const PrimaryButton = forwardRef(function PrimaryButton({ className = '', ...rest }, ref) {
  return <button ref={ref} type="button" className={`primary ${className}`} {...rest} />;
});

// Any place that used <button onClick={save} disabled={busy}>Save</button>
// can now use <PrimaryButton onClick={save} disabled={busy}>Save</PrimaryButton> safely.
```

### I — Interface Segregation Principle

> "A client should not be forced to implement methods it does not need."

#### I — Java version

```java
// BAD: a fat interface.
interface RestaurantEmployee {
    void washDishes();
    void serveCustomers();
    void cookFood();
}

class BadWaiter implements RestaurantEmployee {
    public void washDishes()     { /* not my job — forced to implement anyway */ }
    public void serveCustomers() { System.out.println("Serving customers"); }
    public void cookFood()       { /* not my job — forced to implement anyway */ }
}

// GOOD: small role interfaces.
interface WaiterInterface {
    void serveCustomers();
    void takeOrder();
}

interface ChefInterface {
    void cookFood();
    void decideMenu();
}

class Waiter implements WaiterInterface {
    public void serveCustomers() { System.out.println("Serving customers"); }
    public void takeOrder()      { System.out.println("Taking order"); }
}

class Chef implements ChefInterface {
    public void cookFood()   { System.out.println("Cooking food"); }
    public void decideMenu() { System.out.println("Deciding menu"); }
}
```

#### I — JavaScript version (small role "mixins" instead of one fat base class)

```js
// BAD: a fat base class forces Waiter to "implement" cooking and dish washing.
class RestaurantEmployee {
  washDishes()     { throw new Error('not implemented'); }
  serveCustomers() { throw new Error('not implemented'); }
  cookFood()       { throw new Error('not implemented'); }
}
class BadWaiter extends RestaurantEmployee {
  serveCustomers() { console.log('Serving customers'); }
  // washDishes() and cookFood() still exist on Waiter and throw at runtime
}

// GOOD: small roles, composed only where needed.
const canServe = { serveCustomers() { console.log(`${this.name} serving customers`); },
                   takeOrder()      { console.log(`${this.name} taking order`); } };
const canCook  = { cookFood()       { console.log(`${this.name} cooking food`); },
                   decideMenu()     { console.log(`${this.name} deciding menu`); } };

const createWaiter = (name) => Object.assign({ name }, canServe);
const createChef   = (name) => Object.assign({ name }, canCook);

createWaiter('Ravi').serveCustomers();     // Ravi serving customers
// createWaiter('Ravi').cookFood          // undefined: the waiter simply has no such method
```

In **TypeScript** you write it exactly like Java: `interface WaiterRole { serveCustomers(): void; takeOrder(): void }`, `interface ChefRole { ... }`, and `class Waiter implements WaiterRole`.

#### I — Node.js version (depend on the smallest module surface you need)

```js
// BAD: the report job receives the whole user repository and could call delete() by mistake.
// export async function monthlyReport(userRepository) { ... userRepository.deleteAll() ... }

// GOOD: pass only the capability the consumer needs (a "reader" role).
export async function monthlyReport({ findActiveUsers }) {
  const users = await findActiveUsers();
  return users.length;
}
// monthlyReport({ findActiveUsers: userRepository.findActiveUsers.bind(userRepository) });
```

#### I — React version (props should be the minimum the component needs)

```jsx
// BAD: Avatar depends on the whole User object (address, orders, settings...).
// It re-renders when any user field changes and cannot be reused for a Seller or a Team.
function BadUserAvatar({ user }) {
  return <img src={user.profile.imageUrl} alt={user.profile.fullName} />;
}

// GOOD: a small, specific props "interface".
function Avatar({ imageUrl, name, size = 40 }) {
  return <img src={imageUrl} alt={name} width={size} height={size} />;
}

// <Avatar imageUrl={user.profile.imageUrl} name={user.profile.fullName} />
// <Avatar imageUrl={seller.logo} name={seller.shopName} />      // now reusable
```

### D — Dependency Inversion Principle

> "Depend on interfaces (abstractions), not on concrete classes."

#### D — Java version

```java
interface Keyboard { String type(); }
interface Mouse    { String type(); }

class WiredKeyboard     implements Keyboard { public String type() { return "WiredKeyboard"; } }
class BluetoothKeyboard implements Keyboard { public String type() { return "BluetoothKeyboard"; } }
class WiredMouse        implements Mouse    { public String type() { return "WiredMouse"; } }
class BluetoothMouse    implements Mouse    { public String type() { return "BluetoothMouse"; } }

// BAD: the high-level class creates low-level concrete classes itself (tight coupling).
class BadMacBook {
    private final WiredKeyboard keyboard;
    private final WiredMouse mouse;

    BadMacBook() {
        this.keyboard = new WiredKeyboard();   // hard-coded, cannot switch to Bluetooth
        this.mouse = new WiredMouse();
    }
}

// GOOD: depends on abstractions; dependencies come in through the constructor
// (constructor injection = the DI technique used to achieve DIP).
class MacBook {
    private final Keyboard keyboard;
    private final Mouse mouse;

    MacBook(Keyboard keyboard, Mouse mouse) {
        this.keyboard = keyboard;
        this.mouse = mouse;
    }
}

// Usage:
//   new MacBook(new WiredKeyboard(), new WiredMouse());
//   new MacBook(new BluetoothKeyboard(), new BluetoothMouse());   // no change in MacBook
```

#### D — JavaScript version

```js
// BAD: MacBook creates its own concrete dependencies (tight coupling).
class WiredKeyboard  { type() { return 'WiredKeyboard'; } }
class WiredMouse     { type() { return 'WiredMouse'; } }
class BadMacBook {
  constructor() { this.keyboard = new WiredKeyboard(); this.mouse = new WiredMouse(); }
}

// GOOD: depend on "anything with type()" and receive it from outside (constructor injection).
class BluetoothKeyboard { type() { return 'BluetoothKeyboard'; } }
class BluetoothMouse    { type() { return 'BluetoothMouse'; } }

class MacBook {
  constructor(keyboard, mouse) { this.keyboard = keyboard; this.mouse = mouse; }
  describe() { return `MacBook using ${this.keyboard.type()} + ${this.mouse.type()}`; }
}

new MacBook(new WiredKeyboard(), new WiredMouse()).describe();
new MacBook(new BluetoothKeyboard(), new BluetoothMouse()).describe();   // no change in MacBook
```

#### D — Node.js version (inject repositories and clients so the service can be tested with fakes)

```js
// BAD: the service imports concrete modules directly; a unit test would hit the real DB and send real mail.
// import db from './mysql.js';  import mailer from './sendgrid.js';
// export async function registerUser(data) { await db.insert(...); await mailer.send(...); }

// GOOD: the service depends on abstractions passed in.
export class UserService {
  constructor({ userRepository, emailSender }) {
    this.userRepository = userRepository;
    this.emailSender = emailSender;
  }
  async register(email) {
    const user = await this.userRepository.create({ email });
    await this.emailSender.send(email, 'Welcome!');
    return user;
  }
}

// composition root (app.js): the only place that knows the concrete classes
// const userService = new UserService({ userRepository: new MySqlUserRepository(pool), emailSender: new SesEmailSender() });

// unit test: inject fakes, no DB or network needed
const sent = [];
const userService = new UserService({
  userRepository: { create: async (u) => ({ id: 1, ...u }) },
  emailSender:    { send: async (to, msg) => sent.push({ to, msg }) },
});
```

Frameworks: **NestJS** has a built-in IoC container (`@Injectable()` + constructor injection), the closest thing to Spring in Node. In Express, use manual DI as above or a library such as **awilix** or **inversify**.

#### D — React version (inject services through Context or props instead of calling fetch/axios inside components)

```jsx
// BAD: the component is tied to fetch and to the URL; it cannot be tested or reused with a mock API.
function BadUserList() {
  const [users, setUsers] = useState([]);
  useEffect(() => { fetch('/api/users').then((r) => r.json()).then(setUsers); }, []);
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}

// GOOD: the component depends on an abstraction ("something with getUsers()").
const ApiContext = createContext(null);

export const httpUserApi = { getUsers: () => fetch('/api/users').then((r) => r.json()) };

export function ApiProvider({ api, children }) {
  return <ApiContext.Provider value={api}>{children}</ApiContext.Provider>;
}

function useApi() {
  const api = useContext(ApiContext);
  if (!api) throw new Error('useApi must be used inside <ApiProvider>');
  return api;
}

export function UserList() {
  const api = useApi();
  const [users, setUsers] = useState([]);
  useEffect(() => { api.getUsers().then(setUsers); }, [api]);
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}

// App:  <ApiProvider api={httpUserApi}><UserList /></ApiProvider>
// Test: <ApiProvider api={{ getUsers: async () => [{ id: 1, name: 'Ravi' }] }}><UserList /></ApiProvider>
```

---

## Part 4 — Full Runnable Java Program

Copy this into a file named `SolidDesignPattern.java` and run it (JDK 8 or later, no external libraries):

```bash
javac SolidDesignPattern.java && java SolidDesignPattern
```

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class SolidDesignPattern {

    // ============================ S — SRP ============================
    static class Marker {
        String name;
        String color;
        int year;
        int price;

        Marker(String name, String color, int year, int price) {
            this.name = name;
            this.color = color;
            this.year = year;
            this.price = price;
        }
    }

    static class BadInvoice {
        private final Marker marker;
        private final int quantity;

        BadInvoice(Marker marker, int quantity) {
            this.marker = marker;
            this.quantity = quantity;
        }

        public int calculateTotal() {
            return marker.price * quantity;
        }

        public void printInvoice() {
            System.out.println("  [BAD] printing invoice inside Invoice class");
        }

        public void saveToDB() {
            System.out.println("  [BAD] saving to DB inside Invoice class");
        }
    }

    static class Invoice {
        private final Marker marker;
        private final int quantity;

        Invoice(Marker marker, int quantity) {
            this.marker = marker;
            this.quantity = quantity;
        }

        public int calculateTotal() {
            return marker.price * quantity;
        }
    }

    static class InvoicePrinter {
        private final Invoice invoice;

        InvoicePrinter(Invoice invoice) {
            this.invoice = invoice;
        }

        public void print() {
            System.out.println("  [GOOD] InvoicePrinter -> total = " + invoice.calculateTotal());
        }
    }

    // ============================ O — OCP ============================
    static class BadInvoiceDao {
        private final Invoice invoice;

        BadInvoiceDao(Invoice invoice) {
            this.invoice = invoice;
        }

        public void saveToDB() {
            System.out.println("  [BAD] saveToDB, total = " + invoice.calculateTotal());
        }

        public void saveToFile(String fileName) {
            System.out.println("  [BAD] saveToFile(" + fileName + ") added by editing the class");
        }
    }

    interface InvoiceDao {
        void save(Invoice invoice);
    }

    static class DatabaseInvoiceDao implements InvoiceDao {
        public void save(Invoice invoice) {
            System.out.println("  [GOOD] DatabaseInvoiceDao saved total = " + invoice.calculateTotal());
        }
    }

    static class FileInvoiceDao implements InvoiceDao {
        public void save(Invoice invoice) {
            System.out.println("  [GOOD] FileInvoiceDao saved total = " + invoice.calculateTotal());
        }
    }

    static class MongoInvoiceDao implements InvoiceDao {
        public void save(Invoice invoice) {
            System.out.println("  [GOOD] MongoInvoiceDao (new extension) saved total = " + invoice.calculateTotal());
        }
    }

    // ============================ L — LSP ============================
    interface Bike {
        void turnOnEngine();
        void accelerate();
    }

    static class BadMotorcycle implements Bike {
        boolean isEngineOn;
        int speed;

        public void turnOnEngine() {
            isEngineOn = true;
        }

        public void accelerate() {
            speed += 10;
        }
    }

    static class BadBicycle implements Bike {
        public void turnOnEngine() {
            throw new UnsupportedOperationException("Bicycle has no engine");
        }

        public void accelerate() {
            System.out.println("  pedalling faster");
        }
    }

    static class BadVehicle {
        public Integer getNumberOfWheels() {
            return 2;
        }

        public Boolean hasEngine() {
            return true;
        }
    }

    static class BadCar extends BadVehicle {
        public Integer getNumberOfWheels() {
            return 4;
        }
    }

    static class BadCycle extends BadVehicle {
        public Boolean hasEngine() {
            return null;
        }
    }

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
        public Integer getNumberOfWheels() {
            return 4;
        }
    }

    static class Bicycle extends Vehicle {
    }

    // ============================ I — ISP ============================
    interface RestaurantEmployee {
        void washDishes();
        void serveCustomers();
        void cookFood();
    }

    static class BadWaiter implements RestaurantEmployee {
        public void washDishes() {
        }

        public void serveCustomers() {
            System.out.println("  [BAD] Waiter serving customers");
        }

        public void cookFood() {
        }
    }

    interface WaiterInterface {
        void serveCustomers();
        void takeOrder();
    }

    interface ChefInterface {
        void cookFood();
        void decideMenu();
    }

    static class Waiter implements WaiterInterface {
        public void serveCustomers() {
            System.out.println("  [GOOD] Waiter serving customers");
        }

        public void takeOrder() {
            System.out.println("  [GOOD] Waiter taking order");
        }
    }

    static class Chef implements ChefInterface {
        public void cookFood() {
            System.out.println("  [GOOD] Chef cooking food");
        }

        public void decideMenu() {
            System.out.println("  [GOOD] Chef deciding menu");
        }
    }

    // ============================ D — DIP ============================
    interface Keyboard {
        String type();
    }

    interface Mouse {
        String type();
    }

    static class WiredKeyboard implements Keyboard {
        public String type() {
            return "WiredKeyboard";
        }
    }

    static class BluetoothKeyboard implements Keyboard {
        public String type() {
            return "BluetoothKeyboard";
        }
    }

    static class WiredMouse implements Mouse {
        public String type() {
            return "WiredMouse";
        }
    }

    static class BluetoothMouse implements Mouse {
        public String type() {
            return "BluetoothMouse";
        }
    }

    static class BadMacBook {
        private final WiredKeyboard keyboard;
        private final WiredMouse mouse;

        BadMacBook() {
            this.keyboard = new WiredKeyboard();
            this.mouse = new WiredMouse();
        }

        void describe() {
            System.out.println("  [BAD] MacBook stuck with " + keyboard.type() + " + " + mouse.type());
        }
    }

    static class MacBook {
        private final Keyboard keyboard;
        private final Mouse mouse;

        MacBook(Keyboard keyboard, Mouse mouse) {
            this.keyboard = keyboard;
            this.mouse = mouse;
        }

        void describe() {
            System.out.println("  [GOOD] MacBook using " + keyboard.type() + " + " + mouse.type());
        }
    }

    // ============================ DEMO ============================
    public static void main(String[] args) {
        Marker marker = new Marker("Camlin", "Blue", 2024, 50);

        System.out.println("=== S: Single Responsibility ===");
        BadInvoice badInvoice = new BadInvoice(marker, 3);
        badInvoice.printInvoice();
        badInvoice.saveToDB();
        Invoice invoice = new Invoice(marker, 3);
        new InvoicePrinter(invoice).print();

        System.out.println("\n=== O: Open/Closed ===");
        BadInvoiceDao badDao = new BadInvoiceDao(invoice);
        badDao.saveToDB();
        badDao.saveToFile("invoice.txt");
        List<InvoiceDao> daos = Arrays.<InvoiceDao>asList(
                new DatabaseInvoiceDao(), new FileInvoiceDao(), new MongoInvoiceDao());
        for (InvoiceDao dao : daos) {
            dao.save(invoice);
        }

        System.out.println("\n=== L: Liskov Substitution ===");
        List<Bike> bikes = Arrays.<Bike>asList(new BadMotorcycle(), new BadBicycle());
        for (Bike bike : bikes) {
            try {
                bike.turnOnEngine();
                System.out.println("  [BAD] " + bike.getClass().getSimpleName() + " engine on");
            } catch (UnsupportedOperationException e) {
                System.out.println("  [BAD] " + bike.getClass().getSimpleName()
                        + " broke the program: " + e.getMessage());
            }
        }

        List<BadVehicle> badVehicles = Arrays.asList(new BadVehicle(), new BadCar(), new BadCycle());
        for (BadVehicle v : badVehicles) {
            try {
                boolean engine = v.hasEngine();   // auto-unboxing null -> NPE
                System.out.println("  [BAD] " + v.getClass().getSimpleName() + " hasEngine = " + engine);
            } catch (NullPointerException e) {
                System.out.println("  [BAD] " + v.getClass().getSimpleName()
                        + " -> NullPointerException (LSP violated)");
            }
        }

        List<Vehicle> vehicles = new ArrayList<Vehicle>(
                Arrays.asList(new Motorcycle(), new Car(), new Bicycle()));
        for (Vehicle v : vehicles) {
            System.out.println("  [GOOD] " + v.getClass().getSimpleName()
                    + " wheels = " + v.getNumberOfWheels());
        }
        List<EngineVehicle> engineVehicles = Arrays.asList(new Motorcycle(), new Car());
        for (EngineVehicle v : engineVehicles) {
            System.out.println("  [GOOD] " + v.getClass().getSimpleName()
                    + " hasEngine = " + v.hasEngine());
        }

        System.out.println("\n=== I: Interface Segregation ===");
        new BadWaiter().serveCustomers();
        WaiterInterface waiter = new Waiter();
        waiter.serveCustomers();
        waiter.takeOrder();
        ChefInterface chef = new Chef();
        chef.cookFood();
        chef.decideMenu();

        System.out.println("\n=== D: Dependency Inversion ===");
        new BadMacBook().describe();
        new MacBook(new WiredKeyboard(), new WiredMouse()).describe();
        new MacBook(new BluetoothKeyboard(), new BluetoothMouse()).describe();
    }
}
```

### Expected output

```text
=== S: Single Responsibility ===
  [BAD] printing invoice inside Invoice class
  [BAD] saving to DB inside Invoice class
  [GOOD] InvoicePrinter -> total = 150

=== O: Open/Closed ===
  [BAD] saveToDB, total = 150
  [BAD] saveToFile(invoice.txt) added by editing the class
  [GOOD] DatabaseInvoiceDao saved total = 150
  [GOOD] FileInvoiceDao saved total = 150
  [GOOD] MongoInvoiceDao (new extension) saved total = 150

=== L: Liskov Substitution ===
  [BAD] BadMotorcycle engine on
  [BAD] BadBicycle broke the program: Bicycle has no engine
  [BAD] BadVehicle hasEngine = true
  [BAD] BadCar hasEngine = true
  [BAD] BadCycle -> NullPointerException (LSP violated)
  [GOOD] Motorcycle wheels = 2
  [GOOD] Car wheels = 4
  [GOOD] Bicycle wheels = 2
  [GOOD] Motorcycle hasEngine = true
  [GOOD] Car hasEngine = true

=== I: Interface Segregation ===
  [BAD] Waiter serving customers
  [GOOD] Waiter serving customers
  [GOOD] Waiter taking order
  [GOOD] Chef cooking food
  [GOOD] Chef deciding menu

=== D: Dependency Inversion ===
  [BAD] MacBook stuck with WiredKeyboard + WiredMouse
  [GOOD] MacBook using WiredKeyboard + WiredMouse
  [GOOD] MacBook using BluetoothKeyboard + BluetoothMouse
```

---

## Part 4B — Full Runnable JavaScript / Node Program

Copy this into a file named `solidDesignPattern.mjs` and run it (Node 18 or later, no dependencies). The `.mjs` extension enables ES modules and top-level `await`.

```bash
node solidDesignPattern.mjs
```

```js

// ============================ S — SRP ============================
class Marker {
  constructor(name, color, year, price) { Object.assign(this, { name, color, year, price }); }
}

class BadInvoice {
  constructor(marker, quantity) { this.marker = marker; this.quantity = quantity; }
  calculateTotal() { return this.marker.price * this.quantity; }
  printInvoice() { console.log('  [BAD] printing invoice inside Invoice class'); }
  saveToDB() { console.log('  [BAD] saving to DB inside Invoice class'); }
}

class Invoice {
  constructor(marker, quantity) { this.marker = marker; this.quantity = quantity; }
  calculateTotal() { return this.marker.price * this.quantity; }
}

class InvoicePrinter {
  constructor(invoice) { this.invoice = invoice; }
  print() { console.log(`  [GOOD] InvoicePrinter -> total = ${this.invoice.calculateTotal()}`); }
}

// ============================ O — OCP ============================
function badSaveInvoice(invoice, type) {
  if (type === 'DB') console.log(`  [BAD] saveToDB, total = ${invoice.calculateTotal()}`);
  else if (type === 'FILE') console.log('  [BAD] saveToFile added by editing the function');
}

class DatabaseInvoiceDao { save(inv) { console.log(`  [GOOD] DatabaseInvoiceDao saved total = ${inv.calculateTotal()}`); } }
class FileInvoiceDao { save(inv) { console.log(`  [GOOD] FileInvoiceDao saved total = ${inv.calculateTotal()}`); } }
class MongoInvoiceDao { save(inv) { console.log(`  [GOOD] MongoInvoiceDao (new extension) saved total = ${inv.calculateTotal()}`); } }

// ============================ L — LSP ============================
class BadVehicle { getNumberOfWheels() { return 2; } hasEngine() { return true; } }
class BadCar extends BadVehicle { getNumberOfWheels() { return 4; } }
class BadCycle extends BadVehicle { hasEngine() { return null; } }

class Vehicle { getNumberOfWheels() { return 2; } }
class EngineVehicle extends Vehicle { hasEngine() { return true; } }
class Motorcycle extends EngineVehicle {}
class Car extends EngineVehicle { getNumberOfWheels() { return 4; } }
class Bicycle extends Vehicle {}

// ============================ I — ISP ============================
class RestaurantEmployee {
  washDishes() { throw new Error('washDishes not implemented'); }
  serveCustomers() { throw new Error('serveCustomers not implemented'); }
  cookFood() { throw new Error('cookFood not implemented'); }
}
class BadWaiter extends RestaurantEmployee {
  serveCustomers() { console.log('  [BAD] Waiter serving customers'); }
}

const canServe = {
  serveCustomers() { console.log(`  [GOOD] ${this.name} serving customers`); },
  takeOrder() { console.log(`  [GOOD] ${this.name} taking order`); },
};
const canCook = {
  cookFood() { console.log(`  [GOOD] ${this.name} cooking food`); },
  decideMenu() { console.log(`  [GOOD] ${this.name} deciding menu`); },
};
const createWaiter = (name) => Object.assign({ name }, canServe);
const createChef = (name) => Object.assign({ name }, canCook);

// ============================ D — DIP ============================
class WiredKeyboard { type() { return 'WiredKeyboard'; } }
class BluetoothKeyboard { type() { return 'BluetoothKeyboard'; } }
class WiredMouse { type() { return 'WiredMouse'; } }
class BluetoothMouse { type() { return 'BluetoothMouse'; } }

class BadMacBook {
  constructor() { this.keyboard = new WiredKeyboard(); this.mouse = new WiredMouse(); }
  describe() { console.log(`  [BAD] MacBook stuck with ${this.keyboard.type()} + ${this.mouse.type()}`); }
}
class MacBook {
  constructor(keyboard, mouse) { this.keyboard = keyboard; this.mouse = mouse; }
  describe() { console.log(`  [GOOD] MacBook using ${this.keyboard.type()} + ${this.mouse.type()}`); }
}

class UserService {
  constructor({ userRepository, emailSender }) { this.userRepository = userRepository; this.emailSender = emailSender; }
  async register(email) {
    const user = await this.userRepository.create({ email });
    await this.emailSender.send(email, 'Welcome!');
    return user;
  }
}

// ============================ DEMO ============================
const marker = new Marker('Camlin', 'Blue', 2024, 50);

console.log('=== S: Single Responsibility ===');
const badInvoice = new BadInvoice(marker, 3);
badInvoice.printInvoice();
badInvoice.saveToDB();
const invoice = new Invoice(marker, 3);
new InvoicePrinter(invoice).print();

console.log('\n=== O: Open/Closed ===');
badSaveInvoice(invoice, 'DB');
badSaveInvoice(invoice, 'FILE');
[new DatabaseInvoiceDao(), new FileInvoiceDao(), new MongoInvoiceDao()].forEach((dao) => dao.save(invoice));

console.log('\n=== L: Liskov Substitution ===');
for (const v of [new BadVehicle(), new BadCar(), new BadCycle()]) {
  try {
    console.log(`  [BAD] ${v.constructor.name} hasEngine = ${v.hasEngine().toString()}`);
  } catch (e) {
    console.log(`  [BAD] ${v.constructor.name} -> ${e.constructor.name} (LSP violated)`);
  }
}
[new Motorcycle(), new Car(), new Bicycle()].forEach((v) =>
  console.log(`  [GOOD] ${v.constructor.name} wheels = ${v.getNumberOfWheels()}`));
[new Motorcycle(), new Car()].forEach((v) =>
  console.log(`  [GOOD] ${v.constructor.name} hasEngine = ${v.hasEngine()}`));

console.log('\n=== I: Interface Segregation ===');
const badWaiter = new BadWaiter();
badWaiter.serveCustomers();
try {
  badWaiter.cookFood();
} catch (e) {
  console.log(`  [BAD] Waiter still has cookFood() -> ${e.message}`);
}
const waiter = createWaiter('Ravi');
waiter.serveCustomers();
waiter.takeOrder();
console.log(`  [GOOD] waiter.cookFood is ${typeof waiter.cookFood}`);
const chef = createChef('Meena');
chef.cookFood();
chef.decideMenu();

console.log('\n=== D: Dependency Inversion ===');
new BadMacBook().describe();
new MacBook(new WiredKeyboard(), new WiredMouse()).describe();
new MacBook(new BluetoothKeyboard(), new BluetoothMouse()).describe();

const sent = [];
const userService = new UserService({
  userRepository: { create: async (u) => ({ id: 1, ...u }) },
  emailSender: { send: async (to, msg) => sent.push({ to, msg }) },
});
const user = await userService.register('ravi@example.com');
console.log(`  [GOOD] UserService with fakes -> user id ${user.id}, emails sent = ${sent.length}`);
```

### Expected output

```text
=== S: Single Responsibility ===
  [BAD] printing invoice inside Invoice class
  [BAD] saving to DB inside Invoice class
  [GOOD] InvoicePrinter -> total = 150

=== O: Open/Closed ===
  [BAD] saveToDB, total = 150
  [BAD] saveToFile added by editing the function
  [GOOD] DatabaseInvoiceDao saved total = 150
  [GOOD] FileInvoiceDao saved total = 150
  [GOOD] MongoInvoiceDao (new extension) saved total = 150

=== L: Liskov Substitution ===
  [BAD] BadVehicle hasEngine = true
  [BAD] BadCar hasEngine = true
  [BAD] BadCycle -> TypeError (LSP violated)
  [GOOD] Motorcycle wheels = 2
  [GOOD] Car wheels = 4
  [GOOD] Bicycle wheels = 2
  [GOOD] Motorcycle hasEngine = true
  [GOOD] Car hasEngine = true

=== I: Interface Segregation ===
  [BAD] Waiter serving customers
  [BAD] Waiter still has cookFood() -> cookFood not implemented
  [GOOD] Ravi serving customers
  [GOOD] Ravi taking order
  [GOOD] waiter.cookFood is undefined
  [GOOD] Meena cooking food
  [GOOD] Meena deciding menu

=== D: Dependency Inversion ===
  [BAD] MacBook stuck with WiredKeyboard + WiredMouse
  [GOOD] MacBook using WiredKeyboard + WiredMouse
  [GOOD] MacBook using BluetoothKeyboard + BluetoothMouse
  [GOOD] UserService with fakes -> user id 1, emails sent = 1
```

---

## Part 5 — 10 SDE-2 Level Interview Questions (with model answers)

### Q1. SRP says "one reason to change". How do you decide what "one reason" is in a real service? Is a class with 10 methods automatically an SRP violation?
No. SRP counts reasons to change, not methods. Robert C. Martin defines a reason as an **actor** (a stakeholder group such as finance, operations or the DBA team). If two different actors can ask for changes in the same class, split it. A class with 10 cohesive methods (for example all about pricing rules) is fine. Over-splitting into one-method classes is also bad because it scatters logic and makes the code harder to read.

### Q2. How is OCP achieved in practice? Does OCP mean you never modify a class?
OCP is achieved through **abstraction plus polymorphism**: an interface, several implementations, and selection through a factory, a `Map<String, Strategy>`, or Spring's injection of `List<Strategy>`. OCP does not mean "never modify": bug fixes are modifications, and we only design extension points where change is likely (the **"protected variation"** idea). Adding a new `PaymentGateway` class without touching `PaymentService` is the textbook example.

### Q3. Your PaymentService has a `switch` on paymentType (UPI, CARD, WALLET). Refactor it for OCP. What design pattern did you use?
Create a `PaymentStrategy` interface with `pay()` and `type()`. Each type becomes a class. A registry (`Map<PaymentType, PaymentStrategy>`, filled by Spring with all beans) chooses the strategy. Adding NetBanking means adding one class. This is the **Strategy Pattern** (plus a Factory or registry for selection).

```java
interface PaymentStrategy {
    PaymentType type();
    void pay(double amount);
}

class PaymentService {
    private final Map<PaymentType, PaymentStrategy> strategies = new EnumMap<>(PaymentType.class);

    PaymentService(List<PaymentStrategy> all) {          // Spring injects every implementation
        for (PaymentStrategy s : all) strategies.put(s.type(), s);
    }

    void pay(PaymentType type, double amount) {
        strategies.get(type).pay(amount);                // no switch, no edit for new types
    }
}
```

### Q4. Explain the Rectangle–Square problem. Why is Square-extends-Rectangle an LSP violation even though "a square is a rectangle" in mathematics?
Rectangle's contract says `setWidth()` changes only the width. Square must keep width == height, so `setWidth()` also changes the height. Client code such as `r.setWidth(5); r.setHeight(4); assert r.area() == 20` fails for a Square. The IS-A test must be about **behaviour** (the contract), not about real-world taxonomy. Fix: make both immutable, or give them a common `Shape` interface with `area()` and no inheritance between them.

### Q5. What are the precondition, postcondition and invariant rules of LSP? Give an example of each violation.
- **Preconditions cannot be strengthened:** the parent accepts any amount > 0, but the child throws for amount > 1000.
- **Postconditions cannot be weakened:** the parent never returns `null`, but the child returns `null` (exactly the video's `hasEngine()` bug).
- **Invariants must be preserved:** a `BankAccount` balance never goes negative, but an `OverdraftAccount` child allows a negative balance through the same API.
- The child must also not throw new checked exceptions that the parent did not declare (Java enforces this rule at compile time).

### Q6. Is throwing `UnsupportedOperationException` in an overridden method always an LSP violation? What about `Collections.unmodifiableList()`?
It is a violation of the `List` contract for clients that expect to mutate the list. The JDK documents `add()` as an **"optional operation"**, so the contract itself allows it; this is a design compromise the Java team made to avoid an explosion of interfaces. In your own code, prefer separate interfaces (`ReadOnlyRepository` and `WritableRepository`), which is ISP solving an LSP problem.

### Q7. How are ISP and SRP different? Can a class follow SRP and still violate ISP?
SRP is about **classes** (one reason to change). ISP is about **interfaces from the client's point of view** (no client should be forced to depend on methods it does not use). Yes: a `UserRepository` class can have one responsibility (persisting users) and still expose a fat interface where a read-only reporting client is forced to depend on `delete()` and `bulkImport()`. Splitting it into `UserReader` and `UserWriter` fixes ISP without changing the class.

### Q8. What is the difference between DIP, DI and IoC? How does Spring implement them?
DIP is the **principle** (depend on abstractions). DI is the **technique** (pass dependencies from outside, through the constructor, setter or field). IoC is the **concept** (the framework controls object creation and the lifecycle). Spring's `ApplicationContext` is the IoC container: it scans `@Component`/`@Service` beans, resolves interface-typed dependencies, and injects them, using `@Qualifier` or `@Primary` when there are multiple implementations.

### Q9. Why is constructor injection preferred over field injection (`@Autowired` on a field)?
Constructor injection:
- makes the dependencies `final` (immutable),
- makes them mandatory (the object cannot exist half-built),
- makes unit tests easy (pass a mock with `new`),
- makes circular dependencies fail fast at startup,
- makes a long constructor a visible signal of an SRP violation.

Field injection hides dependencies and needs reflection or Spring to test.

### Q10. Design a NotificationService (Email, SMS, Push, and WhatsApp later) and show where each SOLID principle is applied.
- **SRP:** `NotificationService` only orchestrates; `TemplateRenderer` renders messages; `NotificationRepository` stores the audit log.
- **OCP:** a `NotificationChannel` interface with `send()`; adding WhatsApp means a new class.
- **LSP:** every channel honours the same contract (it returns a `DeliveryResult` and never returns `null` or throws for "not supported").
- **ISP:** a separate `RetryableChannel` interface for channels that support retry, and a `TrackableChannel` interface for delivery receipts, so SMS is not forced to implement read receipts.
- **DIP:** `NotificationService` receives `List<NotificationChannel>` through the constructor (from Spring), never `new EmailSender()`.
- **Follow-ups to mention:** Strategy Pattern (channels) and Observer Pattern (event-driven triggers).

---

## Part 6 — Quick Revision Table

| Letter | Principle | One-line definition | Video example | Smell (how to spot a violation) |
|---|---|---|---|---|
| S | Single Responsibility | A class should have only one reason to change. | Invoice → Invoice + InvoiceDao + InvoicePrinter | God class, many unrelated imports |
| O | Open/Closed | Open for extension, closed for modification. | InvoiceDao → DatabaseInvoiceDao, FileInvoiceDao | `if/else` or `switch` on type |
| L | Liskov Substitution | A subtype must be replaceable for its parent without breaking behaviour. | Vehicle → EngineVehicle → Motorcycle/Car; Bicycle → Vehicle | Child throws, returns `null`, or does nothing |
| I | Interface Segregation | Clients should not implement methods they do not need. | RestaurantEmployee → WaiterInterface + ChefInterface | Empty method bodies in implementations |
| D | Dependency Inversion | Depend on abstractions, not on concrete classes. | MacBook(Keyboard, Mouse) | `new ConcreteClass()` inside business logic |
