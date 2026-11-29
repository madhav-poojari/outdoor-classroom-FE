// Polaroid: a tilted photo with a strip of tape and a handwritten caption.
// Example: <Polaroid photo={PHOTO.climb} caption="First climb!" rotate={5} date="Nov" reveal />
//   tapeClass  → "tape--blue" / "tape--pink" for coloured tape
//   tapeStyle  → move or rotate the tape
//   date       → small date tag in the corner (optional)
//   reveal     → fade in on scroll
import { img } from "../../data/photos.js";
import Reveal from "./Reveal.jsx";

export default function Polaroid({ photo, caption, rotate = 0, tapeClass = "", tapeStyle, date, reveal = false }) {
  const content = (
    <>
      <span className={`tape ${tapeClass}`.trim()} style={tapeStyle}></span>
      {date && <span className="date">{date}</span>}
      <img src={img(photo)} alt="" loading="lazy" />
      <figcaption>{caption}</figcaption>
    </>
  );

  const style = { "--r": `${rotate}deg` };

  if (reveal) {
    return <Reveal as="figure" className="polaroid" style={style}>{content}</Reveal>;
  }
  return <figure className="polaroid" style={style}>{content}</figure>;
}
