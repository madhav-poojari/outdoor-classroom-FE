// Frameworks: the dark folder-tab panel "Real Educational Frameworks." with the list of
// frameworks (CBSE, ICSE, IB…) appearing one after another.
// Old schools.html lines 169–186.
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitHeading from "../../../shared/components/SplitHeading.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";

export default function Frameworks({ content }) {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="stack">
          <div className="stack__tabs">
            {content.tabs.map((tab) => (
              <span key={tab.label} style={{ background: tab.background, color: tab.color }}>{tab.label}</span>
            ))}
          </div>

          {/* data-stickers: the CSS shrinks the corner sticker on phones */}
          <div className="stack__panel" style={{ background: "var(--ink)" }} data-stickers="">
            <p style={{ font: "700 12px var(--f-mono)", letterSpacing: ".14em", color: "#aaa", margin: 0 }}>{content.kicker}</p>
            <SplitHeading
              className=""
              style={{ font: "800 clamp(34px,5vw,64px)/1 var(--f-display)", letterSpacing: "-.04em", margin: "10px 0 0" }}
              parts={content.heading}
            />
            <p style={{ opacity: 0.75, maxWidth: "56ch", marginTop: 14 }}>{content.text}</p>
            <div className="frameworks">
              {content.items.map((name, index) => (
                // each one appears .05s after the one before
                <Reveal key={name} delay={index ? `${(index * 0.05).toFixed(2)}s` : undefined}>
                  <i></i>{name}
                </Reveal>
              ))}
            </div>
            <p className="hand" style={{ fontSize: 26, color: "var(--hl)", margin: "26px 0 0" }}>{content.note}</p>
            <Sticker name="certified-explorer" rotate={10} style={{ top: -50, right: 30, width: 120 }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
