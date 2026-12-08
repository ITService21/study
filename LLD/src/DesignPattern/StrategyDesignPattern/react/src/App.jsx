import { vehicles } from './strategies/driveStrategies.js';
import { VehicleCard } from './components/drive/VehicleCard.jsx';
import { ProductList } from './components/products/ProductList.jsx';
import { PaymentMethodForm } from './components/payment/PaymentMethodForm.jsx';

export default function App() {
  return (
    <main>
      <h1>Strategy Design Pattern in React</h1>

      <section>
        <h2>1. The video's example: drive strategies injected through props</h2>
        <p className="muted">Off-Road reuses the Sports strategy. Change a mode to switch the strategy at runtime.</p>
        {vehicles.map((v) => (
          <VehicleCard key={v.id} name={v.name} defaultStrategy={v.defaultStrategy} />
        ))}
      </section>

      <section>
        <h2>2. Sort strategies (comparators) for a product list</h2>
        <ProductList />
      </section>

      <section>
        <h2>3. Component as a strategy (payment method forms)</h2>
        <PaymentMethodForm />
      </section>
    </main>
  );
}
