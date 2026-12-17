package BuilderDesignPattern.java.StaticNestedBuilder;

/*
 * (extra) The "Effective Java" style builder: a static nested Builder class.
 *
 * This is the form most often asked in interviews and used in real code
 * (Lombok @Builder generates exactly this shape).
 *  - Required fields go into the Builder's constructor.
 *  - Optional fields get chained setters with defaults.
 *  - build() validates everything once, then creates an immutable User.
 *  - The User constructor is private, so the builder is the only way in.
 */
public final class User {

    private final String email;      // required
    private final String name;       // required
    private final int age;           // optional
    private final String phone;      // optional
    private final boolean newsletter; // optional

    private User(Builder builder) {
        this.email = builder.email;
        this.name = builder.name;
        this.age = builder.age;
        this.phone = builder.phone;
        this.newsletter = builder.newsletter;
    }

    public static Builder builder(String email, String name) {
        return new Builder(email, name);
    }

    public String getEmail() { return email; }
    public String getName() { return name; }
    public int getAge() { return age; }
    public String getPhone() { return phone; }
    public boolean isNewsletter() { return newsletter; }

    @Override
    public String toString() {
        return "User{email=" + email + ", name=" + name + ", age=" + age
                + ", phone=" + phone + ", newsletter=" + newsletter + "}";
    }

    public static final class Builder {
        private final String email;
        private final String name;
        private int age = 0;
        private String phone = "not given";
        private boolean newsletter = false;

        private Builder(String email, String name) {
            this.email = email;
            this.name = name;
        }

        public Builder age(int age) {
            this.age = age;
            return this;
        }

        public Builder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public Builder newsletter(boolean newsletter) {
            this.newsletter = newsletter;
            return this;
        }

        public User build() {
            if (email == null || !email.contains("@")) {
                throw new IllegalStateException("a valid email is required");
            }
            if (age < 0) {
                throw new IllegalStateException("age cannot be negative");
            }
            return new User(this);
        }
    }
}
