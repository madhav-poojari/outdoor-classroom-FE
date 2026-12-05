// Reveal: any element that fades up when it scrolls into view.
// Example: <Reveal as="a" href="/schools" className="pcard" delay=".1s">…</Reveal>
//   fade={false} → only adds the "in" class (no fade-up), for split headings where just the words move
import { useEffect, useRef, useState } from "react";

export default function Reveal({ as: Tag = "div", className = "", delay, style, fade = true, children, ...rest }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // reveal once, then stop watching
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={fade ? "" : undefined}
      className={isVisible ? `${className} in` : className}
      style={delay ? { "--d": delay, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
