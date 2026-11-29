// IntroGrid: the bento grid under the hero. Quick-question checklist, "Who we are" with the
// rotating line, three counters, a photo tile and "Since 2014".
// Old index.html lines 100–147.
import { useEffect, useRef, useState } from "react";
import { PHOTO, img } from "../../../data/photos.js";
import Reveal from "../../../shared/components/Reveal.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";
import CountUp from "../../../shared/components/CountUp.jsx";
import { REDUCED_MOTION } from "../../../shared/utils/motion.js";
import Checklist from "./Checklist.jsx";

export default function IntroGrid() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="bento">
          <Checklist />

          <Reveal className="tile tile--dark span-2" delay=".1s">
            <span className="kicker">Who we are</span>
            <h3 style={{ fontSize: "clamp(30px,3.4vw,48px)" }}>We Don’t Plan Trips.</h3>
            <p style={{ margin: 0, opacity: 0.75 }}>We create moments where people…</p>
            <RotatingLine />
            <p className="hand" style={{ fontSize: 22, margin: "6px 0 0", opacity: 0.8 }}>Some lessons simply cannot be learned indoors.</p>
            <Sticker name="learning-happens-outside" rotate={12} style={{ width: 110, right: 22, top: -8 }} />
          </Reveal>

          <Reveal className="tile tile--green" delay=".15s">
            <CountUp as="p" className="stat" value={1000} />
            <p>people who stepped outside with us</p>
          </Reveal>

          <Reveal className="tile tile--photo" delay=".2s">
            <img src={img(PHOTO.kidsDrawing)} alt="Children drawing outdoors" />
            <Sticker name="certified-explorer" rotate={-10} style={{ width: 84, right: 14, top: 14 }} />
          </Reveal>

          <Reveal className="tile tile--yellow" delay=".1s">
            <CountUp as="p" className="stat" value={150} />
            <p>programs designed &amp; run</p>
          </Reveal>

          <Reveal className="tile tile--purple" delay=".15s">
            <CountUp as="p" className="stat" value={50} />
            <p>camps under the stars</p>
          </Reveal>

          <Reveal className="tile span-2" delay=".2s">
            <span className="kicker">Learning beyond the classroom</span>
            <h3>We’re a learning company that happens to work outdoors.</h3>
            <p style={{ margin: 0, color: "#555" }}>
              Since 2014, our educators, climbers and naturalists have turned forests, farms, forts and mountains across India into classrooms — for kids, schools, families and teams.
            </p>
            <p style={{ margin: "16px 0 0" }}><a className="arrow-link" href="#">Our story <span>→</span></a></p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- "moments" line ---------------------------- */

const MOMENTS = [
  "Discover confidence.",
  "Learn through doing.",
  "Work together naturally.",
  "Disconnect from routine.",
  "Reconnect with the world around them.",
  "Realise they’re capable of much more than they thought.",
];

// Shows one line from MOMENTS, and every 2.4 seconds blurs it out and the next one in.
function RotatingLine() {
  const [index, setIndex] = useState(0);
  const textRef = useRef(null);

  useEffect(() => {
    function showNext() {
      setIndex((current) => (current + 1) % MOMENTS.length);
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
  }, []);

  return (
    <p className="rotator" aria-live="polite">
      <span ref={textRef}>{MOMENTS[index]}</span>
    </p>
  );
}
