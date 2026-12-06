// Experiences page (/programs): loads the page content, the program catalogue and the upcoming events,
// keeps the chosen filters, and lists the sections in order.
// The page uses the paper look, so it adds "page-paper" to <body> while it is open.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { loadProgramsPage } from "../../api/pages/programsService.js";
import { loadPrograms } from "../../api/programs/service.js";
import { loadUpcomingEvents } from "../../api/events/service.js";
import { REDUCED_MOTION } from "../../utils/motion.js";
import PageMeta from "../../components/common/PageMeta.jsx";
import LoadError from "../../components/common/LoadError.jsx";
import { matchesFilters } from "../../utils/programFilters.js";
import Hero from "./components/Hero.jsx";
import FilterBar from "./components/FilterBar.jsx";
import Folders from "./components/Folders.jsx";
import CallToAction from "./components/CallToAction.jsx";

const NO_FILTERS = { category: "all", duration: "all", age: "all" };

export default function ProgramsPage() {
  const [content, setContent] = useState(null);
  const [catalogue, setCatalogue] = useState(null);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [hasFailed, setHasFailed] = useState(false);
  const [filters, setFilters] = useState(NO_FILTERS);
  const hasFiltered = useRef(false); // false until the visitor first changes a filter

  useEffect(() => {
    Promise.all([loadProgramsPage(), loadPrograms()])
      .then(([pageContent, programCatalogue]) => {
        setContent(pageContent);
        setCatalogue(programCatalogue);
      })
      .catch(() => setHasFailed(true));
    // Events only add the "Next: 13 Dec" stamps; without them every card says "On request".
    loadUpcomingEvents().then(setUpcomingEvents).catch(() => {});
  }, []);

  // Before the first paint, so the nav never flashes in the Home style.
  useLayoutEffect(() => {
    document.body.classList.add("page-paper");
    return () => document.body.classList.remove("page-paper");
  }, []);

  // Links like /programs#flagship: jump to that folder once the folders exist.
  useEffect(() => {
    if (catalogue && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, [catalogue]);

  // After a filter change, scroll the first matching folder (or the "no match" message) into view.
  useEffect(() => {
    if (!hasFiltered.current) return;
    const firstFolder = content.folders.find((folder) =>
      catalogue.programs.some((program) => program.category === folder.category && matchesFilters(program, filters))
    );
    scrollBelowFilterBar(document.getElementById(firstFolder ? firstFolder.category : "empty"));
  }, [filters, content, catalogue]);

  function changeFilters(changes) {
    hasFiltered.current = true;
    setFilters({ ...filters, ...changes });
  }

  if (hasFailed) return <LoadError />;
  if (!content || !catalogue) return null; // the curtain covers the page while the content loads

  return (
    <>
      <PageMeta meta={content.meta} />
      <Hero content={content.hero} />
      <div className="programs-zone">
        <FilterBar content={content.filters} catalogue={catalogue} filters={filters} onChange={changeFilters} />
        <Folders content={content} catalogue={catalogue} upcomingEvents={upcomingEvents} filters={filters} />
      </div>
      <CallToAction content={content.cta} />
    </>
  );
}

// Scrolls so "target" sits just below the sticky filter bar (and the nav above it).
function scrollBelowFilterBar(target) {
  const bar = document.querySelector(".filters-wrap");
  // where the bar sits once pinned (its sticky top + its height), not where it is right now
  const offset = (parseFloat(getComputedStyle(bar).top) || 78) + bar.offsetHeight + 16;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: REDUCED_MOTION ? "auto" : "smooth" });
}
