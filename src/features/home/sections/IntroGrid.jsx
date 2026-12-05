// IntroGrid: the bento grid under the hero. Quick-question checklist, "Who we are" with the
// rotating line, three counters, a photo tile and "Since 2014".
// Old index.html lines 100–147. Text and numbers come from home.json → intro.
import { useEffect, useRef, useState } from "react";
import { PHOTO, img } from "../../../data/photos.js";
import Reveal from "../../../shared/components/Reveal.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";
import CountUp from "../../../shared/components/CountUp.jsx";
import { REDUCED_MOTION } from "../../../shared/utils/motion.js";
import Checklist from "./Checklist.jsx";

export default function IntroGrid({ content }) {
  const { whoWeAre, stats, photo, story } = content;
  // The grid order is fixed by the CSS: first counter, photo tile, then the other two counters.
  const [firstStat, ...otherStats] = stats;

  return (
    <section className="section">
      <div className="wrap">
        <div className="bento">
          <Checklist content={content.checklist} />

          <Reveal className="tile tile--dark span-2" delay=".1s">
            <span className="kicker">{whoWeAre.kicker}</span>
            <h3 style={{ fontSize: "clamp(30px,3.4vw,48px)" }}>{whoWeAre.heading}</h3>
            <p style={{ margin: 0, opacity: 0.75 }}>{whoWeAre.lead}</p>
            <RotatingLine lines={whoWeAre.moments} />
            <p className="hand" style={{ fontSize: 22, margin: "6px 0 0", opacity: 0.8 }}>{whoWeAre.note}</p>
            <Sticker name="learning-happens-outside" rotate={12} style={{ width: 110, right: 22, top: -8 }} />
          </Reveal>

          <StatTile stat={firstStat} />

          <Reveal className="tile tile--photo" delay=".2s">
            <img src={img(PHOTO[photo.photo])} alt={photo.alt} />
            <Sticker name="certified-explorer" rotate={-10} style={{ width: 84, right: 14, top: 14 }} />
          </Reveal>

          {otherStats.map((stat) => <StatTile key={stat.label} stat={stat} />)}

          <Reveal className="tile span-2" delay=".2s">
            <span className="kicker">{story.kicker}</span>
            <h3>{story.heading}</h3>
            <p style={{ margin: 0, color: "#555" }}>{story.text}</p>
            <p style={{ margin: "16px 0 0" }}><a className="arrow-link" href={story.link.href}>{story.link.label} <span>→</span></a></p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// A coloured tile with a number that counts up, e.g. "1,000+ people who stepped outside with us".
function StatTile({ stat }) {
  return (
    <Reveal className={`tile tile--${stat.colour}`} delay={stat.delay}>
      <CountUp as="p" className="stat" value={stat.value} />
      <p>{stat.label}</p>
    </Reveal>
  );
}

/* ---------------------------- "moments" line ---------------------------- */

// Shows one of "lines", and every 2.4 seconds blurs it out and the next one in.
function RotatingLine({ lines }) {
  const [index, setIndex] = useState(0);
  const textRef = useRef(null);

  useEffect(() => {
    function showNext() {
      setIndex((current) => (current + 1) % lines.length);
    }

    const timer = setInterval(() => {
      if (REDUCED_MOTION) {
        showNext();
        return;
      }
      const text = textRef.current;
      const fadeOut = text.animate(
        [{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: "translateY(-14px)", filter: "blur(6px)" }],
        { duration: 280, fill: "forwards" }
      );
      fadeOut.onfinish = () => {
        showNext();
        text.animate(
          [{ opacity: 0, transform: "translateY(14px)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }],
          { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }
        );
      };
    }, 2400);

    return () => clearInterval(timer);
  }, [lines]);

  return (
    <p className="rotator" aria-live="polite">
      <span ref={textRef}>{lines[index]}</span>
    </p>
  );
}
