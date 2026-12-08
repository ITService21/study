/** ROLE: Concrete Strategy (a COMPONENT) with no input at all — still the same contract. */
export function WalletForm({ onSubmit }) {
  return <button onClick={() => onSubmit({ method: 'WALLET' })}>Pay from wallet</button>;
}
