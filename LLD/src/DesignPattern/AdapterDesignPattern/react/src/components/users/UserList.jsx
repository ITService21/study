import { useUsers } from '../../hooks/useUsers.js';

/** ROLE: Client. It reads only the adapted fields (fullName, joinedOn, isActive). */
export function UserList() {
  const users = useUsers();
  if (!users) return <p className="muted">Loading users…</p>;

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>
          {u.fullName} (joined on {u.joinedOn}) {u.isActive ? '✅ active' : '⛔ inactive'}
        </li>
      ))}
    </ul>
  );
}
