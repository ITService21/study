import { StudentForm } from './components/StudentForm.jsx';
import { ProductSearch } from './components/ProductSearch.jsx';

export default function App() {
  return (
    <main>
      <h1>Builder Design Pattern — React</h1>

      <section>
        <h2>1. The video's example: build a Student step by step</h2>
        <p className="muted">
          Pick a course (the concrete builder), fill only the fields you want, and build. "Use Director preset" builds
          the standard student for that course in a fixed order.
        </p>
        <StudentForm />
      </section>

      <section>
        <h2>2. Real use: a search URL builder with many optional filters</h2>
        <p className="muted">Empty filters are skipped; build() checks the price range before making the URL.</p>
        <ProductSearch />
      </section>
    </main>
  );
}
