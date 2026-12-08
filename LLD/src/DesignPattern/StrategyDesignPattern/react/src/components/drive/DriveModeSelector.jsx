import { driveStrategies } from '../../strategies/driveStrategies.js';

/** A dumb (presentational) component: it only renders the choices and reports a change. */
export function DriveModeSelector({ value, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {Object.entries(driveStrategies).map(([key, s]) => (
        <option key={key} value={key}>
          {s.label}
        </option>
      ))}
    </select>
  );
}
