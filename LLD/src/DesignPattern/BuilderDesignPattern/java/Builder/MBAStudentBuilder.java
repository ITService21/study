package BuilderDesignPattern.java.Builder;

import java.util.ArrayList;
import java.util.List;

/*
 * ROLE: Concrete Builder.
 * Builds an MBA student: the subjects are fixed for this course.
 */
public class MBAStudentBuilder extends StudentBuilder {

    @Override
    public StudentBuilder setSubjects() {
        List<String> subs = new ArrayList<>();
        subs.add("Micro Economics");
        subs.add("Business Studies");
        subs.add("Operations Management");
        this.subjects = subs;
        return this;
    }
}
