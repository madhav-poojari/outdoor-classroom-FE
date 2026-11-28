// Checklist: the "Quick question. When was the last time you…" tile.
// Ticking boxes changes the message underneath and throws confetti.
// Old index.html lines 103–113 (it sits inside the IntroGrid).
import { useState } from "react";
import Reveal from "../../../shared/components/Reveal.jsx";
import SplitText from "../../../shared/components/SplitText.jsx";
import { burst } from "../../../shared/utils/burst.js";

const QUESTIONS = [
  "Did something without checking your phone first?",
  "Went somewhere with no network?",
  "Learned something without watching a tutorial?",
  "Felt genuinely uncomfortable in a good way?",
  "Came back from a weekend with an actual story?",
];

// MESSAGES[n] is shown when n boxes are ticked.
const MESSAGES = [
  "If you had to think about it… we should probably talk.",
  "One! A promising start. Let’s get you a second.",
  "Two. You’re halfway out the door.",
  "Three! Okay, you’re basically an explorer already.",
  "Four?! We need you on our next trip.",
  "All five. Please come lead one of our camps. 🏕️",
];

export default function Checklist() {
  const [ticked, setTicked] = useState(QUESTIONS.map(() => false));
  const tickedCount = ticked.filter(Boolean).length;

  function toggle(index, event) {
    const isNowTicked = !ticked[index];
    // Update from the latest state (not the "ticked" captured above), so fast clicks are never lost.
    setTicked((current) => current.map((value, i) => (i === index ? !value : value)));

    if (isNowTicked) {
      const box = event.currentTarget.getBoundingClientRect();
      const newCount = tickedCount + 1;
      burst(box.left + 30, box.top + box.height / 2, newCount === QUESTIONS.length ? 40 : 10);
    }
  }

  return (
    <Reveal className="tile span-2 row-2">
      <span className="kicker">Quick question.</span>
      <Reveal as="h3" className="split">
        <SplitText text="When was the last time you…" />
      </Reveal>

      <ul className="q-list">
        {QUESTIONS.map((question, index) => (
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

      <p className="q-result hand" aria-live="polite">{MESSAGES[tickedCount]}</p>
    </Reveal>
  );
}
