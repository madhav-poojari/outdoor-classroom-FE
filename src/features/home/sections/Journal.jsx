// Journal: "Fresh from the trail", a strip of taped polaroids (placeholder stories for now).
// Old index.html lines 273–279.
import { PHOTO } from "../../../data/photos.js";
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitText from "../../../shared/components/SplitText.jsx";
import Label from "../../../shared/components/Label.jsx";
import Polaroid from "../../../shared/components/Polaroid.jsx";

// Placeholder stories until the real Photo Journal exists.
const STORIES = [
  { photo: PHOTO.hampi, caption: "Hues of Hampi", month: "Dec" },
  { photo: PHOTO.campfireNight, caption: "Campfire stories", month: "Nov" },
  { photo: PHOTO.climb, caption: "First climb!", month: "Nov" },
  { photo: PHOTO.starsTent, caption: "Starry Night", month: "Oct" },
  { photo: PHOTO.farmBoy, caption: "Muddy Boots", month: "Oct" },
  { photo: PHOTO.meghBridge, caption: "Living roots", month: "Sep" },
  { photo: PHOTO.bug, caption: "Bug detectives", month: "Sep" },
];

// Each polaroid gets its own tilt, and the tape colour cycles plain → blue → pink.
const TILTS = [-4, 3, -2, 5, -5, 2, -3];
const TAPES = ["", "tape--blue", "tape--pink"];

export default function Journal() {
  return (
    <section className="section" id="journal" style={{ paddingBottom: 40 }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
        <div>
          <Label>Photo journal</Label>
          <Reveal as="h2" className="h2 split">
            <span className="muted"><SplitText text="Fresh from" /></span>{" "}
            <SplitText text="the trail." start={2} />
          </Reveal>
        </div>
        <a className="arrow-link" href="#">Open the photo journal <span>→</span></a>
      </div>

      <div className="journal-strip">
        {STORIES.map((story, index) => (
          <Polaroid
            key={story.caption}
            photo={story.photo}
            caption={story.caption}
            date={story.month}
            rotate={TILTS[index]}
            tapeClass={TAPES[index % TAPES.length]}
            reveal
          />
        ))}
      </div>
    </section>
  );
}
