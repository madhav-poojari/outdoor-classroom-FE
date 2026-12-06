// MiniEventCard: a small upcoming-event row (coloured date block, title, details, price).
// Example: <MiniEventCard event={event} />   (an event from loadEvents())
import Reveal from "../common/Reveal.jsx";
import { eventUrl } from "../../api/events/service.js";
import { formatDay, formatMonth, formatPrice } from "../../utils/format.js";

export default function MiniEventCard({ event }) {
  return (
    <Reveal as="a" className="mini" href={eventUrl(event)}>
      <span className="mini__date" style={{ background: `var(--${event.categoryColor})` }}>
        <span>
          <b>{formatDay(event.startDate)}</b>
          <small>{formatMonth(event.startDate)}</small>
        </span>
      </span>
      <span>
        <h4>{event.title}</h4>
        <p>{event.city} · {event.age} · {event.durationLabel}</p>
      </span>
      <span className="mini__price">{formatPrice(event.price)}</span>
    </Reveal>
  );
}
