import { LegacyButton } from './LegacyButton.jsx';

const VARIANT_TO_KIND = { primary: 'P', secondary: 'S' };

/**
 * ROLE: Adapter component. The app uses <Button variant onClick>children</Button>
 * (the Target props). This wrapper translates those props into what LegacyButton
 * understands. Replacing the library later means changing only this file.
 */
export function Button({ variant = 'secondary', onClick, children }) {
  return <LegacyButton text={children} clickHandler={onClick} kind={VARIANT_TO_KIND[variant] ?? 'S'} />;
}
