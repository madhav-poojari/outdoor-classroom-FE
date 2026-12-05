// Home page: loads its content (home.json) and the upcoming events once, then lists the sections in order.
import { useEffect, useState } from "react";
import { loadHomePage } from "../../data/home.js";
import { loadUpcomingEvents } from "../../data/events.js";
import PageMeta from "../../shared/components/PageMeta.jsx";
import LoadError from "../../shared/components/LoadError.jsx";
import Hero from "./sections/Hero.jsx";
import IntroGrid from "./sections/IntroGrid.jsx";
import Marquee from "./sections/Marquee.jsx";
import Audience from "./sections/Audience.jsx";
import UpNext from "./sections/UpNext.jsx";
import Comparison from "./sections/Comparison.jsx";
import Resume from "./sections/Resume.jsx";
import Journal from "./sections/Journal.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import Finale from "./sections/Finale.jsx";

export default function HomePage() {
  const [content, setContent] = useState(null);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    loadHomePage().then(setContent).catch(() => setHasFailed(true));
    // Events only fill the hang-tag and "Up next"; without them those parts just stay empty.
    loadUpcomingEvents().then(setUpcomingEvents).catch(() => {});
  }, []);

  if (hasFailed) return <LoadError />;
  if (!content) return null; // the curtain covers the page while the content loads

  return (
    <>
      <PageMeta meta={content.meta} />
      <Hero content={content.hero} nextEvent={upcomingEvents[0]} />
      <IntroGrid content={content.intro} />
      <Marquee activities={content.marquee} />
      <Audience content={content.audience} />
      <UpNext content={content.upNext} upcomingEvents={upcomingEvents} />
      <Comparison content={content.comparison} />
      <Resume content={content.resume} />
      <Journal content={content.journal} />
      <Testimonials content={content.testimonials} />
      <Finale content={content.finale} />
    </>
  );
}
