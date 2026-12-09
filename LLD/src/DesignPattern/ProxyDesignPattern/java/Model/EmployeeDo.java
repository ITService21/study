package ProxyDesignPattern.java.Model;

/*
 * PURPOSE OF THIS FILE:
 * This file defines the EmployeeDo class.
 *
 * WHY THIS CLASS EXISTS:
 * EmployeeDo is a simple data object (also called a DTO / model object).
 * It carries employee information from one method/class to another.
 * The DAO methods need an object that represents the employee being created,
 * deleted, or returned. This class is that data container.
 *
 * IMPORTANT:
 * "EmployeeDo" is only an example name. "Do" is often used to mean Data Object.
 * In a real project, you may see Employee, EmployeeDTO, EmployeeEntity, etc.
 */

// This class is public so other Java files in this project can use it.
public class EmployeeDo {

    // "private" means other classes cannot directly access this field.
    // "final" means the value cannot be changed after the constructor sets it.
    // "int" is the data type; "id" stores the employee's unique identifier.
    private final int id;

    // Stores the employee's name as text.
    private final String name;

    // Constructor: Java calls this when we create an EmployeeDo object.
    // "int id" is an input value used to initialize this object's id field.
    // "String name" is an input value used to initialize this object's name field.
    public EmployeeDo(int id, String name) {
        // "this.id" means the field belonging to the current object.
        // The right-side "id" means the constructor parameter.
        this.id = id;

        // Copy the name parameter into this object's name field.
        this.name = name;
    }

    // Getter: allows another class to read the employee id safely.
    // "int" before getId means this method returns an integer.
    public int getId() {
        // Return the value stored in this object's id field.
        return id;
    }

    // Getter: allows another class to read the employee name safely.
    // "String" before getName means this method returns text.
    public String getName() {
        // Return the value stored in this object's name field.
        return name;
    }

    // Override Object.toString() so printing an EmployeeDo is readable.
    @Override
    public String toString() {
        // Build and return a human-readable representation of this employee.
        return "EmployeeDo{id=" + id + ", name='" + name + "'}";
    }
}
