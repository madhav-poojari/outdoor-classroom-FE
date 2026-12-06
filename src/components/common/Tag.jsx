// Tag: a small coloured pill, e.g. "🧭 Leadership" or "⛺ Overnight camps".
// Example: <Tag colour="green">🌿 Nature</Tag>   colour = green / yellow / blue / pink / purple / orange
export default function Tag({ colour, children }) {
  return <span className={`tag tag--${colour}`}>{children}</span>;
}
