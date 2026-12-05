// Hero: top of the Schools page. "Education Should Be Experienced" in a box, with tag pins,
// sticky notes and two polaroids around it that drift with the mouse (data-depth).
// Old schools.html (now public/old-schools.html) lines 16–31.
import { Fragment, useRef } from "react";
import { PHOTO } from "../../../data/photos.js";
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitText from "../../../shared/components/SplitText.jsx";
import Polaroid from "../../../shared/components/Polaroid.jsx";
import useParallax from "../../../shared/hooks/useParallax.js";

export default function Hero({ content }) {
  const sectionRef = useRef(null);
  useParallax(sectionRef);

  const titleWordCount = content.title.split(" ").length;

  return (
    <section className="s-hero" ref={sectionRef}>
      <div className="wrap">
        {/* the {" "} after each pin and note keeps the gap between them on phones, like the old HTML */}
        {content.tagPins.map((pin) => (
          <Fragment key={pin.text}>
            <span
              className="tagpin"
              data-depth={pin.depth}
              style={{
                background: `var(--${pin.colour})`,
                color: `var(--${pin.colour}-ink)`,
                transform: `rotate(${pin.rotate}deg)`,
                ...pin.position,
              }}
            >
              {pin.text}
            </span>{" "}
          </Fragment>
        ))}

        {content.notes.map((note) => (
          <Fragment key={note.text}>
            <span
              className="note"
              data-depth={note.depth}
              style={{ background: note.background, transform: `rotate(${note.rotate}deg)`, ...note.position }}
            >
              {note.text}
            </span>{" "}
          </Fragment>
        ))}

        {content.photos.map((photo) => (
          <Polaroid
            key={photo.caption}
            photo={PHOTO[photo.photo]}
            alt={photo.alt}
            caption={photo.caption}
            rotate={photo.rotate}
            tapeClass={photo.tape}
            tapeStyle={photo.tapePosition}
            style={photo.position}
            data-depth={photo.depth}
          />
        ))}

        <p className="hand" style={{ fontSize: 26, margin: "40px 0 4px" }}>{content.kicker}</p>
        <Reveal as="h1" className="s-hero__title split" fade={false}>
          <SplitText text={content.title} />
          <small><SplitText text={content.subtitle} start={titleWordCount} /></small>
        </Reveal>
        <Reveal as="p" className="s-hero__lead">
          {content.lead.before} <em>{content.lead.highlight}</em> {content.lead.after}
        </Reveal>
        <a className="mono-btn" href={content.button.href}><i>↓</i>{content.button.label}</a>
      </div>
    </section>
  );
}
