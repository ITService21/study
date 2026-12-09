import { useState } from 'react';
import { stats } from '../api/employeeApi.js';
import { RequireRole } from './RequireRole.jsx';

/** ROLE: Client. It calls the proxied API and does not know which proxies are in the chain. */
export function EmployeePanel({ api, cacheInfo, role }) {
  const [id, setId] = useState(101);
  const [result, setResult] = useState('');
  const [busy, setBusy] = useState(false);

  async function run(label, fn) {
    setBusy(true);
    const started = performance.now();
    let text;
    try {
      const value = await fn();
      text = `${label}: ${typeof value === 'string' ? value : JSON.stringify(value)}`;
    } catch (e) {
      text = `${label}: ${e.message}`;
    }
    const ms = Math.round(performance.now() - started);
    setResult(`${text} (${ms} ms, real API calls so far: ${stats.realCalls}, cache hits: ${cacheInfo.hits})`);
    setBusy(false);
  }

  return (
    <div>
      <label>
        Employee id{' '}
        <select value={id} onChange={(e) => setId(Number(e.target.value))}>
          <option value={101}>101</option>
          <option value={102}>102</option>
          <option value={999}>999 (missing)</option>
        </select>
      </label>
      <button type="button" disabled={busy} onClick={() => run('get', () => api.get(role, id))}>Get</button>{' '}
      <button type="button" disabled={busy} onClick={() => run('delete', () => api.remove(role, id))}>Delete</button>
      <RequireRole role={role} allowed={['ADMIN']} fallback={<p className="muted">The admin tools are hidden for {role} (UI guard).</p>}>
        <p className="muted">Admin tools are visible (UI guard allowed ADMIN).</p>
      </RequireRole>
      <p>{result || <span className="muted">Click Get twice: the second answer comes from the cache in 0 ms.</span>}</p>
    </div>
  );
}
