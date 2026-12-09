/**
 * ROLE: Adaptee. A made-up OLD button component (think of a third-party library)
 * that we cannot edit. Its props do not match our design system:
 * it wants `text`, `clickHandler` and `kind` ('P' or 'S') instead of
 * `children`, `onClick` and `variant`.
 */
export function LegacyButton({ text, clickHandler, kind }) {
  const style = kind === 'P' ? { background: '#2563eb', color: '#fff' } : { background: '#e5e7eb' };
  return (
    <button type="button" style={{ ...style, border: 0, borderRadius: 4, padding: '.35rem .8rem', marginRight: '.5rem' }} onClick={clickHandler}>
      {text}
    </button>
  );
}
