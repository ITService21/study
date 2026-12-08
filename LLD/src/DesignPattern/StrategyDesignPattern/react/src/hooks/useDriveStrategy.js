import { useState, useCallback } from 'react';
import { driveStrategies } from '../strategies/driveStrategies.js';

/**
 * Custom hook = the Context's state logic, reusable by any component.
 * It holds the CURRENT strategy key and lets the UI switch it at runtime
 * (the React version of setDriveStrategy()).
 */
export function useDriveStrategy(initialKey) {
  const [strategyKey, setStrategyKey] = useState(initialKey);

  const changeStrategy = useCallback((key) => {
    if (!driveStrategies[key]) {
      throw new Error(`Unknown drive strategy: ${key}`);
    }
    setStrategyKey(key);
  }, []);

  return { strategyKey, strategy: driveStrategies[strategyKey], changeStrategy };
}
