// Audience: "Who it's for", four photo cards (Experiences, Schools, Corporates, Curated).
// Old index.html lines 153–176. The cards come from home.json → audience.
// Per card: "tilt" = how much it leans on hover, "icon" = a name from icons.js, "cursor" = the cursor label.
// Links with "#" are pages that don't exist yet.
import { PHOTO, img } from "../../../data/photos.js";
import { ICONS } from "../../../shared/utils/icons.js";
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitHeading from "../../../shared/components/SplitHeading.jsx";
import Label from "../../../shared/components/Label.jsx";

export default function Audience({ content }) {
  return (
    <section className="section">
      <div className="wrap center">
        <Label>{content.label}</Label>
        <SplitHeading parts={content.heading} />

        <div className="audience">
          {content.cards.map((card) => (
            <AudienceCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AudienceCard({ card }) {
  return (
    <Reveal
      as="a"
      className="pcard"
      href={card.href}
      delay={card.delay}
      style={{ "--hr": card.tilt }}
      data-cursor={card.cursor}
    >
      <img src={img(PHOTO[card.photo])} alt="" />
      <div className="chip">
        <span className="chip__icon" style={{ background: `var(--${card.colour})`, color: `var(--${card.colour}-ink)` }}>
          <svg viewBox="0 0 24 24"><path fill="currentColor" d={ICONS[card.icon]} /></svg>
        </span>
        <div>
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </div>
        <span className="chip__go">→</span>
      </div>
    </Reveal>
  );
}
