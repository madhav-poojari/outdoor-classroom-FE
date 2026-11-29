// Finale: "You've Been Indoors Long Enough", the last call to action before the footer.
// Old index.html lines 305–315.
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitText from "../../../shared/components/SplitText.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";

const LINES = [
  "The mountains are still there.",
  "The forests are still growing.",
  "The rivers still flow.",
  "The world is ridiculously interesting.",
  "You just have to step outside.",
];

export default function Finale() {
  return (
    // data-stickers: the CSS shrinks these corner stickers on phones
    <section className="finale" data-stickers="">
      <Reveal as="h2" className="split">
        <SplitText text="You’ve Been Indoors Long Enough." />
      </Reveal>

      <Reveal className="finale__lines">
        {LINES.map((line) => <span key={line}>{line}</span>)}
      </Reveal>

      <Reveal as="a" className="pill-btn magnetic" href="/programs.html">Find Your Next Experience →</Reveal>

      <Sticker name="find-your-own-path" rotate={-10} style={{ top: 30, left: "5%", width: 120 }} />
      <Sticker name="butterfly" rotate={14} style={{ bottom: 60, right: "8%", width: 80 }} />
    </section>
  );
}
