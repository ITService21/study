package ProxyDesignPattern.java.Proxy;

import ProxyDesignPattern.java.Model.EmployeeDo;
import ProxyDesignPattern.java.Subject.EmployeeDao;

/*
 * PURPOSE OF THIS FILE:
 * This file defines the proxy object that stands between the caller and the
 * real EmployeeDao implementation.
 *
 * WHY THIS CLASS EXISTS:
 * The proxy controls access before forwarding a request to the real DAO.
 * In this example, ADMIN can create, delete, and read; USER can only read.
 * The proxy has the same interface as the real DAO, so the caller can use
 * either object through the EmployeeDao type.
 *
 * UML ROLE:
 * EmployeeDaoProxy is the Proxy in the Proxy Design Pattern.
 */

// The proxy implements the same interface as the real object.
public class EmployeeDaoProxy implements EmployeeDao {

    // HAS-A / association: the proxy stores a reference to the real DAO.
    // "EmployeeDao" is the reference type, not a new EmployeeDao object itself.
    // "employeeDaoObj" is the variable that points to the real implementation.
    
    //(Q) "Why do you inject an interface instead of its implementation?"

    // You can answer:

    // "We follow the Dependency Inversion Principle (DIP). High-level modules such as the Service layer should not depend directly on low-level implementation details. Both should depend on abstractions. This reduces coupling, improves testability, and allows us to switch implementations without modifying business logic."

    // Remember these three concepts:
    // 1. Dependency Inversion Principle (DIP).
    // 2. Loose Coupling.
    // 3. Dependency Injection (DI).
    private final EmployeeDao employeeDaoObj;

    // Constructor injection: caller passes the real DAO when creating the proxy.
    // EmployeeDao realDao is the object that the proxy will delegate to.
    public EmployeeDaoProxy(EmployeeDao realDao) {
        // Save the real DAO reference inside this proxy object.
        this.employeeDaoObj = realDao;
    }

    // Proxy implementation of create.
    @Override
    public void create(String client, EmployeeDo obj) throws Exception {
        // Check whether the caller has the ADMIN role.
        if (!"ADMIN".equalsIgnoreCase(client)) {
            // Deny the operation before the real DAO is called.
            throw new SecurityException("Access denied: only ADMIN can create employees.");
        }

        // Access is allowed, so delegate the same request to the real DAO.
        // "obj" carries the employee data; "client" is forwarded as well.
        employeeDaoObj.create(client, obj);
    }

    // Proxy implementation of delete.
    @Override
    public void delete(String client, int employeeId) throws Exception {
        // Only ADMIN is allowed to delete an employee in this example.
        if (!"ADMIN".equalsIgnoreCase(client)) {
            // Stop here; the real DAO's delete method will not run.
            throw new SecurityException("Access denied: only ADMIN can delete employees.");
        }

        // Forward the allowed deletion request to the real DAO.
        employeeDaoObj.delete(client, employeeId);
    }

    // Proxy implementation of get.
    @Override
    public EmployeeDo get(String client, int employeeId) throws Exception {
        // Both ADMIN and USER are allowed to read employee data.
        boolean isAdmin = "ADMIN".equalsIgnoreCase(client);
        boolean isUser = "USER".equalsIgnoreCase(client);

        // If neither role matches, reject the request.
        if (!isAdmin && !isUser) {
            // Throw an access error; do not contact the real DAO.
            throw new SecurityException("Access denied: unknown client role.");
        }

        // Delegate the permitted read request to the real DAO.
        // The returned EmployeeDo object is passed back to the original caller.
        return employeeDaoObj.get(client, employeeId);
    }
}
