// Home page: loads the upcoming events once, then lists the sections in the order they appear.
import { useEffect, useState } from "react";
import { loadUpcomingEvents } from "../../data/events.js";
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
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  useEffect(() => {
    loadUpcomingEvents().then(setUpcomingEvents);
  }, []);

  return (
    <>
      <Hero nextEvent={upcomingEvents[0]} />
      <IntroGrid />
      <Marquee />
      <Audience />
      <UpNext upcomingEvents={upcomingEvents} />
      <Comparison />
      <Resume />
      <Journal />
      <Testimonials />
      <Finale />
    </>
  );
}
