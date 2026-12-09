# Proxy Design Pattern — Complete Notes (UML, Java, JavaScript/Node, React, interview Q&A)

**Related notes:** [StrategyDesignPattern](../StrategyDesignPattern/UML-and-Design-Notes.md), [AdapterDesignPattern](../AdapterDesignPattern/UML-and-Design-Notes.md), [ObserverPattern](../ObserverPattern/UML-and-Design-Notes.md)

> This one file holds all the notes for this folder. The example is a **protection proxy**: `EmployeeDaoProxy` (the proxy) checks the caller's role before it forwards a call to `EmployeeDaoImpl` (the real DAO).

---

## Table of Contents

1. [What Problem Are We Solving?](#part-1--what-problem-are-we-solving)
2. [What Happens Without a Proxy?](#part-2--what-happens-without-a-proxy)
3. [UML Class Diagram](#part-3--uml-class-diagram)
4. [IS-A and HAS-A Relationships in This Design](#part-4--is-a-and-has-a-relationships-in-this-design)
5. [Why Does Each Class Exist?](#part-5--why-does-each-class-exist)
6. [What Does This Method Signature Mean?](#part-6--what-does-this-method-signature-mean)
7. [Object Creation and Call Flow](#part-7--object-creation-and-call-flow)
8. [Project Structure and How to Run (Java, Node, React)](#part-8--project-structure-and-how-to-run-java-node-react)
9. [Read the Java Code in This Order](#part-9--read-the-java-code-in-this-order)
10. [Important Learning Point (interface-typed reference)](#part-10--important-learning-point-interface-typed-reference)
11. [Important Production Note](#part-11--important-production-note)
12. [JavaScript / Node Version](#part-12--javascript--node-version)
13. [React Version](#part-13--react-version)
14. [Interview-Ready Notes](#part-14--interview-ready-notes)
15. [Quick Interview Questions (with answers)](#part-15--quick-interview-questions-with-answers)
16. [10 SDE-2 Level Interview Questions (design + Java, with model answers)](#part-16--10-sde-2-level-interview-questions-design--java-with-model-answers)
17. [5 Interview Questions for JavaScript / Node / React (with model answers)](#part-17--5-interview-questions-for-javascript--node--react-with-model-answers)
18. [Quick Revision](#part-18--quick-revision)

---

## Part 1 — What Problem Are We Solving?

The client wants to use employee data operations (`create`, `delete`, `get`).
But we want to check permission before allowing some operations.

Without a proxy, client code could call the real DAO directly. Every caller
would need to remember to perform authorization correctly. That is easy to
forget and spreads access-control logic across the application.

With a proxy, the client calls the proxy. The proxy checks permission and then
forwards allowed calls to the real DAO. 

---

## Part 2 — What Happens Without a Proxy?

The client could call `EmployeeDaoImpl` directly. The real DAO in this demo does
not check the role, so the authorization rule would be bypassed if the client
had direct access to it.

The proxy creates one controlled entry point:
1. Client calls proxy.
2. Proxy validates permission.
3. If denied, proxy throws an exception and stops.
4. If allowed, proxy delegates to the real object.
5. Real object performs the operation.

---

## Part 3 — UML Class Diagram

```mermaid
classDiagram
    direction LR

    class EmployeeDao {
        <<interface>>
        +create(client: String, obj: EmployeeDo) void
        +delete(client: String, employeeId: int) void
        +get(client: String, employeeId: int) EmployeeDo
    }

    class EmployeeDaoImpl {
        -employees: Map~Integer, EmployeeDo~
        +create(client: String, obj: EmployeeDo) void
        +delete(client: String, employeeId: int) void
        +get(client: String, employeeId: int) EmployeeDo
    }

    class EmployeeDaoProxy {
        -employeeDaoObj: EmployeeDao
        +EmployeeDaoProxy(realDao: EmployeeDao)
        +create(client: String, obj: EmployeeDo) void
        +delete(client: String, employeeId: int) void
        +get(client: String, employeeId: int) EmployeeDo
    }

    class EmployeeDo {
        -id: int
        -name: String
        +EmployeeDo(id: int, name: String)
        +getId() int
        +getName() String
        +toString() String
    }

    class ProxyDesignPattern {
        +main(args: String[]) void
    }

    EmployeeDao <|.. EmployeeDaoImpl : implements / IS-A
    EmployeeDao <|.. EmployeeDaoProxy : implements / IS-A
    EmployeeDaoProxy --> EmployeeDao : HAS-A reference\n(delegates to real DAO)
    EmployeeDaoImpl --> EmployeeDo : stores / uses employee data
    EmployeeDao ..> EmployeeDo : method parameter / return type
    ProxyDesignPattern ..> EmployeeDao : uses interface
    ProxyDesignPattern ..> EmployeeDaoProxy : creates proxy
    ProxyDesignPattern ..> EmployeeDaoImpl : creates real object
```

**UML arrow key**

- `--|>` / hollow triangle: generalization or inheritance (`extends`).
- `..|>` / hollow triangle with dashed line: realization (`implements` an interface).
- `-->`: association / HAS-A reference in this example.
- `..>`: dependency / uses temporarily (for example, method parameter or local variable).

---

## Part 4 — IS-A and HAS-A Relationships in This Design

| From | To | Relationship | Why? | Java evidence |
|---|---|---|---|---|
| `EmployeeDaoImpl` | `EmployeeDao` | IS-A (realization) | The implementation promises to provide every method in the interface. | `implements EmployeeDao` |
| `EmployeeDaoProxy` | `EmployeeDao` | IS-A (realization) | The proxy can be used anywhere an `EmployeeDao` is expected. | `implements EmployeeDao` |
| `EmployeeDaoProxy` | real `EmployeeDao` object | HAS-A (association) | The proxy keeps a reference to the real object and delegates allowed calls to it. | `private final EmployeeDao employeeDaoObj;` |
| `EmployeeDaoImpl` | `EmployeeDo` | HAS-A-like stored association | The in-memory map stores employee data objects. | `Map<Integer, EmployeeDo>` |
| `EmployeeDao` | `EmployeeDo` | Uses / dependency | The interface mentions `EmployeeDo` in method parameters and return types. | `create(..., EmployeeDo obj)`, `get(...)` |
| `ProxyDesignPattern` | DAO objects | Uses / dependency | The main method creates and uses the objects; it does not keep them as long-lived fields. | local variables in `main` |

**Important distinction:** A field/reference gives a structural association. A method
parameter or local variable is usually described as a dependency (uses-a), not a
long-lived HAS-A field relationship. Composition and aggregation are stronger
forms of ownership/lifecycle relationships; this example does not need to claim
that the proxy owns the real DAO's lifecycle.

---

## Part 5 — Why Does Each Class Exist?

### `EmployeeDao` — Subject (interface)
- Defines the operations the client is allowed to call.
- Keeps the client independent from the concrete database implementation.
- Gives both the proxy and the real object the same public contract.
- If you add another implementation later, client code can still use the interface.

### `EmployeeDaoImpl` — RealSubject
- Performs the actual work.
- This demo uses a `HashMap` as an in-memory database so the example runs without
  installing MySQL or configuring a database.
- In a production application, this class could use a repository, JDBC, JPA, etc.

### `EmployeeDaoProxy` — Proxy
- Implements the same `EmployeeDao` interface.
- Holds a reference to the real DAO.
- Checks authorization before forwarding a call.
- Can reject a request without invoking the real object.
- Other proxy use cases include lazy loading, caching, logging, rate limiting,
  remote calls, and auditing.

### `EmployeeDo` — Data object / DTO
- Holds the employee information: `id` and `name`.
- It is not the proxy and it does not perform database operations.
- It transports data between the caller and DAO methods.

### `ProxyDesignPattern` — Client / demo runner
- Contains `main`, which Java executes first.
- Creates the real DAO and proxy.
- Calls methods through the `EmployeeDao` interface.
- Demonstrates that the client can use the proxy without directly calling the real DAO.

---

## Part 6 — What Does This Method Signature Mean?

```java
void create(String client, EmployeeDo obj) throws Exception;
```

Read it from left to right:

- `void`: this method does not return a value.
- `create`: method name; its purpose is to create/save an employee.
- `String`: the type of the first input parameter.
- `client`: the variable name for the first input. In this teaching example it
  contains `"ADMIN"` or `"USER"` so the proxy knows which role to check.
- `EmployeeDo`: the type/class of the second input parameter.
- `obj`: the variable name for the employee data object being passed in.
  For example, it may refer to `new EmployeeDo(101, "Aarav")`.
- `throws Exception`: the method declaration warns callers that the operation
  may fail and that callers must handle or declare the exception.

A parameter is an input supplied when the method is called. For example:

```java
EmployeeDo employee = new EmployeeDo(101, "Aarav");
employeeDao.create("ADMIN", employee);
```

Here `"ADMIN"` is passed into `client`, and the `employee` object is passed into
`obj`. The method does not create the `EmployeeDo` object; the caller created it.

**Production security note:** In a real application, do not accept `"ADMIN"` from
a request body and trust it. A user could change it to `"ADMIN"`. Read the
authenticated identity and authorities from a trusted authentication/security
context on the server.

---

## Part 7 — Object Creation and Call Flow

```mermaid
sequenceDiagram
    actor Client
    participant Proxy as EmployeeDaoProxy
    participant Real as EmployeeDaoImpl

    Client->>Real: new EmployeeDaoImpl()
    Client->>Proxy: new EmployeeDaoProxy(realDao)
    Note over Proxy,Real: Proxy stores a reference to the real DAO

    Client->>Proxy: create("ADMIN", employee)
    Proxy->>Proxy: Check role
    Proxy->>Real: create("ADMIN", employee)
    Real-->>Proxy: Created
    Proxy-->>Client: Return from method

    Client->>Proxy: delete("USER", 101)
    Proxy->>Proxy: Check role
    Proxy-->>Client: Access denied (real DAO not called)

    Client->>Proxy: get("USER", 101)
    Proxy->>Proxy: Check role
    Proxy->>Real: get("USER", 101)
    Real-->>Proxy: EmployeeDo
    Proxy-->>Client: EmployeeDo
```

---

## Part 8 — Project Structure and How to Run (Java, Node, React)

```text
ProxyDesignPattern/
├── UML-and-Design-Notes.md                ← this file (all the notes for this pattern)
│
├── java/                                  ← Java version (JDK 8 or later, no libraries, no database)
│   ├── ProxyDesignPattern.java            ← Client / entry point (main method)
│   ├── Subject/                           ← package ProxyDesignPattern.java.Subject
│   │   └── EmployeeDao.java               ← Subject (interface)
│   ├── RealSubject/                       ← package ProxyDesignPattern.java.RealSubject
│   │   └── EmployeeDaoImpl.java           ← RealSubject (an in-memory HashMap as the database)
│   ├── Proxy/                             ← package ProxyDesignPattern.java.Proxy
│   │   └── EmployeeDaoProxy.java          ← Proxy (protection proxy: role check, then delegate)
│   └── Model/                             ← package ProxyDesignPattern.java.Model
│       └── EmployeeDo.java                ← Data object / DTO
│
├── javascript-node/                       ← JavaScript (ES modules) + Node.js
│   ├── package.json
│   └── src/
│       ├── index.js                       ← Client (npm start)
│       ├── subject/EmployeeDao.js         ← Subject (abstract base class, async methods)
│       ├── realSubject/EmployeeDaoImpl.js ← RealSubject (a Map as the database)
│       ├── model/EmployeeDo.js            ← Data object (frozen)
│       ├── proxy/
│       │   ├── EmployeeDaoProxy.js        ← protection proxy (the video's example)
│       │   ├── CachingEmployeeDaoProxy.js ← (extra) caching proxy with invalidation
│       │   └── LazyReportProxy.js         ← (extra) virtual proxy (lazy loading)
│       └── es6Proxy/es6ProxyDemo.js       ← (extra) JavaScript's built-in Proxy + Reflect (npm run es6)
│
└── react/                                 ← React 18 + Vite
    ├── package.json, vite.config.js, index.html
    └── src/
        ├── App.jsx                        ← builds the chain: protection proxy → caching proxy → real API
        ├── api/employeeApi.js             ← RealSubject (a slow, made-up API)
        ├── proxies/                       ← protectionProxy.js, cachingProxy.js
        └── components/                    ← EmployeePanel (client), RequireRole (UI guard)
```

### Run the Java version (JDK 8 or later)

The package names start at `DesignPattern/` (for example `ProxyDesignPattern.java.Proxy`), so compile from there:

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern && javac -d /tmp/proxy $(find ProxyDesignPattern/java -name "*.java") && java -cp /tmp/proxy ProxyDesignPattern.java.ProxyDesignPattern
```

Expected output:

```text
REAL DAO: Employee created: EmployeeDo{id=101, name='Aarav'}
REAL DAO: Employee fetched with id: 101
CLIENT: Fetched employee = EmployeeDo{id=101, name='Aarav'}
CLIENT: Access denied: only ADMIN can delete employees.
REAL DAO: Employee deleted with id: 101
CLIENT: Proxy demonstration completed.
```

### Run the JavaScript / Node version (Node 18 or later, no dependencies)

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/ProxyDesignPattern/javascript-node && npm start
```

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/ProxyDesignPattern/javascript-node && npm run es6
```

Expected output of `npm start` (first part):

```text
=== Protection proxy (the video's example) ===
REAL DAO: Employee created: EmployeeDo{id=101, name='Aarav'}
REAL DAO: Employee fetched with id: 101
CLIENT: Fetched employee = EmployeeDo{id=101, name='Aarav'}
CLIENT: Access denied: USER cannot delete employees.
REAL DAO: Employee deleted with id: 101

=== (extra) Caching proxy ===
...
3 get() calls -> 1 DB call, 2 cache hits
```

### Run the React version

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/ProxyDesignPattern/react && npm install && npm run dev
```

Then open the URL that Vite prints (usually http://localhost:5173).

---

## Part 9 — Read the Java Code in This Order

1. [`java/Model/EmployeeDo.java`](java/Model/EmployeeDo.java) — understand the employee data object.
2. [`java/Subject/EmployeeDao.java`](java/Subject/EmployeeDao.java) — understand the common interface (the contract).
3. [`java/RealSubject/EmployeeDaoImpl.java`](java/RealSubject/EmployeeDaoImpl.java) — understand the real implementation of the operations. Its "Extra Notes" at the end explain upcasting and runtime polymorphism.
4. [`java/Proxy/EmployeeDaoProxy.java`](java/Proxy/EmployeeDaoProxy.java) — understand the access check and the delegation. Its comments answer "Why do you inject an interface instead of its implementation?" (DIP, loose coupling, DI).
5. [`java/ProxyDesignPattern.java`](java/ProxyDesignPattern.java) — understand object creation and the execution flow.
6. Then come back to this file for the interview questions (all with model answers) and the quick revision table.

---

## Part 10 — Important Learning Point (interface-typed reference)

The client uses this interface-typed reference:

```java
EmployeeDao employeeDao = new EmployeeDaoProxy(realDao);
```

The variable's declared type is the interface (`EmployeeDao`), while the actual
object created is `EmployeeDaoProxy`. At runtime, Java executes the proxy's
overridden method. The proxy then delegates to the real implementation only
when the permission check passes.

---

## Part 11 — Important Production Note

This project uses `"ADMIN"` and `"USER"` strings only to make the pattern easy
to understand. Never trust a role supplied directly by an untrusted client.
In production, obtain the authenticated user's roles from a trusted server-side
security context and enforce authorization at the appropriate application layer.

---

## Part 12 — JavaScript / Node Version

### 1. Class-based (a direct translation of the Java design)

```js
// proxy/EmployeeDaoProxy.js — IS-A EmployeeDao, HAS-A real EmployeeDao
export class EmployeeDaoProxy extends EmployeeDao {
  #realDao;                                          // private field: callers cannot skip the proxy through it
  constructor(realDao) { super(); this.#realDao = realDao; }

  #requireRole(client, allowed, action) {
    if (!allowed.includes(String(client).toUpperCase())) {
      throw new AccessDeniedError(`Access denied: ${client} cannot ${action}.`);
    }
  }

  async delete(client, employeeId) {
    this.#requireRole(client, ['ADMIN'], 'delete employees');   // check first
    return this.#realDao.delete(client, employeeId);            // then delegate
  }
}
```

- The methods are `async`, because a real DAO talks to a database. The proxy keeps the same async contract as the real object (LSP).
- `AccessDeniedError` (a custom error class) lets the client catch only access errors with `instanceof`, not every error.

### 2. (extra) Caching proxy with invalidation

```js
// proxy/CachingEmployeeDaoProxy.js
get(client, employeeId) {
  if (this.#cache.has(employeeId)) { this.hits++; return this.#cache.get(employeeId); }
  const pending = this.#realDao.get(client, employeeId).catch((err) => { this.#cache.delete(employeeId); throw err; });
  this.#cache.set(employeeId, pending);   // cache the PROMISE: parallel calls share one DB call
  return pending;
}
async delete(client, employeeId) {
  this.#cache.delete(employeeId);         // invalidate, so a deleted employee is never served
  return this.#realDao.delete(client, employeeId);
}
```

Proxies can be **stacked**, because each one has the same interface: `new EmployeeDaoProxy(new CachingEmployeeDaoProxy(realDao))` checks the role, then checks the cache, then calls the database.

### 3. (extra) Virtual proxy (lazy loading)

```js
// proxy/LazyReportProxy.js
render() {
  this.#real ??= new HeavyReport(this.#name);   // the heavy object is created on the first call only
  return this.#real.render();
}
```

### 4. (extra) JavaScript's built-in `Proxy` object

```js
// es6Proxy/es6ProxyDemo.js
const guardedEmployee = new Proxy(employee, {
  set(target, prop, value, receiver) {
    if (prop === 'id') throw new TypeError('id is read-only');
    return Reflect.set(target, prop, value, receiver);   // Reflect = do the default operation
  },
  get(target, prop, receiver) {
    if (prop === 'salary') return '***hidden***';
    return Reflect.get(target, prop, receiver);
  },
});
```

`new Proxy(target, handler)` intercepts operations on an object through **traps** (`get`, `set`, `has`, `deleteProperty`, `apply`, `construct`). The demo also shows a logging proxy around every method of an API object, and a tiny `reactive()` function that re-renders on `set`, which is how Vue 3 and MobX track changes.

---

## Part 13 — React Version

### 1. Protection proxy and caching proxy around an API object

```js
// proxies/protectionProxy.js — same interface as employeeApi, checks the role first
export function createProtectionProxy(api) {
  return {
    async get(role, id) { if (!permissions.get.includes(role)) throw new Error(`Access denied: ${role} cannot read`); return api.get(role, id); },
    async remove(role, id) { if (!permissions.remove.includes(role)) throw new Error(`Access denied: ${role} cannot delete`); return api.remove(role, id); },
  };
}

// App.jsx — built ONCE, outside the component, so the cache survives re-renders
const caching = createCachingProxy(employeeApi);
const api = createProtectionProxy(caching);   // protection proxy -> caching proxy -> real API
```

`EmployeePanel` (the client component) calls `api.get(role, id)` and never knows which proxies are in the chain. Clicking "Get" twice shows the second answer coming from the cache in about 0 ms, and the counter of real API calls does not increase.

### 2. A protection proxy for UI (route guard)

```jsx
// components/RequireRole.jsx
export function RequireRole({ role, allowed, children, fallback = null }) {
  return allowed.includes(role) ? children : fallback;
}

<RequireRole role={role} allowed={['ADMIN']} fallback={<p>Hidden for {role}</p>}>
  <AdminTools />
</RequireRole>
```

**Important:** a check in the browser only improves the user experience. Anyone can change the role in the browser's developer tools, so the **server must check permissions again** on every request.

---

## Part 14 — Interview-Ready Notes

- Pattern category: **Structural Design Pattern**.
- Main intent: provide a substitute/surrogate that controls access to another object.
- Participants: Subject (`EmployeeDao`), RealSubject (`EmployeeDaoImpl`),
  Proxy (`EmployeeDaoProxy`), Client (`ProxyDesignPattern`).
- Key rule: Proxy and RealSubject expose the same interface.
- Key relationship: Proxy IS-A `EmployeeDao` and HAS-A reference to a real `EmployeeDao`.
- Proxy is useful when you need access control, lazy initialization, caching,
  remote access, logging, monitoring, or rate limiting.
- Proxy is not automatically a security boundary if callers can bypass it and
  directly access the real object. Enforce security at the appropriate trusted
  application boundary too.
- Proxy vs Decorator: their structures can look similar. Proxy's primary intent
  is access/control/indirection; Decorator's primary intent is adding behavior.
- Do not confuse a Java interface implementation (`implements`) with a field
  reference. `implements` is realization (IS-A); a field holding another
  object is association (HAS-A).

---

## Part 15 — Quick Interview Questions (with answers)

1. Why does `EmployeeDaoProxy` implement `EmployeeDao`?
   - `EmployeeDaoProxy` (the proxy) implements `EmployeeDao` (the Subject interface) so that it can be substituted anywhere the real DAO is expected, which is the Liskov Substitution Principle in action. The client (`ProxyDesignPattern`) holds an `EmployeeDao` reference and never needs to know whether it is talking to the proxy or to `EmployeeDaoImpl` (the real object that the proxy protects). Because of this, we can add, remove or swap the proxy without changing a single line of client code.
2. Why does the proxy keep `EmployeeDao employeeDaoObj`?
   - The field `employeeDaoObj` (the HAS-A reference from the proxy to the real DAO) is what allows the proxy to delegate allowed operations to the real object. A proxy does not do the real work itself; it only decides whether, when and how to forward the call. The field is typed as the interface rather than as `EmployeeDaoImpl` because of the Dependency Inversion Principle, which also allows proxies to be stacked (for example, a logging proxy wrapping a security proxy wrapping the real DAO).
3. Does the real DAO run when USER tries to delete?
   - No, the real DAO does not run. `EmployeeDaoProxy.delete(...)` checks the role first, finds that `"USER"` is not `"ADMIN"`, and throws a `SecurityException` before the line `employeeDaoObj.delete(...)` is reached. This is why the expected output shows "Access denied" and no "REAL DAO: Employee deleted" line for the USER attempt.
4. Can a proxy add caching?
   - Yes, and a caching proxy is one of the most common proxy types. The proxy keeps a map (for example, `Map<Integer, EmployeeDo>`), checks it first, and calls the real object only on a cache miss, storing the result for the next caller. Write operations such as `create` and `delete` must invalidate or update the cached entry, otherwise the cache will return stale data.
5. Is Proxy a creational pattern?
   - No, Proxy is a structural pattern in the Gang of Four (GoF) catalogue. It is structural because it is about how objects are composed (a proxy object wrapping a real object behind the same interface), not about how objects are created. A virtual proxy may delay the creation of the real object, but that lazy creation is a side effect of controlling access, not the main intent.
6. What is the weakness of passing `client` as a string?
   - Any caller can pass the string `"ADMIN"`, so the role can be forged and the check gives no real security. In production, the identity and roles must come from a trusted server-side source, such as a validated JWT, an HTTP session, or Spring Security's `SecurityContextHolder`. The method signature should therefore not accept the role from the caller at all.

---

## Part 16 — 10 SDE-2 Level Interview Questions (design + Java, with model answers)

### Q1. What are the participants of the Proxy pattern, and how do they map to this code?

The Proxy pattern (also called the Surrogate pattern, and described as a "placeholder" in the Gang of Four book) has four participants. The Subject is `EmployeeDao` (the common interface that both the proxy and the real object implement), and it defines `create`, `delete` and `get`. The RealSubject is `EmployeeDaoImpl` (the real object that the proxy protects), which does the actual work using an in-memory `HashMap`. The Proxy is `EmployeeDaoProxy` (the surrogate that stands in front of the real object), which IS-A `EmployeeDao` through `implements` and HAS-A reference to the real `EmployeeDao` through the field `employeeDaoObj`; it checks the role and then delegates. The Client is `ProxyDesignPattern` (the demo runner that contains `main`), which only talks to the `EmployeeDao` interface. The one-sentence intent to say in an interview is: "Proxy provides a surrogate or placeholder for another object to control access to it."

### Q2. What are the different types of proxy? Give an example of each.

A protection proxy (also called an access proxy) controls who can call which method, and `EmployeeDaoProxy` in this folder is exactly that, because only ADMIN can create and delete. A virtual proxy (also called a lazy proxy or lazy-loading proxy) delays the creation of an expensive object until it is actually needed, for example an `ImageProxy` that loads a large image from disk only when `display()` is first called, or a Hibernate entity proxy that loads a database row only when a getter is called. A caching proxy stores the results of expensive calls and returns the cached value on later calls, for example a `CachingEmployeeDaoProxy` that keeps recently fetched employees in a map or in Redis. A remote proxy (historically also called a stub or an ambassador) makes an object in another process or machine look local, for example Java RMI stubs, gRPC client stubs, or a Feign client in Spring Cloud. A logging proxy, monitoring proxy or smart reference proxy adds housekeeping around each call, such as logging, timing metrics, auditing, reference counting, or locking; `std::shared_ptr` in C++ (a reference-counting smart pointer) is the classic smart reference example. A synchronization proxy (which serialises concurrent calls to a non-thread-safe object) and a firewall proxy (which blocks network access) are further variants that are sometimes mentioned.

### Q3. How is Proxy different from Decorator, Adapter and Facade?

All four are structural wrappers, so the difference is in intent and in the interface they expose. Proxy keeps the same interface as the real object and its intent is to control access to it (for security, laziness, caching or remoting), and the proxy often creates or manages the lifecycle of its real subject. Decorator also keeps the same interface, but its intent is to add new responsibilities, and decorators are designed to be stacked freely by the client (for example, `new BufferedInputStream(new FileInputStream(file))`). Adapter changes the interface, because it converts an existing interface into the one the client expects (for example, `InputStreamReader` adapting a byte stream into a character stream). Facade provides a new, simpler interface over a whole subsystem of many classes (for example, a `PaymentFacade` that hides the fraud-check, ledger and notification services). A short line to remember is: "Proxy controls, Decorator adds, Adapter converts, Facade simplifies."

### Q4. What is the difference between a static proxy, a JDK dynamic proxy, and a CGLIB or ByteBuddy proxy?

A static proxy is a hand-written class, such as `EmployeeDaoProxy` in this folder, which is written at compile time and must implement every method of the interface, so adding a method to the interface means editing every proxy. A JDK dynamic proxy is generated at runtime by `java.lang.reflect.Proxy.newProxyInstance(classLoader, interfaces, handler)`, and every method call is routed to a single `InvocationHandler.invoke(Object proxy, Method method, Object[] args)` method, where we can run cross-cutting logic and then call `method.invoke(realObject, args)`. The important limitation is that a JDK dynamic proxy can only proxy interfaces, so the proxied class must implement at least one interface, and the client must hold the interface type (casting the proxy to the implementation class fails with a `ClassCastException`). CGLIB and ByteBuddy create a proxy by generating a subclass of the target class at runtime and overriding its methods, so they work even when there is no interface. Because they rely on subclassing, they cannot proxy `final` classes or intercept `final`, `private` or `static` methods, and older CGLIB versions needed a no-argument constructor (Spring now uses Objenesis to avoid that requirement). Spring Boot uses CGLIB class-based proxies by default (`spring.aop.proxy-target-class=true`), while plain Spring uses JDK dynamic proxies when the bean implements an interface.

### Q5. How does Spring AOP use proxies for `@Transactional`, `@Cacheable` and `@Async`, and what is the self-invocation pitfall?

When Spring creates a bean that has `@Transactional`, `@Cacheable` or `@Async` methods, it does not inject the raw bean into other beans; it injects a proxy (a JDK dynamic proxy or a CGLIB subclass proxy) that wraps the real bean. For `@Transactional`, the proxy's `TransactionInterceptor` (the advice that the proxy runs) opens a transaction, calls the real method, and commits, or rolls back on a runtime exception; for `@Cacheable`, the proxy checks the cache first and calls the real method only on a miss; for `@Async`, the proxy submits the call to a `TaskExecutor` and returns immediately. The self-invocation pitfall happens when a method inside the same class calls another annotated method using `this.method()`, because `this` points to the real object and not to the proxy, so the call bypasses the proxy and the transaction, cache or async behaviour silently does not happen. The common fixes are to move the annotated method into a separate bean, to inject the bean into itself (self-injection, usually with `@Lazy`), to use `AopContext.currentProxy()` with `exposeProxy = true`, or to switch to AspectJ compile-time or load-time weaving, which changes the bytecode instead of using a proxy. A related pitfall is that `private` and `final` methods cannot be intercepted by a CGLIB proxy (and a JDK proxy only sees interface methods), so annotating them does nothing; such methods should be `public` (Spring 6 also supports protected and package-private methods for class-based proxies).

### Q6. How does Hibernate use proxies for lazy loading, and what is `LazyInitializationException`?

Hibernate (the most common JPA implementation) uses a virtual proxy for lazy loading. When an association is marked `FetchType.LAZY`, or when we call `session.getReference()` or `entityManager.getReference()`, Hibernate returns a generated subclass of the entity (a ByteBuddy proxy whose class name looks like `Employee$HibernateProxy$abc123`) that contains only the id. The real SQL query runs only when a non-id getter is first called, which saves database work when the data is never used. Lazy collections such as a `@OneToMany` list are wrapped in a `PersistentBag` or `PersistentSet` (collection proxies) that load their elements on first access. `LazyInitializationException` ("could not initialize proxy - no Session") is thrown when the proxy tries to load its data after the Hibernate `Session` (the persistence context) has already been closed, typically when a controller or a Jackson serializer touches a lazy field outside the `@Transactional` service method. The correct fixes are to fetch what you need inside the transaction using `JOIN FETCH` in JPQL, an `@EntityGraph`, or a DTO projection; enabling Open Session In View or `hibernate.enable_lazy_load_no_trans` only hides the problem and causes the N+1 query problem and long-held database connections. Related interview points are that entity classes must not be `final` (otherwise Hibernate cannot subclass them) and that `equals` should use `instanceof` and getters rather than `getClass()` and direct field access, because the proxy class is a subclass of the entity whose fields are not yet loaded.

### Q7. Why is the role string in this demo insecure, and how does Spring Security do it properly?

In this demo the caller passes `"ADMIN"` or `"USER"` as the `client` argument, and `EmployeeDaoProxy` trusts whatever string it receives, so any attacker can simply send `"ADMIN"` and gain delete rights; this is Broken Access Control, which is number one in the OWASP Top 10. A second weakness is that the protection only works if every caller goes through the proxy, and nothing stops other code from creating `EmployeeDaoImpl` directly and bypassing the check. Spring Security solves the first problem by authenticating the user once (by session cookie, JWT or OAuth2 token), building an `Authentication` object that carries `GrantedAuthority` roles, and storing it in the `SecurityContextHolder` (a thread-local security context on the server), so business methods never accept the role as a parameter. It solves the second problem with the same proxy idea: method security annotations such as `@PreAuthorize("hasRole('ADMIN')")` or `@Secured("ROLE_ADMIN")` (enabled with `@EnableMethodSecurity`) are enforced by a Spring AOP proxy (an `AuthorizationManagerBeforeMethodInterceptor`) around the bean, and because only the proxied bean is injected into other beans, callers cannot easily reach the raw object. URL-level rules in the `SecurityFilterChain` add a second layer at the HTTP boundary, which is the principle of defence in depth.

### Q8. How do you make lazy initialization in a virtual proxy thread-safe?

A naive virtual proxy writes `if (real == null) real = new RealSubject();`, which is a race condition: two threads can both see `null` and create two expensive objects, or one thread can see a partially constructed object. The simplest fix is to make the accessor method `synchronized`, which is correct but makes every call pay a locking cost even after initialization is finished. Double-checked locking (DCL) checks `real == null` once without a lock, then enters a `synchronized` block, checks again, and creates the object; the field must be declared `volatile` so that the Java Memory Model guarantees a happens-before relationship and no thread ever sees a half-built object. If the real object can be a static singleton, the initialization-on-demand holder idiom (a private static nested `Holder` class with a `static final` instance field) is even cleaner, because the JVM's class-loading guarantees make it both lazy and thread-safe without explicit locks. Other good answers are `AtomicReference.compareAndSet` (useful when creating a duplicate object occasionally is acceptable), Guava's `Suppliers.memoize(...)`, or Spring's `@Lazy` annotation, which itself injects a lazy-resolution proxy.

### Q9. How would you design a caching proxy with invalidation?

I would create `CachingEmployeeDaoProxy implements EmployeeDao`, which holds a reference to the real `EmployeeDao` and a cache such as a `ConcurrentHashMap<Integer, EmployeeDo>` (for a single JVM) or Redis (for multiple service instances). In `get(id)`, the proxy uses the cache-aside pattern: it returns the cached value on a hit, and on a miss it calls the real DAO, stores the result and returns it; using `computeIfAbsent` makes this atomic and prevents a cache stampede (many threads loading the same key at once) inside one JVM. In `create` and `delete`, the proxy first calls the real DAO and then evicts or updates the cache entry, because invalidating after the database write avoids putting stale data back into the cache. To keep memory bounded and data fresh, I would add a TTL (time to live) and an eviction policy such as LRU (least recently used), and in practice I would use the Caffeine library for the local cache instead of writing my own. In a distributed system, the other instances must also learn about the invalidation, which is done with short TTLs, Redis pub/sub or a message bus, and I would state the trade-off that a cache gives eventual consistency rather than strong consistency. In Spring, the same design is expressed declaratively with `@Cacheable`, `@CachePut` and `@CacheEvict`, which are implemented by exactly this kind of proxy.

### Q10. What are the drawbacks of the Proxy pattern?

The first drawback is added latency and overhead, because every call goes through an extra layer of indirection; for a remote proxy the network call can be thousands of times slower than a local call while still looking like an ordinary method call, which hides the cost (one of the "fallacies of distributed computing"). The second drawback is hidden behaviour: the client cannot tell from the code that a transaction, a cache, a security check or a lazy load is happening, which makes debugging harder and causes surprises such as stale cached data, `LazyInitializationException`, or confusing stack traces full of `$Proxy` and `$$SpringCGLIB$$` frames. The third drawback is that the proxy can be bypassed: if any code can obtain the real object directly, or if a class calls its own method through `this` (self-invocation), the proxy's checks simply do not run, so a proxy alone is not a guaranteed security boundary. The fourth drawback is extra classes and maintenance for static proxies, because every interface change requires updating every proxy, which is why dynamic proxies and AOP are preferred for cross-cutting concerns. Finally, proxies can break identity and type assumptions, such as `getClass()` comparisons, `equals` on Hibernate proxies, and casting a JDK dynamic proxy to its implementation class.

---

## Part 17 — 5 Interview Questions for JavaScript / Node / React (with model answers)

### Q1. What is the ES6 `Proxy` object, what are handler traps, and why do we use `Reflect` with it?

`Proxy` is a built-in JavaScript object, created with `new Proxy(target, handler)`, that wraps a target (the real object being proxied) and lets a handler object intercept fundamental operations on it. The handler's methods are called traps: `get` intercepts property reads, `set` intercepts property writes, `has` intercepts the `in` operator, `deleteProperty` intercepts `delete`, `apply` intercepts function calls (when the target is a function), and `construct` intercepts the `new` operator; there are 13 traps in total, including `ownKeys` and `defineProperty`. For example, `new Proxy(user, { get(target, key, receiver) { console.log('read', key); return Reflect.get(target, key, receiver); } })` is a logging proxy. `Reflect` (a built-in object that has one method for each trap) is used inside traps to perform the default behaviour correctly, because `Reflect.get(target, key, receiver)` passes the correct `receiver` so that getters and inheritance work, and `Reflect.set` returns a boolean that the `set` trap must return (returning `false` in strict mode throws a `TypeError`). Interviewers may also ask about `Proxy.revocable()`, which returns a proxy together with a `revoke()` function that permanently cuts off access, which makes it a neat protection proxy for handing out temporary access.

### Q2. How do Vue 3 reactivity, MobX and Immer use `Proxy`?

Vue 3's `reactive()` wraps a state object in a `Proxy`, where the `get` trap calls `track()` to record which component or effect read which property (dependency tracking), and the `set` trap calls `trigger()` to re-run exactly those effects and re-render the affected components. Vue 2 used `Object.defineProperty` instead, which could not detect newly added properties or array index assignments, and the move to `Proxy` in Vue 3 removed those limitations. MobX 6 uses `Proxy` in `observable()` objects in the same way, so that reading an observable inside an `autorun` or an `observer` React component subscribes to it, and writing to it triggers the reactions. Immer's `produce(baseState, draft => { draft.count++ })` gives you a draft that is a `Proxy` over the frozen base state; the `set` trap records changes using copy-on-write, and at the end Immer builds a new immutable object that structurally shares the unchanged parts, which is how Redux Toolkit lets you write "mutating" reducers safely. All three are examples of a smart reference proxy, because they add tracking behaviour transparently around normal property access.

### Q3. How would you build a caching or rate-limiting proxy around an API client in Node.js?

I would keep the same interface as the real API client (for example, a `UserApiClient` class with a `getUser(id)` method) and write a `CachedUserApiClient` that receives the real client in its constructor, exactly like `EmployeeDaoProxy` receives an `EmployeeDao` in the Java code. In `getUser(id)`, the proxy checks an in-memory `Map` or an LRU cache (such as the `lru-cache` package) with a TTL, or Redis when there are several Node instances; on a miss it calls the real client, stores the result and returns it. To avoid a thundering herd, I would cache the in-flight Promise rather than only the resolved value, so that concurrent callers for the same id share one network request (request de-duplication), and I would delete the Promise from the cache if it rejects. For rate limiting, the proxy keeps a token bucket or a sliding-window counter (using `bottleneck`, `p-limit` or a Redis counter) and either queues the call or rejects it with an error before the real client is invoked, and it can add retries with exponential backoff for HTTP 429 (Too Many Requests) responses. The same idea can be written generically with an ES6 `Proxy` whose `get` trap wraps every method of the client, but a class-based proxy is easier to type with TypeScript and easier to unit test.

### Q4. How is an API gateway or reverse proxy (nginx, `http-proxy-middleware`, Vite dev server proxy) different from the Proxy design pattern?

The Proxy design pattern is an object-level idea inside one program, where a proxy object implements the same interface as a real object and controls calls to it. A reverse proxy or API gateway is an infrastructure-level idea, where a server such as nginx, Envoy, Kong or AWS API Gateway sits in front of backend services and forwards HTTP requests, adding TLS termination, load balancing, authentication, rate limiting, caching and routing. A forward proxy works in the opposite direction, sitting in front of clients (for example, a corporate web proxy) rather than in front of servers. In development, `http-proxy-middleware` in Express or the `server.proxy` option in Vite (for example, forwarding `/api` to `http://localhost:8080`) is used to avoid CORS errors, because the browser only talks to the dev server's own origin and the dev server forwards the request server-to-server, where the browser's same-origin policy does not apply. The connection to the design pattern is conceptual: a reverse proxy acts as a remote proxy and a protection proxy at the network level, because the client talks to a stand-in with the same "interface" (the HTTP API) that controls access to the real service, so in an interview you should say that they share the intent but live at different layers.

### Q5. How is a protection proxy implemented as an Express middleware or a React route guard?

In Express, an authorization middleware such as `requireRole('ADMIN')` acts as a protection proxy in front of the route handler (the real subject): it reads the user from a verified JWT or session (set earlier by an authentication middleware such as Passport), calls `next()` if the role is allowed, and otherwise returns `403 Forbidden` without ever calling the handler, which is exactly what `EmployeeDaoProxy.delete` does for USER. It is wired up as `app.delete('/employees/:id', authenticate, requireRole('ADMIN'), deleteEmployee)`. In React, a route guard such as a `ProtectedRoute` component (or a React Router `loader` that throws a `redirect`) checks the auth context and renders the protected page only if the user is allowed, otherwise it renders `<Navigate to="/login" />`. The key interview point is that a React route guard is only a user-experience convenience and not real security, because any user can change client-side JavaScript or call the API directly, so the real protection proxy must always be on the server, which is the same lesson as the insecure `"ADMIN"` string in this Java demo.

---

## Part 18 — Quick Revision

| Topic | One-line revision |
|---|---|
| Category | Proxy is a structural design pattern from the Gang of Four (GoF) catalogue. |
| Intent | A proxy provides a surrogate or placeholder for another object to control access to it. |
| Nicknames | The proxy is also called a surrogate, placeholder, stand-in, wrapper, stub (for a remote proxy), ambassador (for a remote proxy) or smart reference (for a housekeeping proxy). |
| Participants in this code | The Subject is `EmployeeDao`, the RealSubject is `EmployeeDaoImpl`, the Proxy is `EmployeeDaoProxy`, and the Client is `ProxyDesignPattern`. |
| Key relationships | The proxy IS-A `EmployeeDao` (through `implements`) and HAS-A reference to the real `EmployeeDao` (through the field `employeeDaoObj`). |
| Proxy types | The types are the protection (access) proxy, virtual (lazy) proxy, caching proxy, remote proxy, logging or smart reference proxy, synchronization proxy and firewall proxy. |
| This demo's type | `EmployeeDaoProxy` is a protection proxy, because only ADMIN can create and delete. |
| Proxy vs Decorator | Proxy controls access behind the same interface, while Decorator adds behaviour behind the same interface. |
| Proxy vs Adapter vs Facade | Adapter converts one interface into another, and Facade gives one simple interface over a whole subsystem. |
| Static vs dynamic proxy | A static proxy is hand-written, a JDK dynamic proxy uses `java.lang.reflect.Proxy` with an `InvocationHandler` and needs an interface, and a CGLIB or ByteBuddy proxy subclasses the target class. |
| Spring AOP | `@Transactional`, `@Cacheable`, `@Async` and `@PreAuthorize` work through proxies, so self-invocation through `this` and `private` or `final` methods bypass them. |
| Hibernate | Lazy associations and `getReference()` return virtual proxies, and touching them after the session is closed throws `LazyInitializationException`. |
| Thread safety | A lazy virtual proxy needs `synchronized`, double-checked locking with a `volatile` field, or the initialization-on-demand holder idiom. |
| Caching proxy | A caching proxy uses cache-aside on reads, evicts or updates on writes, adds a TTL and LRU eviction, and accepts eventual consistency. |
| Security lesson | Never trust a role passed by the caller; read it from a trusted server-side security context such as `SecurityContextHolder`. |
| Drawbacks | Proxies add latency, hide behaviour, can be bypassed, and add classes to maintain. |
| JavaScript | `new Proxy(target, handler)` with traps (`get`, `set`, `has`, `apply`) and `Reflect` powers Vue 3, MobX and Immer. |
| Infrastructure cousin | A reverse proxy or API gateway (nginx, `http-proxy-middleware`, Vite `server.proxy`) applies the same idea at the network layer. |
| Frontend lesson | A React route guard is only for user experience, so the real protection proxy must be server-side middleware. |

---
