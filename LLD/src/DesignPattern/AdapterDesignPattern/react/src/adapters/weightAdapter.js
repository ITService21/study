/**
 * ROLE: Adaptee + Adapter for the video's example.
 *
 * babyWeightMachine is the Adaptee (it gives pounds).
 * toKgMachine() is the Adapter: it wraps the adaptee and exposes the Target
 * shape { getWeightInKg() } that the UI expects.
 */
export const POUND_TO_KG = 0.45;

export const babyWeightMachine = { getWeightInPound: () => 28 };

export const toKgMachine = (poundMachine) => ({
  getWeightInKg: () => Number((poundMachine.getWeightInPound() * POUND_TO_KG).toFixed(2)),
});
