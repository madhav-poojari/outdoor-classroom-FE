// useClickEffects: site-wide click sugar. Buttons get a ripple; stickers wiggle and throw confetti.
import { useEffect } from "react";
import { burst } from "../utils/burst.js";
import { REDUCED_MOTION } from "../utils/motion.js";

const BUTTON_SELECTOR = ".pill-btn, .dark-btn, .ghost-btn, .fbtn, .mono-btn";

export default function useClickEffects() {
  useEffect(() => {
    function onPointerDown(event) {
      const button = event.target.closest(BUTTON_SELECTOR);
      if (button) addRipple(button, event);

      const stickerImage = event.target.closest(".stk");
      if (stickerImage) {
        burst(event.clientX, event.clientY);
        if (!REDUCED_MOTION) wiggle(stickerImage);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);
}

function addRipple(button, event) {
  const box = button.getBoundingClientRect();
  const size = Math.max(box.width, box.height);
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  Object.assign(ripple.style, {
    width: size + "px",
    height: size + "px",
    left: event.clientX - box.left - size / 2 + "px",
    top: event.clientY - box.top - size / 2 + "px",
  });
  button.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
}

function wiggle(element) {
  element.animate(
    [
      { rotate: "0deg", scale: 1 },
      { rotate: "-18deg", scale: 1.25 },
      { rotate: "10deg", scale: 0.95 },
      { rotate: "0deg", scale: 1 },
    ],
    { duration: 600, easing: "cubic-bezier(.3,1.5,.5,1)" }
  );
}
