// OutdoorLab: case study "What If The School Campus Became The Classroom?". A numbered timeline
// of phases (text + taped polaroid) and three coloured result tiles.
// Old schools.html lines 188–221.
import { PHOTO } from "../../../constants/photos.js";
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Polaroid from "../../../components/common/Polaroid.jsx";

// Result tiles fade in one after another.
const RESULT_DELAYS = [undefined, ".1s", ".2s"];

export default function OutdoorLab({ content }) {
  return (
    <section className="section" style={{ paddingTop: 20 }}>
      <div className="wrap center">
        <span className="boxed">{content.kicker}</span>
        <SplitHeading parts={content.heading} />
        <p className="handlead">{content.intro}</p>

        <div className="timeline">
          {content.phases.map((phase, index) => (
            <PhaseCard key={phase.title} phase={phase} number={index + 1} />
          ))}
        </div>

        <p className="hand" style={{ fontSize: 28, margin: "0 0 6px" }}>{content.resultLabel}</p>
        <div className="result" style={{ textAlign: "left" }}>
          {content.results.map((result, index) => (
            <Reveal key={result.text} className={`tile tile--${result.colour}`} delay={RESULT_DELAYS[index]}>
              {result.text}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// One step of the timeline. "number" shows in the big circle (the CSS reads data-n).
function PhaseCard({ phase, number }) {
  return (
    <Reveal className="phase" data-n={number}>
      <div className="phase__text">
        <small>Phase {number}</small>
        <h3>{phase.title}</h3>
        <p>{phase.text}</p>
      </div>
      <Polaroid photo={PHOTO[phase.photo]} caption={phase.caption} rotate={phase.rotate} tapeClass={phase.tapes} />
    </Reveal>
  );
}
