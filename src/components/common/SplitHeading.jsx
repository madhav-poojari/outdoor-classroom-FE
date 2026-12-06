// SplitHeading: a heading whose words slide up one by one when it scrolls into view,
// built from a list of parts so it can come straight from JSON.
// Example: <SplitHeading parts={[{ text: "This Isn’t Your" }, { text: "Average", style: "hl" }, { text: "Weekend." }]} />
//   style → "hl" (yellow highlight) or "muted" (grey); leave it out for plain text
//   parts can also be one plain string: parts="Real Educational Frameworks."
import { Fragment } from "react";
import Reveal from "./Reveal.jsx";
import SplitText from "./SplitText.jsx";

export default function SplitHeading({ as = "h2", className = "h2", style, parts }) {
  const list = typeof parts === "string" ? [{ text: parts }] : parts;
  let wordCount = 0; // keeps the word stagger running across parts

  return (
    <Reveal as={as} className={`${className} split`.trim()} style={style} fade={false}>
      {list.map((part, index) => {
        const start = wordCount;
        wordCount += part.text.split(" ").length;
        const words = <SplitText text={part.text} start={start} />;
        return (
          <Fragment key={index}>
            {index > 0 && " "}
            {part.style ? <span className={part.style}>{words}</span> : words}
          </Fragment>
        );
      })}
    </Reveal>
  );
}
