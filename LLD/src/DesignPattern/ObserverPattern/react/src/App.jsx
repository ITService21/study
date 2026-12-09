import { useCallback, useState } from 'react';
import { iphoneStore } from './store/createStockStore.js';
import { NotifyMeCustomer } from './components/NotifyMeCustomer.jsx';
import { StockAdminPanel } from './components/StockAdminPanel.jsx';
import { useStock } from './hooks/useStock.js';

function StockBadge() {
  const { count } = useStock(iphoneStore); // a second, independent observer of the same store
  return <span className="muted">Header badge: {count > 0 ? 'In stock' : 'Sold out'}</span>;
}

export default function App() {
  const [log, setLog] = useState([]);
  const onNotify = useCallback((msg) => setLog((l) => [msg, ...l].slice(0, 8)), []); // stable, so effects do not re-subscribe

  return (
    <main>
      <h1>Observer Design Pattern in React</h1>

      <section>
        <h2>1. The video's example: "Notify me" when the iPhone is back in stock</h2>
        <p className="muted">Tick "Notify me" for some customers, then add stock. Only subscribed customers are notified, and only when stock goes from 0 to more than 0.</p>
        <NotifyMeCustomer name="xyz1@gmail.com" channel="Email" store={iphoneStore} onNotify={onNotify} />
        <NotifyMeCustomer name="xyz2@gmail.com" channel="Email" store={iphoneStore} onNotify={onNotify} />
        <NotifyMeCustomer name="xyz_username" channel="SMS" store={iphoneStore} onNotify={onNotify} />
      </section>

      <section>
        <h2>2. The observable: stock admin (and a badge that also observes the store)</h2>
        <StockAdminPanel store={iphoneStore} />
        <p><StockBadge /></p>
      </section>

      <section>
        <h2>3. Notifications sent</h2>
        {log.length === 0 ? <p className="muted">No notifications yet.</p> : <ul>{log.map((m, i) => <li key={i}>{m}</li>)}</ul>}
      </section>
    </main>
  );
}
