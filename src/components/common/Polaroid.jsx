// Polaroid: a tilted photo with a strip of tape and a handwritten caption.
// Example: <Polaroid photo={PHOTO.climb} caption="First climb!" rotate={5} date="Nov" reveal />
//   tapeClass  → "tape--blue" / "tape--pink" for coloured tape, or a list for several tapes: ["", "tape--blue"]
//   tapeStyle  → move or rotate the tape
//   src        → a full photo address (e.g. from an album), used instead of "photo"
//   date       → small date tag in the corner (optional)
//   alt        → describe the photo (empty = decorative)
//   style      → extra style, e.g. a position; any other prop (like data-depth) goes onto the <figure>
//   reveal     → fade in on scroll
import { img } from "../../constants/photos.js";
import Reveal from "./Reveal.jsx";

export default function Polaroid({ photo, src, caption, rotate = 0, tapeClass = "", tapeStyle, date, alt = "", style, reveal = false, ...rest }) {
  const tapeClasses = Array.isArray(tapeClass) ? tapeClass : [tapeClass];

  const content = (
    <>
      {tapeClasses.map((tape, index) => (
        <span key={index} className={`tape ${tape}`.trim()} style={tapeStyle}></span>
      ))}
      {date && <span className="date">{date}</span>}
      <img src={src || img(photo)} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </>
  );

  const figureStyle = { "--r": `${rotate}deg`, ...style };

  if (reveal) {
    return <Reveal as="figure" className="polaroid" style={figureStyle} {...rest}>{content}</Reveal>;
  }
  return <figure className="polaroid" style={figureStyle} {...rest}>{content}</figure>;
}
