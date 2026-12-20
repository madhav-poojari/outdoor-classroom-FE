// Curtain: five coloured stripes that cover the screen, then lift when a page opens.
// Clicking a link to another page drops the curtain first, then navigates.
import { useEffect, useState } from "react";
import Logo from "../components/common/Logo.jsx";
import { REDUCED_MOTION } from "../utils/motion.js";

const STRIPES = [0, 1, 2, 3, 4];

export default function Curtain() {
  // "cover" = stripes down, "lift" = stripes going up, "gone" = hidden so it costs nothing while scrolling
  const [stage, setStage] = useState("cover");

  // Lift the curtain shortly after the page opens.
  useEffect(() => {
    const liftTimer = setTimeout(() => setStage("lift"), 60);
    const hideTimer = setTimeout(() => setStage("gone"), 860);
    return () => {
      clearTimeout(liftTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Drop the curtain before leaving for another page on this site.
  // shortcut: works because every link is a full page load today; skip it for React Router <Link>s when more pages are converted.
  useEffect(() => {
    function onClick(event) {
      const link = event.target.closest("a");
      if (!link || REDUCED_MOTION || event.metaKey || event.ctrlKey || event.shiftKey || link.target === "_blank") return;

      const url = new URL(link.href, window.location.href);
      const isOtherSite = url.origin !== window.location.origin;
      const isSamePage = url.pathname === window.location.pathname || link.getAttribute("href").startsWith("#");
      if (isOtherSite || isSamePage) return;

      event.preventDefault();
      setStage("cover");
      setTimeout(() => (window.location.href = url.href), 650);
    }

    // Coming back with the browser's Back button shows the cached page: lift again.
    function onPageShow(event) {
      if (event.persisted) setStage("lift");
    }

    document.addEventListener("click", onClick);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return (
    <div
      className={stage === "cover" ? "curtain cover" : "curtain lift"}
      style={stage === "gone" ? { visibility: "hidden" } : undefined}
    >
      {STRIPES.map((k) => (
        <i key={k} style={{ "--k": k }}></i>
      ))}
      <div className="curtain__logo">
        <Logo strokeColor="#141414" />
      </div>
    </div>
  );
}
