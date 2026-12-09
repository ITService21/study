package ProxyDesignPattern.java;

import ProxyDesignPattern.java.Model.EmployeeDo;
import ProxyDesignPattern.java.Proxy.EmployeeDaoProxy;
import ProxyDesignPattern.java.RealSubject.EmployeeDaoImpl;
import ProxyDesignPattern.java.Subject.EmployeeDao;

/*
 * PURPOSE OF THIS FILE:
 * This is the runnable entry point (main class) for the Proxy Design Pattern.
 *
 * WHY THIS CLASS EXISTS:
 * It creates the real object, wraps it with the proxy, and demonstrates calls.
 * This is the client code: it talks to the EmployeeDao interface and does not
 * need to know the internal authorization/delegation details.
 *
 * HOW TO RUN:
 *   cd ~/Desktop/Study/LLD/src/DesignPattern
 *   javac -d /tmp/proxy $(find ProxyDesignPattern/java -name "*.java") && java -cp /tmp/proxy ProxyDesignPattern.java.ProxyDesignPattern
 */

// This class contains the main method that Java starts executing.
public class ProxyDesignPattern {

    // "public" lets the Java runtime access this method.
    // "static" means Java can call it without creating ProxyDesignPattern.
    // "void" means it returns no value.
    // "String[] args" receives optional command-line arguments.
    public static void main(String[] args) throws Exception {

        // Create the real DAO object that performs the actual data operations.
        // The variable is typed as EmployeeDao (interface), not EmployeeDaoImpl.
        EmployeeDao realDao = new EmployeeDaoImpl();

        // Create the proxy and give it the real DAO reference.
        // The proxy now has access to the real object and can delegate to it.
        EmployeeDao employeeDaoProxy = new EmployeeDaoProxy(realDao);

        // "ADMIN" is the sample caller role used by the proxy's authorization check.
        String adminClient = "ADMIN";

        // "USER" is another sample caller role with read-only access.
        String normalUserClient = "USER";

        // Create an EmployeeDo data object with id 101 and name "Aarav".
        // "new" creates the object; the constructor receives the id and name.
        EmployeeDo employee = new EmployeeDo(101, "Aarav");

        // Call create through the proxy reference; ADMIN is allowed.
        employeeDaoProxy.create(adminClient, employee);

        // Call get through the proxy reference; USER is allowed to read.
        EmployeeDo fetchedEmployee = employeeDaoProxy.get(normalUserClient, 101);

        // Print the returned EmployeeDo object using its toString() method.
        System.out.println("CLIENT: Fetched employee = " + fetchedEmployee);

        // Try deleting as USER; this should be rejected by the proxy.
        try {
            // This call reaches the proxy, but should not reach EmployeeDaoImpl.
            employeeDaoProxy.delete(normalUserClient, 101);
        } catch (SecurityException exception) {
            // Catch and print the expected access-denied message.
            System.out.println("CLIENT: " + exception.getMessage());
        }

        // Delete as ADMIN; the proxy allows it and delegates to the real DAO.
        employeeDaoProxy.delete(adminClient, 101);

        // Print a final line so the end of the demo is obvious.
        System.out.println("CLIENT: Proxy demonstration completed.");
    }
}
