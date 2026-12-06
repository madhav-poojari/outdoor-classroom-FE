// useParallax: elements with data-depth="N" inside the given section drift with the mouse.
// Bigger N = moves more. Only runs on mouse devices, while the section is on screen.
import { useEffect } from "react";
import { REDUCED_MOTION } from "../utils/motion.js";

export default function useParallax(sectionRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const items = [...section.querySelectorAll("[data-depth]")];
    const isTouchDevice = window.matchMedia("(hover: none)").matches;
    if (!items.length || REDUCED_MOTION || isTouchDevice) return;

    let mouseX = 0, mouseY = 0;     // where the mouse is (-0.5 … 0.5)
    let currentX = 0, currentY = 0; // where the items are, easing towards the mouse
    let isOnScreen = true;
    let isRunning = false;

    const visibility = new IntersectionObserver(([entry]) => (isOnScreen = entry.isIntersecting));
    visibility.observe(section);

    function tick() {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;
      items.forEach((item) => {
        const depth = Number(item.dataset.depth);
        item.style.translate = `${(currentX * depth * -2).toFixed(1)}px ${(currentY * depth * -2).toFixed(1)}px`;
      });
      const stillMoving = Math.abs(mouseX - currentX) + Math.abs(mouseY - currentY) > 0.002;
      if (stillMoving) requestAnimationFrame(tick);
      else isRunning = false;
    }

    function onMouseMove(event) {
      mouseX = event.clientX / window.innerWidth - 0.5;
      mouseY = event.clientY / window.innerHeight - 0.5;
      if (isOnScreen && !isRunning) {
        isRunning = true;
        requestAnimationFrame(tick);
      }
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      visibility.disconnect();
    };
  }, [sectionRef]);
}
