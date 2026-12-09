/**
 * ROLE: Client. It needs kilograms and knows only the Target: getWeightInKg().
 */
export function WeightDisplay({ machine, label }) {
  return (
    <div className="card">
      <strong>{label}</strong>
      <div>{machine.getWeightInKg()} kg</div>
    </div>
  );
}
