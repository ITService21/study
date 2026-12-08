import { useState } from 'react';
import { paymentFormStrategies } from './paymentFormStrategies.js';

/**
 * ROLE: Context. It picks the strategy COMPONENT from the registry and renders it.
 * The variable must start with a capital letter (Component) for JSX to treat it as
 * a component and not as an HTML tag.
 */
export function PaymentMethodForm() {
  const [method, setMethod] = useState('UPI');
  const [lastResult, setLastResult] = useState(null);
  const { Component } = paymentFormStrategies[method];

  return (
    <div>
      {Object.entries(paymentFormStrategies).map(([key, s]) => (
        <label key={key}>
          <input type="radio" name="method" checked={method === key} onChange={() => setMethod(key)} />{' '}
          {s.label}
        </label>
      ))}
      {/* key={method} remounts the form when the method changes, so old input is cleared */}
      <Component key={method} onSubmit={setLastResult} />
      {lastResult && <pre className="muted">Submitted: {JSON.stringify(lastResult)}</pre>}
    </div>
  );
}
