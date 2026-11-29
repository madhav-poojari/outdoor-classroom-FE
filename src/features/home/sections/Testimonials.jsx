// Testimonials: "Stories Worth Telling". One real quote and two placeholders the client still has to supply.
// Old index.html lines 282–302.
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitText from "../../../shared/components/SplitText.jsx";
import Label from "../../../shared/components/Label.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";

// isPlaceholder = still waiting for real text from the client (shown greyed out).
const TESTIMONIALS = [
  { quote: "“I love the nature hikes! I learned so much about plants and animals ❤️”", avatar: "👦🏽", name: "Young explorer", program: "Nature hike", sticker: "nature-kid" },
  { quote: "[Parent testimonial — client to supply]", avatar: "?", name: "Name", program: "Program attended", isPlaceholder: true, delay: ".1s" },
  { quote: "[School / teacher testimonial — client to supply]", avatar: "?", name: "Name, School", program: "Program attended", isPlaceholder: true, delay: ".2s" },
];

export default function Testimonials() {
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="wrap center">
        <Label>Testimonials</Label>
        <Reveal as="h2" className="h2 split">
          <span className="muted"><SplitText text="Stories Worth Telling," /></span>{" "}
          <SplitText text="Voices Worth Hearing." start={3} />
        </Reveal>

        <div className="voices" style={{ textAlign: "left" }}>
          {TESTIMONIALS.map((testimonial) => (
            <Reveal
              as="figure"
              key={testimonial.quote}
              className={testimonial.isPlaceholder ? "tile voice voice--placeholder" : "tile voice tile--yellow"}
              delay={testimonial.delay}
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
