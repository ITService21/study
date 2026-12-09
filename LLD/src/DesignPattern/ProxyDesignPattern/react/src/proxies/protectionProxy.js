/**
 * ROLE: Proxy (protection). Same interface as employeeApi; checks the role first.
 * A denied call never reaches the real API.
 * (In a real app the server must check too: client-side checks are only for UX.)
 */
const permissions = { get: ['ADMIN', 'USER'], remove: ['ADMIN'] };

export function createProtectionProxy(api) {
  return {
    async get(role, id) {
      if (!permissions.get.includes(role)) throw new Error(`Access denied: ${role} cannot read`);
      return api.get(role, id);
    },
    async remove(role, id) {
      if (!permissions.remove.includes(role)) throw new Error(`Access denied: ${role} cannot delete`);
      return api.remove(role, id);
    },
  };
}
