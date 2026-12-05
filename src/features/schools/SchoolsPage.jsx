// Schools page: loads its content from loadSchoolsPage() once, then lists the sections in order.
// The page uses the lined-paper look, so it adds "page-paper page-notebook" to <body> while it is open.
import { useEffect, useLayoutEffect, useState } from "react";
import { loadSchoolsPage } from "../../data/schools.js";
import PageMeta from "../../shared/components/PageMeta.jsx";
import LoadError from "../../shared/components/LoadError.jsx";
import Hero from "./sections/Hero.jsx";
import Gap from "./sections/Gap.jsx";
import Pathways from "./sections/Pathways.jsx";
import Frameworks from "./sections/Frameworks.jsx";
import OutdoorLab from "./sections/OutdoorLab.jsx";
import Finale from "./sections/Finale.jsx";

const BODY_CLASSES = ["page-paper", "page-notebook"];

export default function SchoolsPage() {
  const [content, setContent] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    loadSchoolsPage().then(setContent).catch(() => setHasFailed(true));
  }, []);

  // Before the first paint, so the nav never flashes in the Home style.
  useLayoutEffect(() => {
    document.body.classList.add(...BODY_CLASSES);
    return () => document.body.classList.remove(...BODY_CLASSES);
  }, []);

  if (hasFailed) return <LoadError />;
  if (!content) return null; // the curtain covers the page while the content loads

  return (
    <>
      <PageMeta meta={content.meta} />
      <Hero content={content.hero} />
      <Gap content={content.gap} />
      <Pathways content={content.pathways} />
      <Frameworks content={content.frameworks} />
      <OutdoorLab content={content.outdoorLab} />
      <Finale content={content.finale} />
    </>
  );
}
