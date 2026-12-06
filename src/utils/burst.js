// Confetti burst: throws small coloured pieces out from a point on the screen.
import { REDUCED_MOTION } from "./motion.js";

const CONFETTI_COLOURS = ["#C9F59A", "#FFE58A", "#FFC2E6", "#BFE0FF", "#DCCBFF", "#FFD0A8", "#F5E23A", "#2F5BFF", "#FF5C9E"];

// x, y = screen position in pixels; count = number of pieces.
export function burst(x, y, count = 18) {
  if (REDUCED_MOTION) return;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("i");
    piece.className = "burst";
    piece.style.left = x + "px";
    piece.style.top = y + "px";
    piece.style.background = CONFETTI_COLOURS[i % CONFETTI_COLOURS.length];
    if (i % 3 === 0) piece.style.borderRadius = "50%";
    document.body.appendChild(piece);

    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 110;
    const animation = piece.animate(
      [
        { transform: "translate(-50%,-50%) rotate(0)", opacity: 1 },
        {
          transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance + 60}px) rotate(${Math.random() * 720}deg)`,
          opacity: 0,
        },
      ],
      { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)" }
    );
    animation.onfinish = () => piece.remove();
  }
}
