/** ROLE: Concrete Strategy (a COMPONENT). Every form gets the same props: { onSubmit }. */
export function UpiForm({ onSubmit }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ method: 'UPI', upiId: new FormData(e.currentTarget).get('upiId') });
      }}
    >
      <input name="upiId" placeholder="name@bank" required /> <button>Pay with UPI</button>
    </form>
  );
}
