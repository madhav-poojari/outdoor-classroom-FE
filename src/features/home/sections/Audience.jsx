// Audience: "Who it's for", four photo cards (Experiences, Schools, Corporates, Curated).
// Old index.html lines 153–176.
import { PHOTO, img } from "../../../data/photos.js";
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitText from "../../../shared/components/SplitText.jsx";
import Label from "../../../shared/components/Label.jsx";

// "tilt" = how much the card leans on hover. Links with "#" are pages that don't exist yet.
const AUDIENCES = [
  {
    title: "Experiences",
    text: "For explorers, families, communities, weekend adventurers.",
    href: "/programs.html",
    photo: PHOTO.hikeHill,
    colour: "green",
    tilt: "-1.5deg",
    cursor: "Go explore",
    icon: "M14 6l-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22z",
  },
  {
    title: "Schools",
    text: "Because education deserves better than four walls.",
    href: "/schools.html",
    photo: PHOTO.kidsDrawing,
    colour: "yellow",
    tilt: "1deg",
    delay: ".08s",
    cursor: "Learn beyond",
    icon: "M12 3L1 9l11 6 9-4.9V17h2V9zM5 13.2v4L12 21l7-3.8v-4L12 17z",
  },
  {
    title: "Corporates",
    text: "Because trust falls are not enough.",
    href: "#",
    photo: PHOTO.hikeGroup,
    colour: "blue",
    tilt: "-1deg",
    cursor: "Build teams",
    icon: "M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13zm8 0h-1c1.2.9 2 2 2 3.5V19h6v-2.5c0-2.3-4.7-3.5-7-3.5z",
  },
  {
    title: "Curated",
    text: "Because weirdly specific ideas become the best adventures.",
    href: "#",
    photo: PHOTO.parentChild,
    colour: "pink",
    tilt: "1.5deg",
    cursor: "Dream it up",
    icon: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z",
  },
];

export default function Audience() {
  return (
    <section className="section">
      <div className="wrap center">
        <Label>Who it’s for</Label>
        <Reveal as="h2" className="h2 split">
          <span className="muted"><SplitText text="Not Everyone Steps Outside" /></span>{" "}
          <SplitText text="For The Same Reason." start={4} />
        </Reveal>

        <div className="audience">
          {AUDIENCES.map((audience) => (
            <AudienceCard key={audience.title} audience={audience} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AudienceCard({ audience }) {
  return (
    <Reveal
      as="a"
      className="pcard"
      href={audience.href}
      delay={audience.delay}
      style={{ "--hr": audience.tilt }}
      data-cursor={audience.cursor}
    >
      <img src={img(audience.photo)} alt="" />
      <div className="chip">
        <span className="chip__icon" style={{ background: `var(--${audience.colour})`, color: `var(--${audience.colour}-ink)` }}>
          <svg viewBox="0 0 24 24"><path fill="currentColor" d={audience.icon} /></svg>
        </span>
        <div>
          <h3>{audience.title}</h3>
          <p>{audience.text}</p>
        </div>
        <span className="chip__go">→</span>
      </div>
    </Reveal>
  );
}
