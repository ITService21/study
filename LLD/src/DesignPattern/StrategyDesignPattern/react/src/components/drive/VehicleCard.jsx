import { useDriveStrategy } from '../../hooks/useDriveStrategy.js';
import { DriveModeSelector } from './DriveModeSelector.jsx';

/**
 * ROLE: Context. The card does not know HOW any vehicle drives; it calls
 * strategy.drive(). Its default strategy is INJECTED through props
 * (the React equivalent of constructor injection).
 */
export function VehicleCard({ name, defaultStrategy }) {
  const { strategyKey, strategy, changeStrategy } = useDriveStrategy(defaultStrategy);

  return (
    <div className="card">
      <strong>{name}</strong>
      <div>{strategy.drive()}</div>
      <DriveModeSelector value={strategyKey} onChange={changeStrategy} />
    </div>
  );
}
