// Gap: "The Skills Students Need Are Often The Skills Schools Struggle To Teach."
// Two cards side by side: inside a classroom vs outside the classroom.
// Old schools.html lines 33–52.
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitHeading from "../../../shared/components/SplitHeading.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";

export default function Gap({ content }) {
  return (
    <section className="section" style={{ paddingTop: 20 }}>
      <div className="wrap center">
        <span className="boxed">{content.kicker}</span>
        <SplitHeading parts={content.heading} />

        <div className="inout" style={{ textAlign: "left" }}>
          <Reveal className="inout__in">
            <h3>{content.inside.title}</h3>
            <ul>
              {content.inside.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Reveal>

          {/* data-stickers: the CSS shrinks the corner sticker on phones */}
          <Reveal className="inout__out" delay=".15s" data-stickers="">
            <h3>{content.outside.title}</h3>
            <ul className="resume__list" style={{ justifyContent: "flex-start", marginTop: 18 }}>
              {content.outside.items.map((item) => <li className="torn" key={item}>{item}</li>)}
            </ul>
            <p className="hand" style={{ fontSize: 26, marginTop: 22 }}>{content.outside.note}</p>
            <Sticker name="stay-curious" rotate={10} style={{ top: -40, right: 0, width: 110 }} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
