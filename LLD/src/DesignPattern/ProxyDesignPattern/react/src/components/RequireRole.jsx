/**
 * A protection proxy for UI: it renders its children only for the allowed roles
 * (the same idea as a protected route guard in React Router).
 */
export function RequireRole({ role, allowed, children, fallback = null }) {
  return allowed.includes(role) ? children : fallback;
}
