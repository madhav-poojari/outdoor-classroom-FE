// TicketCard: one event drawn as a ticket: photo, title and tags, then a torn-off stub with date, city and price.
// Used in the Calendar list (and later the Event page's "Also coming up", which uses the same card).
// Old pages.js → ticketCard().
// Example: <TicketCard event={event} labels={{ cursor: "View", agePrefix: "Ages", seatsLeft: "Only {count} seats left" }} />
//   event comes from loadEvents(); "Only N seats left" shows only when 10 or fewer seats are left.
import Reveal from "../common/Reveal.jsx";
import Tag from "../common/Tag.jsx";
import { eventUrl } from "../../api/events/service.js";
import { formatDateRange, formatPrice } from "../../utils/format.js";

const FEW_SEATS = 10;

export default function TicketCard({ event, labels }) {
  const hasFewSeats = event.seats_left > 0 && event.seats_left <= FEW_SEATS;

  return (
    <Reveal as="a" className="tix" href={eventUrl(event)} data-cursor={labels.cursor}>
      <div className="tix__img"><img src={event.image} alt="" loading="lazy" /></div>

      <div className="tix__body">
        <small style={{ color: `var(--${event.categoryColor}-ink)` }}>{event.categoryLabel}</small>
        <h4>{event.title}</h4>
        <p>{event.venue}</p>
        <div className="tags">
          <Tag colour={event.categoryColor}>{event.durationLabel}</Tag>{" "}
          <Tag colour="yellow">{labels.agePrefix} {event.age}</Tag>
        </div>
      </div>

      <div className="tix__stub">
        <div className="tix__date">{formatDateRange(event)}<small>{event.city}</small></div>
        <div>
          <div className="tix__price">{formatPrice(event.price)}</div>
          {hasFewSeats && <div className="seats">{labels.seatsLeft.replace("{count}", event.seats_left)}</div>}
        </div>
      </div>
    </Reveal>
  );
}
