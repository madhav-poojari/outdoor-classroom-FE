// Checklist: the "Quick question. When was the last time you…" tile.
// Ticking boxes changes the message underneath and throws confetti.
// Old index.html lines 103–113 (it sits inside the IntroGrid). Text comes from home.json → intro.checklist.
// messages[n] is shown when n boxes are ticked, so there is one more message than questions.
import { useState } from "react";
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitHeading from "../../../shared/components/SplitHeading.jsx";
import { burst } from "../../../shared/utils/burst.js";

export default function Checklist({ content }) {
  const { questions, messages } = content;
  const [ticked, setTicked] = useState(questions.map(() => false));
  const tickedCount = ticked.filter(Boolean).length;

  function toggle(index, event) {
    const isNowTicked = !ticked[index];
    // Update from the latest state (not the "ticked" captured above), so fast clicks are never lost.
    setTicked((current) => current.map((value, i) => (i === index ? !value : value)));

    if (isNowTicked) {
      const box = event.currentTarget.getBoundingClientRect();
      const newCount = tickedCount + 1;
      burst(box.left + 30, box.top + box.height / 2, newCount === questions.length ? 40 : 10);
    }
  }

  return (
    <Reveal className="tile span-2 row-2">
      <span className="kicker">{content.kicker}</span>
      <SplitHeading as="h3" className="" parts={content.heading} />

      <ul className="q-list">
        {questions.map((question, index) => (
          <li key={question}>
            <button aria-pressed={ticked[index]} onClick={(event) => toggle(index, event)}>
              <span className="box">
                <svg viewBox="0 0 16 16">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {question}
            </button>
          </li>
        ))}
      </ul>

      <p className="q-result hand" aria-live="polite">{messages[tickedCount]}</p>
    </Reveal>
  );
}
