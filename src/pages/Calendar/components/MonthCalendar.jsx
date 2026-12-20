// MonthCalendar: the white calendar card on the left: month name with ‹ › buttons, the day grid,
// the colour legend and the "school trip?" note.
// Old calendar.html lines 22–27 and pages.js → drawCal().
// Days with events are buttons with a coloured dot (the colour of the first event's category);
// clicking one picks that day, clicking it again un-picks it.
// Example: <MonthCalendar content={content.calendar} month={month} today={today} selectedDay={selectedDay}
//            events={filteredEvents} categories={catalogue.categories}
//            onMonthChange={(step) => …} onDayClick={(day, button) => …} />
//   onMonthChange gets -1 (previous) or +1 (next)
import Reveal from "../../../components/common/Reveal.jsx";
import { monthGridDays, eventsOnDay, isSameDay } from "../../../utils/calendarDates.js";
import { formatMonthTitle } from "../../../utils/format.js";

export default function MonthCalendar({ content, month, today, selectedDay, events, categories, onMonthChange, onDayClick }) {
  return (
    <Reveal as="aside" className="cal">
      <div className="cal__head">
        <h3 id="calTitle">{formatMonthTitle(month)}</h3>
        <div className="cal__nav">
          <button id="prevM" aria-label={content.previousMonth} onClick={() => onMonthChange(-1)}>‹</button>
          <button id="nextM" aria-label={content.nextMonth} onClick={() => onMonthChange(1)}>›</button>
        </div>
      </div>

      <div className="cal__grid" id="calGrid">
        {content.weekdays.map((weekday) => <div key={weekday} className="cal__dow">{weekday}</div>)}
        {monthGridDays(month).map((day) => (
          <CalendarDay
            key={day.toDateString()}
            day={day}
            dayEvents={eventsOnDay(events, day)}
            isOutsideMonth={day.getMonth() !== month.getMonth()}
            isToday={isSameDay(day, today)}
            isSelected={selectedDay !== null && isSameDay(day, selectedDay)}
            onClick={onDayClick}
          />
        ))}
      </div>

      <div className="cal__legend" id="legend">
        {Object.values(categories).map((category) => (
          <span key={category.short}>
            <i style={{ background: `var(--${category.color}-ink)` }}></i>{category.short}
          </span>
        ))}
      </div>

      <p className="cal__note">
        {content.note.text}{" "}
        <a className="arrow-link" href={content.note.link.href}>{content.note.link.label} <span>→</span></a>
      </p>
    </Reveal>
  );
}

// One day in the grid. Days without events are skipped by the keyboard and screen readers.
function CalendarDay({ day, dayEvents, isOutsideMonth, isToday, isSelected, onClick }) {
  const hasEvents = dayEvents.length > 0;
  const classes = ["cal__day", isOutsideMonth && "out", isToday && "today", hasEvents && "has", isSelected && "sel"]
    .filter(Boolean)
    .join(" ");

  if (!hasEvents) {
    return <button className={classes} tabIndex={-1} aria-hidden="true">{day.getDate()}</button>;
  }

  const eventTitles = dayEvents.map((event) => event.title).join(", ");
  return (
    <button
      className={classes}
      style={{ "--dot": `var(--${dayEvents[0].categoryColor}-ink)` }}
      aria-label={`${day.toDateString()}: ${eventTitles}`}
      onClick={(clickEvent) => onClick(day, clickEvent.currentTarget)}
    >
      {day.getDate()}
    </button>
  );
}
