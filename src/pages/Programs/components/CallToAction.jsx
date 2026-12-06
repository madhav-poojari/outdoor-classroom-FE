// CallToAction: the two tiles at the bottom — "Can't find the one?" (build a custom journey)
// and "Next up" (open the calendar).
// Old programs.html lines 49–65. Text comes from pages/programs.json → cta.custom and cta.calendar.
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";

export default function CallToAction({ content }) {
  const { custom, calendar } = content;

  return (
    <section className="section">
      <div className="wrap">
        <div className="bento">
          <Reveal className="tile tile--dark span-3">
            <span className="kicker">{custom.kicker}</span>
            <SplitHeading as="h3" className="" style={{ fontSize: "clamp(28px,3.4vw,46px)" }} parts={custom.heading} />
            <p style={{ opacity: 0.75, maxWidth: "52ch" }}>{custom.text}</p>
            <a className="pill-btn magnetic" href={custom.button.href} style={{ marginTop: 10 }}>{custom.button.label}</a>
          </Reveal>

          <Reveal
            className="tile tile--yellow"
            delay=".1s"
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <span className="kicker">{calendar.kicker}</span>
            <h3>{calendar.heading}</h3>
            <a className="arrow-link" href={calendar.link.href}>{calendar.link.label} <span>→</span></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
