package ProxyDesignPattern.java.Subject;

import ProxyDesignPattern.java.Model.EmployeeDo;

/*
 * PURPOSE OF THIS FILE:
 * This file defines the EmployeeDao interface (the common contract).
 *
 * WHY THIS CLASS/INTERFACE EXISTS:
 * The client and the proxy should depend on an abstraction, not directly on
 * the database implementation. Both the real DAO and the proxy implement this
 * same interface. This lets the proxy stand in front of the real object.
 *
 * UML ROLE:
 * EmployeeDao is the Subject in the Proxy Design Pattern.
 */

// "interface" defines a contract; it does not provide the actual database work.
public interface EmployeeDao {

    /*
     * create(...) declares the operation for creating an employee.
     *
     * String client:
     *   A simple example of the identity/role of the caller, e.g. "ADMIN".
     *   The proxy checks this value before allowing the operation.
     *   REAL SYSTEM WARNING: never trust a role string supplied by a user.
     *   Get the authenticated user's role from a trusted security context.
     *
     * EmployeeDo obj:
     *   "EmployeeDo" is the type/class of the parameter.
     *   "obj" is the variable name holding the employee data object.
     *   It contains the employee id and name that should be created.
     *
     * throws Exception:
     *   This method may report a failure to its caller.
     *   For this beginner example, Exception is broad; production code should
     *   use specific exception classes such as AccessDeniedException.
     *
     * void:
     *   Means the method does not return a value.
     */
    void create(String client, EmployeeDo obj) throws Exception;

    /*
     * delete(...) declares the operation for deleting an employee.
     * client identifies who is requesting the deletion.
     * employeeId identifies which employee record should be deleted.
     * int is used because this example uses an integer employee id.
     * void means no value is returned.
     * throws Exception means the operation can report a failure.
     */
    void delete(String client, int employeeId) throws Exception;

    /*
     * get(...) declares the operation for retrieving an employee.
     * client identifies who is requesting the read operation.
     * employeeId identifies which employee should be fetched.
     * EmployeeDo before the method name means it returns an EmployeeDo object.
     * throws Exception allows the method to report access or lookup failures.
     */
    EmployeeDo get(String client, int employeeId) throws Exception;
}
