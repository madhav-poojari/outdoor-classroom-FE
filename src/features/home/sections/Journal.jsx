// Journal: "Fresh from the trail", a strip of taped polaroids (placeholder stories for now).
// Old index.html lines 273–279. The stories come from home.json → journal (each with its own tilt).
import { PHOTO } from "../../../data/photos.js";
import SplitHeading from "../../../shared/components/SplitHeading.jsx";
import Label from "../../../shared/components/Label.jsx";
import Polaroid from "../../../shared/components/Polaroid.jsx";

// The tape colour cycles plain → blue → pink along the strip.
const TAPES = ["", "tape--blue", "tape--pink"];

export default function Journal({ content }) {
  return (
    <section className="section" id="journal" style={{ paddingBottom: 40 }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
        <div>
          <Label>{content.label}</Label>
          <SplitHeading parts={content.heading} />
        </div>
        <a className="arrow-link" href={content.link.href}>{content.link.label} <span>→</span></a>
      </div>

      <div className="journal-strip">
        {content.stories.map((story, index) => (
          <Polaroid
            key={story.caption}
            photo={PHOTO[story.photo]}
            caption={story.caption}
            date={story.month}
            rotate={story.rotate}
            tapeClass={TAPES[index % TAPES.length]}
            reveal
          />
        ))}
      </div>
    </section>
  );
}
