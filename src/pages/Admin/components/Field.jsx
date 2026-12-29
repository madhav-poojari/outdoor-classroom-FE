// Field: a form label with its input inside, and an optional hint under it.
// Example: <Field label="City" hint="Where it happens"><input name="city" required /></Field>
export default function Field({ label, hint, wide = false, children }) {
  return (
    <label className={wide ? "adm-field adm-field--wide" : "adm-field"}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}
