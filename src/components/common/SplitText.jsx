// SplitText: wraps each word in spans so the CSS can slide words up one by one.
// Use it inside a <Reveal className="… split"> heading. "start" continues the stagger
// when a heading has several parts, e.g. a grey part (4 words) then a black part (start={4}).
import { Fragment } from "react";

export default function SplitText({ text, start = 0 }) {
  const words = text.split(" ");
  return words.map((word, index) => (
    <Fragment key={index}>
      <span className="wd">
        <span style={{ "--k": start + index }}>{word}</span>
      </span>
      {index < words.length - 1 && " "}
    </Fragment>
  ));
}
