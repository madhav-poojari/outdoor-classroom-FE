// Testimonials: "Stories Worth Telling". One real quote and two placeholders the client still has to supply.
// Old index.html lines 282–302. The quotes come from home.json → testimonials.
// isPlaceholder = still waiting for real text from the client (shown greyed out).
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitHeading from "../../../shared/components/SplitHeading.jsx";
import Label from "../../../shared/components/Label.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";

// Cards fade in one after another.
const DELAYS = [undefined, ".1s", ".2s"];

export default function Testimonials({ content }) {
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="wrap center">
        <Label>{content.label}</Label>
        <SplitHeading parts={content.heading} />

        <div className="voices" style={{ textAlign: "left" }}>
          {content.items.map((testimonial, index) => (
            <Reveal
              as="figure"
              key={testimonial.quote}
              className={testimonial.isPlaceholder ? "tile voice voice--placeholder" : "tile voice tile--yellow"}
              delay={DELAYS[index]}
            >
              <blockquote>{testimonial.quote}</blockquote>
              <footer>
                <i>{testimonial.avatar}</i>
                <span><b>{testimonial.name}</b><br />{testimonial.program}</span>
              </footer>
              {testimonial.sticker && (
                <Sticker name={testimonial.sticker} rotate={10} style={{ width: 74, right: 16, bottom: 16 }} />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
