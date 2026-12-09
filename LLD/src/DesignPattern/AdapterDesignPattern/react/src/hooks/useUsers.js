import { useEffect, useState } from 'react';
import { fetchLegacyUsers } from '../api/legacyUserApi.js';
import { adaptLegacyUsersResponse } from '../adapters/userAdapter.js';

/**
 * The adapter runs at the boundary (right after the fetch), so no component ever
 * sees the legacy shape. The `cancelled` flag avoids setting state after unmount.
 */
export function useUsers() {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchLegacyUsers().then((response) => {
      if (!cancelled) setUsers(adaptLegacyUsersResponse(response));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return users;
}
