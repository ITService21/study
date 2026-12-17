package BuilderDesignPattern.java;

import BuilderDesignPattern.java.Builder.EngineeringStudentBuilder;
import BuilderDesignPattern.java.Builder.MBAStudentBuilder;
import BuilderDesignPattern.java.Director.Director;
import BuilderDesignPattern.java.Model.Student;
import BuilderDesignPattern.java.StaticNestedBuilder.User;
import BuilderDesignPattern.java.WithoutBuilder.TelescopingStudent;

/*
 * ROLE: Client (the entry point).
 */
public class Main {

    public static void main(String args[]) {

        System.out.println("=== WITHOUT Builder (telescoping constructors) ===");
        TelescopingStudent old = new TelescopingStudent(1, 22, "Sj", null, null, null);
        System.out.println(old + "   <- which null is which?");

        System.out.println("\n=== WITH Builder + Director ===");
        Director directorObj1 = new Director(new EngineeringStudentBuilder());
        Director directorObj2 = new Director(new MBAStudentBuilder());

        Student engineerStudent = directorObj1.createStudent();
        Student mbaStudent = directorObj2.createStudent();

        System.out.println(engineerStudent);
        System.out.println(mbaStudent);

        System.out.println("\n=== WITH Builder, without Director (the client picks the steps) ===");
        Student custom = new EngineeringStudentBuilder()
                .setRollNumber(7)
                .setName("Asha")
                .setMotherName("Meera")
                .setSubjects()
                .build();
        System.out.println(custom);

        System.out.println("\n=== Validation in build() ===");
        try {
            new MBAStudentBuilder().setAge(30).setSubjects().build();
        } catch (IllegalStateException e) {
            System.out.println("Rejected: " + e.getMessage());
        }

        System.out.println("\n=== (extra) Static nested Builder (Effective Java / Lombok style) ===");
        User user = User.builder("asha@example.com", "Asha")
                .age(25)
                .newsletter(true)
                .build();
        System.out.println(user);
    }
}
