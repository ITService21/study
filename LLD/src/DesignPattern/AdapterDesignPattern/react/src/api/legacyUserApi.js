/**
 * ROLE: Adaptee. A made-up OLD backend API. Its response shape does not match the UI:
 * snake_case keys, the name split in two, the date as a string, the status as a number.
 */
const rows = [
  { user_id: 7, first_name: 'Ravi', last_name: 'Kumar', created_at: '2023-04-11T09:30:00Z', status_code: 1 },
  { user_id: 9, first_name: 'Zoya', last_name: 'Khan', created_at: '2024-01-02T18:05:00Z', status_code: 0 },
  { user_id: 12, first_name: 'Aarav', last_name: 'Shah', created_at: '2022-11-23T06:15:00Z', status_code: 1 },
];

export function fetchLegacyUsers() {
  return new Promise((resolve) => setTimeout(() => resolve({ data: { user_list: rows } }), 300));
}
