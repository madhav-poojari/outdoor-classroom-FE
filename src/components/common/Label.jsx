// Label: the small pill with a dot above section headings, e.g. "● Who it's for".
export default function Label({ children }) {
  return (
    <span className="label"><i></i>{children}</span>
  );
}
