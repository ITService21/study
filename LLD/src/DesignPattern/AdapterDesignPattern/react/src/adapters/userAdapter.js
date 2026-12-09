/**
 * ROLE: Adapter (API response adapter, also called a mapper or a DTO -> view-model mapper).
 *
 * Components depend only on the Target shape: { id, fullName, joinedOn, isActive }.
 * If the backend renames a field, ONLY this file changes, not every component.
 */
export function adaptLegacyUser(row) {
  return {
    id: row.user_id,
    fullName: `${row.first_name} ${row.last_name}`,
    joinedOn: new Date(row.created_at).toLocaleDateString('en-IN'),
    isActive: row.status_code === 1,
  };
}

export const adaptLegacyUsersResponse = (response) => response.data.user_list.map(adaptLegacyUser);
