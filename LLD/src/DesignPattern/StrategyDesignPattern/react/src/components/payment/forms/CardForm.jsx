/**
 * ROLE: Concrete Strategy (a COMPONENT).
 * Demo only: it never collects a real card number. It just shows that each payment
 * method can render a completely different UI behind the same { onSubmit } contract.
 */
export function CardForm({ onSubmit }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ method: 'CARD', nameOnCard: new FormData(e.currentTarget).get('nameOnCard') });
      }}
    >
      <input name="nameOnCard" placeholder="Name on card" required /> <button>Pay by card</button>
      <div className="muted">(Demo form: the real card fields would come from the payment provider's SDK.)</div>
    </form>
  );
}
