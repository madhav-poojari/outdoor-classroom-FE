// EventList: the right-hand column: a title ("8 upcoming experiences" or the picked day, e.g.
// "Saturday, 13 December"), a "Show all dates" button while a day is picked, then one ticket per event.
// Old calendar.html lines 28–31 and pages.js → drawList().
// Example: <EventList content={content.list} ticketLabels={content.ticket} events={shownEvents}
//                     selectedDay={selectedDay} onShowAllDates={() => …} />
import TicketCard from "../../../components/events/TicketCard.jsx";
import { formatLongDay } from "../../../utils/format.js";

export default function EventList({ content, ticketLabels, events, selectedDay, onShowAllDates }) {
  const title = selectedDay
    ? formatLongDay(selectedDay)
    : (events.length === 1 ? content.countOne : content.countMany).replace("{count}", events.length);

  return (
    <div>
      <div className="list-head">
        <h3 id="listTitle">{title}</h3>
        <button id="clearDay" hidden={!selectedDay} onClick={onShowAllDates}>{content.showAllDates}</button>
      </div>

      <div id="evList">
        {events.length > 0 ? (
          events.map((event) => <TicketCard key={event.id} event={event} labels={ticketLabels} />)
        ) : (
          <p className="empty">
            {content.empty.text}{" "}
            <a className="arrow-link" href={content.empty.link.href}>{content.empty.link.label} <span>→</span></a>
          </p>
        )}
      </div>
    </div>
  );
}
