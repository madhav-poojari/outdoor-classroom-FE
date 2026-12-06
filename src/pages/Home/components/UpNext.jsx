// UpNext: the night-sky section. A poster in a crate for the next event (with ticket and price),
// and the next four events as small cards beside it.
// Old index.html lines 179–220. Labels come from home.json → upNext; the events from loadEvents().
import { PHOTO, img } from "../../../constants/photos.js";
import { eventUrl } from "../../../api/events/service.js";
import { formatDateRange, formatPrice } from "../../../utils/format.js";
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Label from "../../../components/common/Label.jsx";
import Sticker from "../../../components/common/Sticker.jsx";
import MiniEventCard from "../../../components/events/MiniEventCard.jsx";

export default function UpNext({ content, upcomingEvents }) {
  const nextEvent = upcomingEvents[0];
  const followingEvents = upcomingEvents.slice(1, 5);

  return (
    <section className="sky-section" id="upnext">
      <div className="wrap upnext">
        {nextEvent && <PosterCrate event={nextEvent} labels={content.poster} />}

        <div>
          <div className="upnext__head">
            <Label>{content.label}</Label>
            <SplitHeading parts={content.heading} />
          </div>

          <div className="coming">
            {followingEvents.map((event) => (
              <MiniEventCard key={event.id} event={event} />
            ))}
          </div>

          <p style={{ margin: "18px 0 0" }}>
            <a className="pill-btn magnetic" href={content.button.href}>{content.button.label}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

// The crate with the event poster, a stamp, a sticker and the "ADMIT ONE" ticket.
function PosterCrate({ event, labels }) {
  const program = event.programDetails;
  const stickerName = program.sticker || "under-the-stars";
  const firstVenue = program.venues && program.venues[0]; // a venue is { name, city, photo }
  const stampPhoto = firstVenue ? PHOTO[firstVenue.photo] : PHOTO.telescope;

  const facts = [
    { label: "Ages", value: event.age },
    { label: "Format", value: event.durationShort },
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
          <p className="poster__by">{labels.by}</p>
          <p className="poster__eyebrow">{labels.eyebrow}</p>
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
            <a className="dark-btn magnetic" href={eventUrl(event)}>{labels.bookButton}</a>
            <a className="ghost-btn" href={labels.calendarButton.href}>{labels.calendarButton.label}</a>
          </div>
        </article>

        <div className="ticket" aria-hidden="true">
          <small>{labels.ticket}</small>
          <strong>{formatPrice(event.price)}</strong>
          <small>{event.seats_left ? `${event.seats_left} seats left` : "Book now"}</small>
          <div className="barcode"></div>
        </div>
      </div>
    </Reveal>
  );
}
