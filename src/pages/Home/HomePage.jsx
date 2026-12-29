// Home page: loads its content (home.json) and the upcoming events once, then lists the sections in order.
import { useEffect, useState } from "react";
import { loadHomePage } from "../../api/pages/homeService.js";
import { loadUpcomingEvents } from "../../api/events/service.js";
import { loadAlbums } from "../../api/albums/service.js";
import PageMeta from "../../components/common/PageMeta.jsx";
import LoadError from "../../components/common/LoadError.jsx";
import Hero from "./components/Hero.jsx";
import IntroGrid from "./components/IntroGrid.jsx";
import Marquee from "./components/Marquee.jsx";
import Audience from "./components/Audience.jsx";
import UpNext from "./components/UpNext.jsx";
import Comparison from "./components/Comparison.jsx";
import Resume from "./components/Resume.jsx";
import Journal from "./components/Journal.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Finale from "./components/Finale.jsx";

export default function HomePage() {
  const [content, setContent] = useState(null);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    loadHomePage().then(setContent).catch(() => setHasFailed(true));
    // Events only fill the hang-tag and "Up next"; without them those parts just stay empty.
    loadUpcomingEvents().then(setUpcomingEvents).catch(() => {});
    loadAlbums().then(setAlbums).catch(() => {});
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
      <Journal content={content.journal} albums={albums} />
      <Testimonials content={content.testimonials} />
      <Finale content={content.finale} />
    </>
  );
}
