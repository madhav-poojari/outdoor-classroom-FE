// Hero: top of the Calendar page. "Join us for the upcoming adventures." and a short intro.
// Old calendar.html (now public/old-calendar.html) lines 4–10. Text comes from pages/calendar.json → hero.
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Label from "../../../components/common/Label.jsx";
import Sticker from "../../../components/common/Sticker.jsx";

export default function Hero({ content }) {
  return (
    <section className="page-hero">
      {/* data-stickers: the CSS shrinks these stickers on tablets and hides them on phones */}
      <div className="wrap center" data-stickers="">
        <Label>{content.label}</Label>
        <SplitHeading as="h1" parts={content.heading} />
        <Reveal as="p" className="lead">{content.lead}</Reveal>

        <Sticker name="under-the-stars" rotate={-8} style={{ top: 20, left: "3%", width: 140 }} />
        <Sticker name="campfire-stories" rotate={10} style={{ top: 10, right: "6%", width: 100 }} />
      </div>
    </section>
  );
}
