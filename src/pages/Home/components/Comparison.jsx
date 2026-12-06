// Comparison: "Spot the difference", Most weekends vs Our weekends.
// Old index.html lines 223–245. Text and photos come from home.json → comparison.
import { PHOTO, img } from "../../../constants/photos.js";
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Label from "../../../components/common/Label.jsx";
import Sticker from "../../../components/common/Sticker.jsx";

export default function Comparison({ content }) {
  const { most, ours } = content;

  return (
    <section className="section">
      <div className="wrap center">
        <Label>{content.label}</Label>
        <SplitHeading parts={content.heading} />

        <div className="versus" style={{ textAlign: "left" }}>
          <Reveal className="tile most">
            <span className="kicker">{most.title}</span>
            <ul>
              {most.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Reveal>

          <Reveal className="tile tile--green ours" delay=".12s">
            <span className="kicker">{ours.title}</span>
            <ul>
              {ours.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="strip">
              {ours.photos.map((photo) => <img key={photo} src={img(PHOTO[photo])} alt="" />)}
            </div>
            <Sticker name="campfire-stories" rotate={10} style={{ width: 90, right: 20, top: 16 }} />
          </Reveal>
        </div>

        <p className="hand" style={{ fontSize: 28, marginTop: 22 }}>{content.note}</p>
      </div>
    </section>
  );
}
