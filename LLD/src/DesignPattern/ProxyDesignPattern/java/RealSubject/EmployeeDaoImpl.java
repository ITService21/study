package ProxyDesignPattern.java.RealSubject;

import ProxyDesignPattern.java.Model.EmployeeDo;
import ProxyDesignPattern.java.Subject.EmployeeDao;

/*
 * PURPOSE OF THIS FILE:
 * This file contains the REAL implementation of EmployeeDao.
 *
 * WHY THIS CLASS EXISTS:
 * The interface only declares what operations are available.
 * This class performs the actual work. In a real application, this is where
 * JDBC, JPA, Hibernate, or another persistence mechanism could be used.
 *
 * UML ROLE:
 * EmployeeDaoImpl is the RealSubject in the Proxy Design Pattern.
 */

// Map stores key-value pairs; here key = employee id and value = employee object.
import java.util.Map;

// HashMap is a simple in-memory map implementation for this learning example.
import java.util.HashMap;

// Map is the interface type; HashMap is the concrete implementation.
public class EmployeeDaoImpl implements EmployeeDao {

    // This map simulates a database table in memory.
    // "private" prevents direct access from outside this class.
    // "final" means the map reference cannot be reassigned.
    private final Map<Integer, EmployeeDo> employees = new HashMap<>();

    // @Override tells Java that this method implements the interface method.
    @Override
    public void create(String client, EmployeeDo obj) throws Exception {
        // The real DAO does not use "client" for authorization in this example.
        // Authorization is the proxy's responsibility in this demonstration.

        // Reject null employee data to avoid a NullPointerException later.
        if (obj == null) {
            // Throw an exception to report invalid input to the caller.
            throw new IllegalArgumentException("Employee data cannot be null.");
        }

        // Check whether this employee id is already present in the map.
        if (employees.containsKey(obj.getId())) {
            // Stop creation when an employee with the same id already exists.
            throw new Exception("Employee already exists with id: " + obj.getId());
        }

        // Store the EmployeeDo object using its id as the map key.
        employees.put(obj.getId(), obj);

        // Print a message so we can see that the real implementation ran.
        System.out.println("REAL DAO: Employee created: " + obj);
    }

    // Implement the delete operation declared by EmployeeDao.
    @Override
    public void delete(String client, int employeeId) throws Exception {
        // Remove returns the removed object, or null if the key did not exist.
        EmployeeDo removedEmployee = employees.remove(employeeId);

        // If remove returned null, there was no employee with this id.
        if (removedEmployee == null) {
            // Report the missing record to the caller.
            throw new Exception("Employee not found with id: " + employeeId);
        }

        // Print a message showing that the real DAO performed the deletion.
        System.out.println("REAL DAO: Employee deleted with id: " + employeeId);
    }

    // Implement the get operation declared by EmployeeDao.
    @Override
    public EmployeeDo get(String client, int employeeId) throws Exception {
        // Read the employee object associated with this id from the map.
        EmployeeDo employee = employees.get(employeeId);

        // If no object exists for this id, report that it was not found.
        if (employee == null) {
            // Throw an exception instead of returning an ambiguous null.
            throw new Exception("Employee not found with id: " + employeeId);
        }

        // Print a message proving that the real DAO was called.
        System.out.println("REAL DAO: Employee fetched with id: " + employeeId);

        // Return the actual employee data object to the caller.
        return employee;
    }
}

//Extra Notes:
// EmployeeDao employeeDao = new EmployeeMongoDaoImpl(); - why there is different reference type.
//Answer: This is called Upcasting and Runtime Polymorphism. 

// 1. Upcasting: Because EmployeeMongoDaoImpl implements EmployeeDao(it has is-a relationship), it promises to provide all the methods declared by that interface.
//(Suppose it has add another Mongodb implemention - EmployeeMongoDaoImpl)
// The reference type determines which methods you can access at compile time.
// The actual object type determines which overridden implementation executes at runtime.(It is a Runtime polymorphism and nothing else).

// 2. Runtime polymorphism:
// EmployeeDao mysqlDao = new EmployeeDaoImpl();
// EmployeeDao mongoDao = new EmployeeMongoDaoImpl();

// mysqlDao.delete("CLIENT_A", 101);
// mongoDao.delete("CLIENT_A", 101);

//Output
// Deleting employee from MySQL
// Deleting employee from MongoDB

//Conclusion - delete() methods called for bot the implementation and it behaves different for each.
// Different implementations execute depending on the actual object.
// This is called Runtime Polymorphism (Dynamic Method Dispatch).


