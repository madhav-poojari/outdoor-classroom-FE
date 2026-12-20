// Resume: "Our Resume Is Slightly Unusual". A notebook page with two polaroids,
// a list of torn-paper achievements and the "1000+ people" counter.
// Old index.html lines 248–270. Text and photos come from home.json → resume.
import { PHOTO } from "../../../constants/photos.js";
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Sticker from "../../../components/common/Sticker.jsx";
import Polaroid from "../../../components/common/Polaroid.jsx";
import CountUp from "../../../components/common/CountUp.jsx";

export default function Resume({ content }) {
  const [leftPhoto, rightPhoto] = content.photos; // one each side of the list

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        {/* data-stickers: the CSS shrinks these corner stickers on phones */}
        <div className="notebook center" data-stickers="">
          <span className="boxed">{content.kicker}</span>
          <SplitHeading parts={content.heading} />
          <p className="handlead">{content.lead}</p>

          <div className="resume">
            <ResumePhoto photo={leftPhoto} />
            <Reveal className="resume__list">
              {content.achievements.map((item) => <span className="torn" key={item}>{item}</span>)}
            </Reveal>
            <ResumePhoto photo={rightPhoto} />
          </div>

          <p className="resume__count">
            {content.count.before} <CountUp as="b" value={content.count.value} /> {content.count.after}
          </p>

          <Sticker name="stay-curious" rotate={-12} style={{ top: -40, left: "4%", width: 120 }} />
          <Sticker name="mud-approved" rotate={8} style={{ bottom: -30, right: "5%", width: 140 }} />
        </div>
      </div>
    </section>
  );
}

function ResumePhoto({ photo }) {
  return (
    <Polaroid
      photo={PHOTO[photo.photo]}
      caption={photo.caption}
      rotate={photo.rotate}
      tapeClass={photo.tape}
      tapeStyle={photo.tapePosition}
    />
  );
}
