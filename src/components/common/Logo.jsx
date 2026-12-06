// Logo: the Outdoor Classroom mark (yellow sun + line-art mountains).
// Lines use the text colour by default; pass strokeColor to force one (e.g. on the curtain).
export default function Logo({ strokeColor = "currentColor" }) {
  return (
    <svg viewBox="0 0 410 300" aria-hidden="true">
      <circle cx="122" cy="100" r="92" fill="#FDB833" />
      <g className="stroke" fill="none" stroke={strokeColor} strokeWidth="11" strokeLinejoin="miter" strokeLinecap="butt">
        <path d="M6 296L120 110l16 26 78-114 138 274" />
        <path d="M88 296l76-124" />
        <path d="M84 294.5h270" />
        <path d="M296 76l104 204" />
      </g>
    </svg>
  );
}
