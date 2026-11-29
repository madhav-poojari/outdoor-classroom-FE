// Comparison: "Spot the difference", Most weekends vs Our weekends.
// Old index.html lines 223–245.
import { PHOTO, img } from "../../../data/photos.js";
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitText from "../../../shared/components/SplitText.jsx";
import Label from "../../../shared/components/Label.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";

const MOST_WEEKENDS = [
  "Wake up late.",
  "Scroll Instagram.",
  "Order food.",
  "Watch Netflix.",
  "Sleep.",
  "Forget entire weekend by Monday.",
];

const OUR_WEEKENDS = [
  "Wake up in the mountains.",
  "Cook over fire.",
  "Cross rivers.",
  "Learn survival skills.",
  "Meet strangers who become friends.",
  "Sleep under stars.",
  "Remember it forever.",
];

const OUR_PHOTOS = [PHOTO.campfireNight, PHOTO.hikeTrail, PHOTO.starsMan];

export default function Comparison() {
  return (
    <section className="section">
      <div className="wrap center">
        <Label>Spot the difference</Label>
        <Reveal as="h2" className="h2 split">
          <SplitText text="This Isn’t Your" />{" "}
          <span className="hl"><SplitText text="Average" start={3} /></span>{" "}
          <SplitText text="Weekend." start={4} />
        </Reveal>

        <div className="versus" style={{ textAlign: "left" }}>
          <Reveal className="tile most">
            <span className="kicker">Most weekends</span>
            <ul>
              {MOST_WEEKENDS.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Reveal>

          <Reveal className="tile tile--green ours" delay=".12s">
            <span className="kicker">Our weekends</span>
            <ul>
              {OUR_WEEKENDS.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="strip">
              {OUR_PHOTOS.map((photo) => <img key={photo} src={img(photo)} alt="" />)}
            </div>
            <Sticker name="campfire-stories" rotate={10} style={{ width: 90, right: 20, top: 16 }} />
          </Reveal>
        </div>

        <p className="hand" style={{ fontSize: 28, marginTop: 22 }}>One of these is significantly more memorable.</p>
      </div>
    </section>
  );
}
