// Resume: "Our Resume Is Slightly Unusual". A notebook page with two polaroids,
// a list of torn-paper achievements and the "1000+ people" counter.
// Old index.html lines 248–270.
import { PHOTO } from "../../../data/photos.js";
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitText from "../../../shared/components/SplitText.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";
import Polaroid from "../../../shared/components/Polaroid.jsx";
import CountUp from "../../../shared/components/CountUp.jsx";

const ACHIEVEMENTS = [
  "Sleep in tents voluntarily.",
  "Wake up at 4AM and somehow enjoy it.",
  "Forget their phones for entire weekends.",
  "Learn to build fires.",
  "Climb things they were scared of.",
  "Trust complete strangers.",
  "Discover confidence they didn’t know they had.",
];

export default function Resume() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        {/* data-stickers: the CSS shrinks these corner stickers on phones */}
        <div className="notebook center" data-stickers="">
          <span className="boxed">our resume</span>
          <Reveal as="h2" className="h2 split">
            <SplitText text="Our Resume Is" />{" "}
            <span className="hl"><SplitText text="Slightly" start={3} /></span>{" "}
            <SplitText text="Unusual." start={4} />
          </Reveal>
          <p className="handlead">We’ve helped people…</p>

          <div className="resume">
            <Polaroid
              photo={PHOTO.starsTent}
              caption="night 1, no signal"
              rotate={-6}
              tapeClass="tape--blue"
              tapeStyle={{ top: -10, left: -14, transform: "rotate(-35deg)" }}
            />
            <Reveal className="resume__list">
              {ACHIEVEMENTS.map((item) => <span className="torn" key={item}>{item}</span>)}
            </Reveal>
            <Polaroid
              photo={PHOTO.climb}
              caption="she made it up!"
              rotate={5}
              tapeStyle={{ top: -10, right: -14, transform: "rotate(35deg)" }}
            />
          </div>

          <p className="resume__count">
            And somewhere along the way… we’ve created experiences for <CountUp as="b" value={1000} /> people and counting.
          </p>

          <Sticker name="stay-curious" rotate={-12} style={{ top: -40, left: "4%", width: 120 }} />
          <Sticker name="mud-approved" rotate={8} style={{ bottom: -30, right: "5%", width: 140 }} />
        </div>
      </div>
    </section>
  );
}
