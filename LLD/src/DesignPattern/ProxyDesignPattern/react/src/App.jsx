import { useState } from 'react';
import { employeeApi } from './api/employeeApi.js';
import { createCachingProxy } from './proxies/cachingProxy.js';
import { createProtectionProxy } from './proxies/protectionProxy.js';
import { EmployeePanel } from './components/EmployeePanel.jsx';

// Built once, outside the component: protection proxy -> caching proxy -> real API.
const caching = createCachingProxy(employeeApi);
const api = createProtectionProxy(caching);

export default function App() {
  const [role, setRole] = useState('USER');

  return (
    <main>
      <h1>Proxy Design Pattern in React</h1>

      <section>
        <h2>1. The video's example: a protection proxy (ADMIN vs USER)</h2>
        <p className="muted">USER can read but not delete. ADMIN can do both. A denied call never reaches the real API.</p>
        <label>
          Role{' '}
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>USER</option>
            <option>ADMIN</option>
            <option>GUEST</option>
          </select>
        </label>
      </section>

      <section>
        <h2>2. Protection proxy → caching proxy → real API</h2>
        <EmployeePanel api={api} cacheInfo={caching.info} role={role} />
      </section>
    </main>
  );
}
