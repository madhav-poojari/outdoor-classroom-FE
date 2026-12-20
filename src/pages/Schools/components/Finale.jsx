// Finale: "What If Learning Felt More Alive?", the call to action before the footer.
// Old schools.html lines 223–231.
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Sticker from "../../../components/common/Sticker.jsx";

export default function Finale({ content }) {
  return (
    // data-stickers: the CSS shrinks these corner stickers on phones
    <section className="finale" data-stickers="">
      <SplitHeading className="" parts={content.heading} />

      <Reveal as="p" className="finale__lines">
        <span>{content.text}</span>
      </Reveal>

      <Reveal style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <a className="pill-btn magnetic" href={content.primaryButton.href}>{content.primaryButton.label}</a>
        <a className="ghost-btn" href={content.secondaryButton.href} style={{ color: "#fff" }}>{content.secondaryButton.label}</a>
      </Reveal>

      <Sticker name="learning-happens-outside" rotate={-10} style={{ top: 30, left: "5%", width: 130 }} />
      <Sticker name="high-five" rotate={8} style={{ bottom: 40, right: "6%", width: 120 }} />
    </section>
  );
}
