// Hero: top of the Experiences page. "Short escapes to deep immersions.", a short intro
// and the row of place tags (Hyderabad, Bengaluru, Hampi…).
// Old programs.html (now public/old-programs.html) lines 16–25. Text and places come from pages/programs.json → hero.
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Label from "../../../components/common/Label.jsx";
import Sticker from "../../../components/common/Sticker.jsx";
import Tag from "../../../components/common/Tag.jsx";

export default function Hero({ content }) {
  return (
    <section className="page-hero">
      {/* data-stickers: the CSS shrinks these stickers on tablets and hides them on phones */}
      <div className="wrap center" data-stickers="">
        <Label>{content.label}</Label>
        <SplitHeading as="h1" parts={content.heading} />
        <Reveal as="p" className="lead">{content.lead}</Reveal>
        <Reveal className="places" style={{ justifyContent: "center" }}>
          {content.places.map((place) => <Tag key={place.text} colour={place.colour}>{place.text}</Tag>)}
        </Reveal>

        <Sticker name="climb-it" rotate={-10} style={{ top: 10, left: "2%", width: 130 }} />
        <Sticker name="under-the-stars" rotate={8} style={{ top: 40, right: "2%", width: 150 }} />
        <Sticker name="mud-approved" rotate={6} style={{ top: 200, right: "10%", width: 100 }} />
      </div>
    </section>
  );
}
