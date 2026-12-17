package BuilderDesignPattern.java.WithoutBuilder;

import java.util.List;

/*
 * THE PROBLEM: the "telescoping constructor" anti-pattern.
 *
 * With many optional fields we need one constructor for every combination.
 * The call sites become hard to read: new TelescopingStudent(1, 22, "Sj", null, null, null)
 * Which null is the father's name? Two String parameters can also be swapped by mistake
 * and the compiler cannot catch it.
 */
public class TelescopingStudent {

    private final int rollNumber;
    private final int age;
    private final String name;
    private final String fatherName;
    private final String motherName;
    private final List<String> subjects;

    public TelescopingStudent(int rollNumber, String name) {
        this(rollNumber, 0, name);
    }

    public TelescopingStudent(int rollNumber, int age, String name) {
        this(rollNumber, age, name, null);
    }

    public TelescopingStudent(int rollNumber, int age, String name, String fatherName) {
        this(rollNumber, age, name, fatherName, null);
    }

    public TelescopingStudent(int rollNumber, int age, String name, String fatherName, String motherName) {
        this(rollNumber, age, name, fatherName, motherName, null);
    }

    public TelescopingStudent(int rollNumber, int age, String name, String fatherName,
                              String motherName, List<String> subjects) {
        this.rollNumber = rollNumber;
        this.age = age;
        this.name = name;
        this.fatherName = fatherName;
        this.motherName = motherName;
        this.subjects = subjects;
    }

    @Override
    public String toString() {
        return "TelescopingStudent{rollNumber=" + rollNumber + ", age=" + age + ", name=" + name
                + ", fatherName=" + fatherName + ", motherName=" + motherName + ", subjects=" + subjects + "}";
    }
}
