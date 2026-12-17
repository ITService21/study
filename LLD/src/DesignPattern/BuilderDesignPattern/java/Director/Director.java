package BuilderDesignPattern.java.Director;

import BuilderDesignPattern.java.Builder.EngineeringStudentBuilder;
import BuilderDesignPattern.java.Builder.MBAStudentBuilder;
import BuilderDesignPattern.java.Builder.StudentBuilder;
import BuilderDesignPattern.java.Model.Student;

/*
 * ROLE: Director (optional in the Builder pattern).
 *
 * The Director knows the ORDER of the build steps for a standard object.
 * The client gives it a builder and asks for a Student; the client does not
 * have to remember which setters to call.
 */
public class Director {

    private final StudentBuilder studentBuilder;

    public Director(StudentBuilder studentBuilder) {
        this.studentBuilder = studentBuilder;
    }

    public Student createStudent() {
        if (studentBuilder instanceof EngineeringStudentBuilder) {
            return createEngineeringStudent();
        } else if (studentBuilder instanceof MBAStudentBuilder) {
            return createMBAStudent();
        }
        return null;
    }

    private Student createEngineeringStudent() {
        return studentBuilder.setRollNumber(1)
                .setAge(22)
                .setName("Sj")
                .setSubjects()
                .build();
    }

    private Student createMBAStudent() {
        return studentBuilder.setRollNumber(2)
                .setAge(24)
                .setName("Sj")
                .setFatherName("MyFatherName")
                .setMotherName("MyMotherName")
                .setSubjects()
                .build();
    }
}
