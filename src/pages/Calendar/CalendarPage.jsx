// Calendar page (/calendar): loads the page content, the program catalogue and the upcoming events,
// and keeps what the visitor has chosen: the month shown, the picked day and the filters.
// Filtering: the filters decide which events count; the picked day (if any) narrows the list to that day.
// The page uses the paper look, so it adds "page-paper" to <body> while it is open.
import { useEffect, useLayoutEffect, useState } from "react";
import { loadCalendarPage } from "../../api/pages/calendarService.js";
import { loadPrograms } from "../../api/programs/service.js";
import { loadUpcomingEvents } from "../../api/events/service.js";
import { burst } from "../../utils/burst.js";
import PageMeta from "../../components/common/PageMeta.jsx";
import LoadError from "../../components/common/LoadError.jsx";
import { eventsOnDay, isSameDay, startMonth, addMonths } from "../../utils/calendarDates.js";
import { matchesFilters } from "../../utils/eventFilters.js";
import Hero from "./components/Hero.jsx";
import FilterBar from "./components/FilterBar.jsx";
import MonthCalendar from "./components/MonthCalendar.jsx";
import EventList from "./components/EventList.jsx";

const NO_FILTERS = { city: "all", duration: "all", category: "all" };

export default function CalendarPage() {
  // Today at midnight, so comparing days ignores the time. Kept in state so it stays the same between renders.
  const [today] = useState(() => new Date(new Date().setHours(0, 0, 0, 0)));
  const [content, setContent] = useState(null);
  const [catalogue, setCatalogue] = useState(null);
  const [events, setEvents] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);
  const [month, setMonth] = useState(null); // first day of the month shown
  const [selectedDay, setSelectedDay] = useState(null);
  const [filters, setFilters] = useState(NO_FILTERS);

  useEffect(() => {
    Promise.all([loadCalendarPage(), loadPrograms(), loadUpcomingEvents()])
      .then(([pageContent, programCatalogue, upcomingEvents]) => {
        setContent(pageContent);
        setCatalogue(programCatalogue);
        setEvents(upcomingEvents);
        setMonth(startMonth(today, upcomingEvents));
      })
      .catch(() => setHasFailed(true));
  }, [today]);

  // Before the first paint, so the nav never flashes in the Home style.
  useLayoutEffect(() => {
    document.body.classList.add("page-paper");
    return () => document.body.classList.remove("page-paper");
  }, []);

  // Changing a filter also un-picks the day.
  function changeFilters(changes) {
    setFilters({ ...filters, ...changes });
    setSelectedDay(null);
  }

  // Clicking the picked day again un-picks it; picking a day throws a little confetti.
  function clickDay(day, button) {
    if (selectedDay && isSameDay(day, selectedDay)) {
      setSelectedDay(null);
      return;
    }
    setSelectedDay(day);
    const box = button.getBoundingClientRect();
    burst(box.left + box.width / 2, box.top + box.height / 2, 10);
  }

  if (hasFailed) return <LoadError />;
  if (!content) return null; // the curtain covers the page while the content loads

  const cities = [...new Set(events.map((event) => event.city))].sort();
  const filteredEvents = events.filter((event) => matchesFilters(event, filters));
  const shownEvents = selectedDay ? eventsOnDay(filteredEvents, selectedDay) : filteredEvents;

  return (
    <>
      <PageMeta meta={content.meta} />
      <Hero content={content.hero} />
      <div className="wrap">
        <FilterBar content={content.filters} cities={cities} catalogue={catalogue} filters={filters} onChange={changeFilters} />

        <div className="cal-wrap section" style={{ paddingTop: 30 }}>
          <MonthCalendar
            content={content.calendar}
            month={month}
            today={today}
            selectedDay={selectedDay}
            events={filteredEvents}
            categories={catalogue.categories}
            onMonthChange={(step) => setMonth(addMonths(month, step))}
            onDayClick={clickDay}
          />
          <EventList
            content={content.list}
            ticketLabels={content.ticket}
            events={shownEvents}
            selectedDay={selectedDay}
            onShowAllDates={() => setSelectedDay(null)}
          />
        </div>
      </div>
    </>
  );
}
