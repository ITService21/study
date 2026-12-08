import { UpiForm } from './forms/UpiForm.jsx';
import { CardForm } from './forms/CardForm.jsx';
import { WalletForm } from './forms/WalletForm.jsx';

/**
 * Registry: payment method -> component. This replaces
 *   {method === 'UPI' ? <UpiForm/> : method === 'CARD' ? <CardForm/> : <WalletForm/>}
 * Adding Net Banking = one new component + one line here.
 */
export const paymentFormStrategies = Object.freeze({
  UPI: { label: 'UPI', Component: UpiForm },
  CARD: { label: 'Card', Component: CardForm },
  WALLET: { label: 'Wallet', Component: WalletForm },
});
