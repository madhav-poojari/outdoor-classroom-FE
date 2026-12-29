// Event page (/event?id=… or /event?program=…): one trip in detail, with its booking card.
// It loads the page texts, the program catalogue and all events, then picks what to show (utils/pickEvent.js).
// Old public/event.html (now public/old-event.html) and pages.js → eventPage().
// The page uses the paper look, so it adds "page-paper" to <body> while it is open.
import { useEffect, useLayoutEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { loadEventPage } from "../../api/pages/eventService.js";
import { loadPrograms } from "../../api/programs/service.js";
import { loadEvents } from "../../api/events/service.js";
import { pickEvent } from "../../utils/pickEvent.js";
import PageMeta from "../../components/common/PageMeta.jsx";
import LoadError from "../../components/common/LoadError.jsx";
import SplitHeading from "../../components/common/SplitHeading.jsx";
import TicketCard from "../../components/events/TicketCard.jsx";
import Hero from "./components/Hero.jsx";
import AboutProgram from "./components/AboutProgram.jsx";
import Venues from "./components/Venues.jsx";
import SafetyAndFaq from "./components/SafetyAndFaq.jsx";
import BookingCard from "./components/BookingCard.jsx";

export default function EventPage() {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    Promise.all([loadEventPage(), loadPrograms(), loadEvents()])
      .then(([content, catalogue, events]) => setData({ content, catalogue, events }))
      .catch(() => setHasFailed(true));
  }, []);

  // Before the first paint, so the nav never flashes in the Home style.
  useLayoutEffect(() => {
    document.body.classList.add("page-paper");
    return () => document.body.classList.remove("page-paper");
  }, []);

  if (hasFailed) return <LoadError />;
  if (!data) return null; // the curtain covers the page while the content loads

  const { content, catalogue, events } = data;
  const today = new Date(new Date().setHours(0, 0, 0, 0));
  const { program, event, runs } = pickEvent({
    events,
    programs: catalogue.programs,
    id: searchParams.get("id"),
    slug: searchParams.get("program"),
    defaultSlug: content.defaultProgram,
    today,
  });
  const category = catalogue.categories[program.category] || catalogue.categories["in-city"];
  const duration = catalogue.durations[event?.duration || program.duration] || catalogue.durations["3h"];
  const moreEvents = events.filter((other) => other.endDate >= today && other.program !== program.slug).slice(0, 3);

  return (
    <>
      <PageMeta meta={{ title: `${program.name} — Outdoor Classroom`, description: program.essence }} />
      <Hero program={program} event={event} category={category} duration={duration} agePrefix={content.facts.agePrefix} />

      <div className="wrap">
        <div className="ev-layout">
          <div>
            <p className="crumbs"><a href={content.crumb.href}>{content.crumb.label}</a> / <span>{program.name}</span></p>
            <AboutProgram content={content} program={program} event={event} category={category} duration={duration} />
            {program.venues.length > 0 && <Venues labels={content.labels} venues={program.venues} colour={category.color} />}
            <SafetyAndFaq content={content} />
          </div>

          <BookingCard
            content={content.booking}
            upi={content.upi}
            whatsapp={content.whatsapp}
            program={program}
            event={event}
            runs={runs}
          />
        </div>

        <section className="section" style={{ paddingTop: 20 }}>
          <div className="sec-head">
            <SplitHeading style={{ fontSize: "clamp(28px,4vw,48px)" }} parts={[{ text: content.more.heading, style: "muted" }]} />
            <a className="arrow-link" href={content.more.link.href}>{content.more.link.label} <span>→</span></a>
          </div>
          <div>
            {moreEvents.map((other) => <TicketCard key={other.id} event={other} labels={content.ticket} />)}
          </div>
        </section>
      </div>
    </>
  );
}
