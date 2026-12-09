import { useState } from 'react';
import { babyWeightMachine, toKgMachine } from './adapters/weightAdapter.js';
import { WeightDisplay } from './components/weight/WeightDisplay.jsx';
import { UserList } from './components/users/UserList.jsx';
import { Button } from './components/legacy/Button.jsx';

const adultWeightMachine = { getWeightInPound: () => 150 };

export default function App() {
  const [clicks, setClicks] = useState(0);

  return (
    <main>
      <h1>Adapter Design Pattern in React</h1>

      <section>
        <h2>1. The video's example: a pound machine adapted to kilograms</h2>
        <p className="muted">The adaptee gives {babyWeightMachine.getWeightInPound()} pounds. The UI only calls getWeightInKg().</p>
        <WeightDisplay label="Baby weight machine (adapted)" machine={toKgMachine(babyWeightMachine)} />
        <WeightDisplay label="Adult weight machine (adapted)" machine={toKgMachine(adultWeightMachine)} />
      </section>

      <section>
        <h2>2. API response adapter (legacy snake_case response → UI model)</h2>
        <UserList />
      </section>

      <section>
        <h2>3. Component adapter (our props → a legacy component's props)</h2>
        <Button variant="primary" onClick={() => setClicks((c) => c + 1)}>Add one</Button>
        <Button onClick={() => setClicks(0)}>Reset</Button>
        <p className="muted">Clicks: {clicks}</p>
      </section>
    </main>
  );
}
