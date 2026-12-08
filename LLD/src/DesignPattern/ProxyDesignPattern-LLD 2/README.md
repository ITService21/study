# Proxy Design Pattern — Java LLD Example

A beginner-friendly, multi-file Java example of the **Proxy Design Pattern**.
It demonstrates a protection proxy that checks a caller role before delegating
employee operations to the real DAO.

## Folder structure

```text
ProxyDesignPattern-LLD/
├── EmployeeDao.java
├── EmployeeDaoImpl.java
├── EmployeeDaoProxy.java
├── EmployeeDo.java
├── ProxyDesignPattern.java
├── UML-and-Design-Notes.md
└── README.md
```

All Java files are in the same directory and intentionally have no `package`
declaration, so you can paste this folder into your LLD practice directory.

## Requirements

- JDK 8 or later.
- No external libraries.
- No database setup is required; `EmployeeDaoImpl` uses an in-memory `HashMap`.

## Compile and run

Open the terminal in this directory:

```bash
javac *.java
java ProxyDesignPattern
```

## Expected output (wording may match exactly)

```text
REAL DAO: Employee created: EmployeeDo{id=101, name='Aarav'}
REAL DAO: Employee fetched with id: 101
CLIENT: Fetched employee = EmployeeDo{id=101, name='Aarav'}
CLIENT: Access denied: only ADMIN can delete employees.
REAL DAO: Employee deleted with id: 101
CLIENT: Proxy demonstration completed.
```

## Read in this order

1. `EmployeeDo.java` — understand the employee data object.
2. `EmployeeDao.java` — understand the common interface/contract.
3. `EmployeeDaoImpl.java` — understand the real operation implementation.
4. `EmployeeDaoProxy.java` — understand access checking and delegation.
5. `ProxyDesignPattern.java` — understand object creation and execution flow.
6. `UML-and-Design-Notes.md` — study the UML, IS-A/HAS-A, call sequence, and interview notes.

## Important learning point

The client uses this interface-typed reference:

```java
EmployeeDao employeeDao = new EmployeeDaoProxy(realDao);
```

The variable's declared type is the interface (`EmployeeDao`), while the actual
object created is `EmployeeDaoProxy`. At runtime, Java executes the proxy's
overridden method. The proxy then delegates to the real implementation only
when the permission check passes.

## Important production note

This project uses `"ADMIN"` and `"USER"` strings only to make the pattern easy
to understand. Never trust a role supplied directly by an untrusted client.
In production, obtain the authenticated user's roles from a trusted server-side
security context and enforce authorization at the appropriate application layer.
