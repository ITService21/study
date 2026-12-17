package BuilderDesignPattern.java.Builder;

import BuilderDesignPattern.java.Model.Student;

import java.util.List;

/*
 * ROLE: Builder (abstract).
 *
 * It holds the same fields as Student and gives one setter per field.
 * Every setter returns "this", so calls can be chained (a fluent interface):
 *     builder.setRollNumber(1).setName("Asha").setAge(21).build();
 *
 * setSubjects() is abstract: each concrete builder decides the subjects,
 * because an Engineering student and an MBA student study different things.
 */
public abstract class StudentBuilder {

    // Public because Student (in another package) reads them in its constructor.
    // The static nested builder in StaticNestedBuilder/User.java avoids this by
    // living inside the product class.
    public int rollNumber;
    public int age;
    public String name;
    public String fatherName;
    public String motherName;
    public List<String> subjects;

    public StudentBuilder setRollNumber(int rollNumber) {
        this.rollNumber = rollNumber;
        return this;
    }

    public StudentBuilder setAge(int age) {
        this.age = age;
        return this;
    }

    public StudentBuilder setName(String name) {
        this.name = name;
        return this;
    }

    public StudentBuilder setFatherName(String fatherName) {
        this.fatherName = fatherName;
        return this;
    }

    public StudentBuilder setMotherName(String motherName) {
        this.motherName = motherName;
        return this;
    }

    // Each concrete builder fills the subjects for its own course.
    public abstract StudentBuilder setSubjects();

    // The last step: create the immutable Student from the collected values.
    public Student build() {
        if (rollNumber <= 0 || name == null || name.isEmpty()) {
            throw new IllegalStateException("rollNumber and name are required");
        }
        return new Student(this);
    }
}
