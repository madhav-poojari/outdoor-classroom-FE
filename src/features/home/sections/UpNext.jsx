// UpNext: the night-sky section. A poster in a crate for the next event (with ticket and price),
// and the next four events as small cards beside it.
// Old index.html lines 179–220.
import { PHOTO, img } from "../../../data/photos.js";
import { DURATIONS } from "../../../data/programs.js";
import { eventUrl } from "../../../data/events.js";
import { formatDateRange, formatPrice } from "../../../data/format.js";
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitText from "../../../shared/components/SplitText.jsx";
import Label from "../../../shared/components/Label.jsx";
import Sticker from "../../../shared/components/Sticker.jsx";
import MiniEventCard from "../../../shared/components/MiniEventCard.jsx";

export default function UpNext({ upcomingEvents }) {
  const nextEvent = upcomingEvents[0];
  const followingEvents = upcomingEvents.slice(1, 5);

  return (
    <section className="sky-section" id="upnext">
      <div className="wrap upnext">
        {nextEvent && <PosterCrate event={nextEvent} />}

        <div>
          <div className="upnext__head">
            <Label>Calendar</Label>
            <Reveal as="h2" className="h2 split">
              <span className="muted"><SplitText text="Your next weekend" /></span>{" "}
              <SplitText text="is already planned." start={3} />
            </Reveal>
          </div>

          <div className="coming">
            {followingEvents.map((event) => (
              <MiniEventCard key={event.id} event={event} />
            ))}
          </div>

          <p style={{ margin: "18px 0 0" }}>
            <a className="pill-btn magnetic" href="/calendar.html">See the full calendar →</a>
          </p>
        </div>
      </div>
    </section>
  );
}

// The crate with the event poster, a stamp, a sticker and the "ADMIT ONE" ticket.
function PosterCrate({ event }) {
  const program = event.programDetails;
  const stickerName = program.sticker || "under-the-stars";
  const firstVenue = program.venues && program.venues[0]; // a venue is [name, city, photo]
  const stampPhoto = firstVenue ? firstVenue[2] : PHOTO.telescope;

  const facts = [
    { label: "Ages", value: event.age },
    { label: "Format", value: DURATIONS[event.duration].split(" (")[0] }, // "Overnight (1–3 nights)" → "Overnight"
    { label: "Where", value: event.venue.split(",")[0] },                  // "Ikigai Farms, Ousapalle" → "Ikigai Farms"
  ];

  return (
    <Reveal className="box-wrap" style={{ position: "relative" }}>
      <div className="gingham" aria-hidden="true"></div>
      <div className="crate">
        <div className="paper-tabs" aria-hidden="true">
          <i style={{ background: "#FF8A3D" }}></i>
          <i style={{ background: "#9BE15D" }}></i>
          <i style={{ background: "#5B8FD6" }}></i>
          <i style={{ background: "#FF5C9E" }}></i>
        </div>
        <svg className="clip" viewBox="0 0 30 70" aria-hidden="true">
          <path d="M10 60V14a6 6 0 0 1 12 0v40a10 10 0 0 1-20 0V20" fill="none" stroke="#9aa3ad" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className="stamp" aria-hidden="true"><img src={img(stampPhoto)} alt="" /></div>
        <div className="postmark" aria-hidden="true">OUTDOOR<br />CLASSROOM<br />HYD</div>
        <span className="button-deco" style={{ background: "#FF4141", left: -12, bottom: 90 }} aria-hidden="true"></span>
        <span className="button-deco" style={{ background: "#42C6C9", left: -16, top: 150, width: 36, height: 36 }} aria-hidden="true"></span>
        <Sticker name={stickerName} rotate={-8} style={{ left: -30, top: 30 }} />

        <article className="poster">
          <p className="poster__by">OUTDOOR CLASSROOM’S</p>
          <p className="poster__eyebrow">up next</p>
          <h3 className="poster__title">{event.title}</h3>
          <hr className="poster__dash" />
          <div className="poster__circle">
            <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M20 40C20 10 180 4 192 34 200 64 60 80 18 58 4 50 10 24 40 14" fill="none" stroke="#E0322B" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span>{formatDateRange(event)} · {event.city}</span>
          </div>
          <div className="beads" aria-hidden="true"><b>G</b><b>O</b><b>O</b><b>U</b><b>T</b><b>!</b></div>
          <div className="poster__facts">
            {facts.map((fact) => (
              <div key={fact.label}><small>{fact.label}</small>{fact.value}</div>
            ))}
          </div>
          <div className="poster-cta">
            <a className="dark-btn magnetic" href={eventUrl(event)}>Book a spot →</a>
            <a className="ghost-btn" href="/calendar.html">Full calendar</a>
          </div>
        </article>

        <div className="ticket" aria-hidden="true">
          <small>ADMIT ONE EXPLORER</small>
          <strong>{formatPrice(event.price)}</strong>
          <small>{event.seats_left ? `${event.seats_left} seats left` : "Book now"}</small>
          <div className="barcode"></div>
        </div>
      </div>
    </Reveal>
  );
}
