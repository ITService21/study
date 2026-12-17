package BuilderDesignPattern.java.Model;

import BuilderDesignPattern.java.Builder.StudentBuilder;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/*
 * ROLE: Product (the complex object we want to create).
 *
 * A Student has many fields. Some are required (rollNumber, name) and
 * many are optional (age, fatherName, motherName, subjects).
 * The only constructor takes a StudentBuilder, so a Student can be
 * created ONLY through a builder, and all fields are final (immutable).
 */
public class Student {

    private final int rollNumber;
    private final int age;
    private final String name;
    private final String fatherName;
    private final String motherName;
    private final List<String> subjects;

    public Student(StudentBuilder builder) {
        this.rollNumber = builder.rollNumber;
        this.age = builder.age;
        this.name = builder.name;
        this.fatherName = builder.fatherName;
        this.motherName = builder.motherName;
        this.subjects = builder.subjects == null
                ? Collections.<String>emptyList()
                : Collections.unmodifiableList(new ArrayList<>(builder.subjects)); // copy, so later builder changes cannot leak in
    }

    public int getRollNumber() { return rollNumber; }
    public int getAge() { return age; }
    public String getName() { return name; }
    public String getFatherName() { return fatherName; }
    public String getMotherName() { return motherName; }
    public List<String> getSubjects() { return subjects; }

    @Override
    public String toString() {
        return "Student{rollNumber=" + rollNumber
                + ", age=" + age
                + ", name=" + name
                + ", fatherName=" + fatherName
                + ", motherName=" + motherName
                + ", subjects=" + subjects + "}";
    }
}
