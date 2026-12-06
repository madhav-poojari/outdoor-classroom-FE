// CountUp: a number that counts from 0 up to "value" when it scrolls into view, then shows the suffix.
// Example: <CountUp as="p" className="stat" value={150} suffix="+" />  →  "150+"
import { useEffect, useRef, useState } from "react";
import { REDUCED_MOTION } from "../../utils/motion.js";

const DURATION_MS = 1600;

export default function CountUp({ as: Tag = "span", className, value, suffix = "+" }) {
  const ref = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame;

    function animate() {
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - startTime) / DURATION_MS);
        const eased = 1 - Math.pow(1 - progress, 4); // fast at first, slow at the end
        setCurrent(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect(); // count once
        if (REDUCED_MOTION) setCurrent(value);
        else animate();
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  const isDone = current === value;
  return (
    <Tag ref={ref} className={className}>
      {current.toLocaleString("en-IN")}{isDone && suffix}
    </Tag>
  );
}
