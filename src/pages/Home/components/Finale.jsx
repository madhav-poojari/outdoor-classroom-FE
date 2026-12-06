// Finale: "You've Been Indoors Long Enough", the last call to action before the footer.
// Old index.html lines 305–315. Text comes from home.json → finale.
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Sticker from "../../../components/common/Sticker.jsx";

export default function Finale({ content }) {
  return (
    // data-stickers: the CSS shrinks these corner stickers on phones
    <section className="finale" data-stickers="">
      <SplitHeading className="" parts={content.heading} />

      <Reveal className="finale__lines">
        {content.lines.map((line) => <span key={line}>{line}</span>)}
      </Reveal>

      <Reveal as="a" className="pill-btn magnetic" href={content.button.href}>{content.button.label}</Reveal>

      <Sticker name="find-your-own-path" rotate={-10} style={{ top: 30, left: "5%", width: 120 }} />
      <Sticker name="butterfly" rotate={14} style={{ bottom: 60, right: "8%", width: 80 }} />
    </section>
  );
}
