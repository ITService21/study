# Proxy Design Pattern — UML and Design Notes

## 1. What problem are we solving?

The client wants to use employee data operations (`create`, `delete`, `get`).
But we want to check permission before allowing some operations.

Without a proxy, client code could call the real DAO directly. Every caller
would need to remember to perform authorization correctly. That is easy to
forget and spreads access-control logic across the application.

With a proxy, the client calls the proxy. The proxy checks permission and then
forwards allowed calls to the real DAO. 

## 2. UML class diagram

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

## 3. IS-A and HAS-A relationships in this design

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

## 4. Why does each class exist?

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

## 5. What does this method signature mean?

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

## 6. Object creation and call flow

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

## 7. What happens without a proxy?

The client could call `EmployeeDaoImpl` directly. The real DAO in this demo does
not check the role, so the authorization rule would be bypassed if the client
had direct access to it.

The proxy creates one controlled entry point:
1. Client calls proxy.
2. Proxy validates permission.
3. If denied, proxy throws an exception and stops.
4. If allowed, proxy delegates to the real object.
5. Real object performs the operation.

## 8. Interview-ready notes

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

## 9. Quick interview questions

1. Why does `EmployeeDaoProxy` implement `EmployeeDao`?
   - So the proxy can be substituted wherever the real DAO is expected.
2. Why does the proxy keep `EmployeeDao employeeDaoObj`?
   - So it can delegate allowed operations to the real object.
3. Does the real DAO run when USER tries to delete?
   - No. The proxy rejects the request before delegation.
4. Can a proxy add caching?
   - Yes. It can check a cache first and call the real object only on a cache miss.
5. Is Proxy a creational pattern?
   - No. It is a structural pattern.
6. What is the weakness of passing `client` as a string?
   - The caller could forge it. Production code must use trusted authentication data.
