// MiniEventCard: a small upcoming-event row (coloured date block, title, details, price).
// Example: <MiniEventCard event={event} />
import Reveal from "./Reveal.jsx";
import { CATEGORIES, DURATIONS } from "../../data/programs.js";
import { eventUrl } from "../../data/events.js";
import { formatDay, formatMonth, formatPrice } from "../../data/format.js";

export default function MiniEventCard({ event }) {
  const colour = (CATEGORIES[event.category] || CATEGORIES["in-city"]).color;

  return (
    <Reveal as="a" className="mini" href={eventUrl(event)}>
      <span className="mini__date" style={{ background: `var(--${colour})` }}>
        <span>
          <b>{formatDay(event.startDate)}</b>
          <small>{formatMonth(event.startDate)}</small>
        </span>
      </span>
      <span>
        <h4>{event.title}</h4>
        <p>{event.city} · {event.age} · {DURATIONS[event.duration]}</p>
      </span>
      <span className="mini__price">{formatPrice(event.price)}</span>
    </Reveal>
  );
}
