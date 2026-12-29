// Hero: top of the Home page. Big headline with activity pills, photo fan, buttons,
// the "Next up!" hang-tag for the next event, and the Photo Journal teaser.
// Old index.html lines 12–97. All text, pills and photos come from home.json → hero.
import { Fragment, useEffect, useRef, useState } from "react";
import { PHOTO, img } from "../../../constants/photos.js";
import { ICONS } from "../../../icons/index.js";
import { eventUrl } from "../../../api/events/service.js";
import { formatDateRange } from "../../../utils/format.js";
import useParallax from "../../../hooks/useParallax.js";

export default function Hero({ content, nextEvent }) {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const isOnScreen = useIsOnScreen(sectionRef);

  useParallax(sectionRef);
  usePlacePills(headlineRef, content.pills);

  let wordOrder = 0; // counts words across lines so they animate in one after another

  return (
    // "off" pauses the butterfly and hang-tag animations while the hero is scrolled away
    <section className={isOnScreen ? "hero" : "hero off"} id="top" ref={sectionRef}>
      <div className="hero__bg" aria-hidden="true"></div>
      <div className="hero__shade" aria-hidden="true"></div>

      <Doodles />
      <Butterflies />

      {nextEvent && <HangTag event={nextEvent} labels={content.hangTag} />}

      <div className="hero__center">
        <p className="hl-tag reveal" style={{ "--d": ".1s" }}>{content.tagline}</p>

        <h1 className="headline" aria-label={content.headlineLabel} ref={headlineRef}>
          {/* one <span class="line"> per headline line; words animate in one after another */}
          {content.headline.map((line) => line.split(" ")).map((words, lineIndex) => (
            <span className="line" key={lineIndex}>
              {words.map((word, wordIndex) => (
                <Fragment key={word}>
                  <span className="w" style={{ "--k": wordOrder++ }}>{word}</span>
                  {wordIndex < words.length - 1 && " "}
                </Fragment>
              ))}
            </span>
          ))}

          {/* activity pills: "line" + "side" = where usePlacePills puts them on desktop; icon = a name from icons.js */}
          {content.pills.map((pill, index) => (
            <span
              key={pill.label}
              className={`sticker sticker--${pill.colour}`}
              data-depth={pill.depth}
              style={{ "--r": `${pill.rotate}deg`, "--k": index }}
            >
              <b><svg viewBox="0 0 24 24"><path fill="currentColor" d={ICONS[pill.icon]} /></svg></b>
              {pill.label}
            </span>
          ))}
        </h1>

        <p className="sub reveal" style={{ "--d": "1.1s" }}>
          {content.subtitle[0]}<br /> {content.subtitle[1]}
        </p>

        <div className="fan" aria-label="Moments from our experiences">
          <span className="fan__label fan__label--l">{content.fan.leftLabel}</span>
          {content.fan.photos.map((card) => (
            <figure className="card" key={card.photo} style={{ "--i": card.position }}>
              <img src={img(PHOTO[card.photo])} alt={card.alt} />
            </figure>
          ))}
          <span className="fan__label fan__label--r">{content.fan.rightLabel}</span>
        </div>

        <div className="dock glass reveal" style={{ "--d": "1.5s" }}>
          <a className="pill-btn magnetic" href={content.primaryButton.href}>{content.primaryButton.label} <span aria-hidden="true">→</span></a>
          <a className="ghost-btn" href={content.secondaryButton.href}>{content.secondaryButton.label}</a>
        </div>
        <p className="micro reveal" style={{ "--d": "1.7s" }}>{content.micro}</p>
      </div>

      <p className="scribble" data-depth="4">{content.scribble[0]}<br /><span>{content.scribble[1]}</span></p>

      <a className="journal" href="#journal" data-depth="6">
        <span className="journal__back"></span>
        <span className="journal__back journal__back--2"></span>
        <div className="journal__front">
          <img src={img(PHOTO[content.journalTeaser.photo])} alt="" />
          <div>
            <p className="journal__kicker">{content.journalTeaser.kicker} <em>{content.journalTeaser.badge}</em></p>
            <p className="journal__title">{content.journalTeaser.title}</p>
            <p className="journal__link">{content.journalTeaser.link} <span>›</span></p>
          </div>
        </div>
      </a>
    </section>
  );
}

/* ---------------------------- parts of the hero ---------------------------- */

// Luggage tag hanging from the top-left: the next event on the calendar.
function HangTag({ event, labels }) {
  const program = event.programDetails;
  const firstSentence = program.essence ? program.essence.split(/[.—]/)[0] + "." : "";

  return (
    <a className="event-card hangtag" href={eventUrl(event)} aria-label="Next up on the calendar">
      <span className="hangtag__string" aria-hidden="true"></span>
      <div className="hangtag__body">
        <span className="hangtag__hole" aria-hidden="true"></span>
        <span className="hangtag__stamp" aria-hidden="true">Next<br />up!</span>
        <p className="event-card__status"><i></i>{labels.status}</p>
        <div className="hangtag__photo"><img src={event.image} alt="" /></div>
        <p className="event-card__title">{event.title}</p>
        <p className="event-card__desc">{firstSentence}</p>
        <p className="event-card__meta">{formatDateRange(event)} · Ages {event.age} · {event.city}</p>
        <span className="hangtag__stub">{labels.button} <b>→</b></span>
      </div>
    </a>
  );
}

// Hand-drawn shapes floating around the hero (they drift with the mouse via data-depth).
function Doodles() {
  return (
    <div className="doodles" aria-hidden="true">
      <svg className="dd dd--spiral" data-depth="18" viewBox="0 0 80 60"><path d="M6 40c10-22 26-30 34-20s-6 22-12 12 10-26 26-24 16 18 6 26" fill="none" stroke="#F5D90A" strokeWidth="5" strokeLinecap="round" /></svg>
      <svg className="dd dd--birds" data-depth="10" viewBox="0 0 70 50"><g fill="none" stroke="#7CC4FF" strokeWidth="4" strokeLinecap="round"><path d="M4 8l6 6 6-6" /><path d="M22 4l6 6 6-6" /><path d="M40 8l6 6 6-6" /><path d="M12 26l6 6 6-6" /><path d="M30 24l6 6 6-6" /><path d="M48 28l6 6 6-6" /></g></svg>
      <svg className="dd dd--leaf" data-depth="22" viewBox="0 0 90 70"><path d="M8 60C10 30 30 10 60 8c-2 30-22 50-52 52zM8 60c18-12 30-24 40-40M40 62c10-20 26-30 44-30-4 18-20 30-44 30z" fill="none" stroke="#C8F04A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <svg className="dd dd--zig" data-depth="26" viewBox="0 0 60 40"><path d="M4 30l12-18 10 14 12-20 10 16" fill="none" stroke="#FFB4C8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <span className="dd dd--confetti c1" data-depth="30"></span>
      <span className="dd dd--confetti c2" data-depth="14"></span>
      <span className="dd dd--confetti c3" data-depth="20"></span>
      <svg className="dd dd--squig" data-depth="12" viewBox="0 0 120 30"><path d="M4 18c8-10 14 10 22 0s14 10 22 0 14 10 22 0 14 10 22 0 14 10 22 0" fill="none" stroke="#F5D90A" strokeWidth="3" strokeLinecap="round" /></svg>
    </div>
  );
}

// Three butterflies flapping across the hero (pure CSS animation).
const BUTTERFLY_COLOURS = [
  { light: "#FFB020", dark: "#FF8A00", body: "#3a2a10" },
  { light: "#FFE14D", dark: "#F5C400", body: "#3a2a10" },
  { light: "#9AD0FF", dark: "#5AA8F0", body: "#1d2b3a" },
];

function Butterflies() {
  return (
    <div className="butterflies" aria-hidden="true">
      {BUTTERFLY_COLOURS.map((colour, index) => (
        <svg className={`bf bf--${index + 1}`} viewBox="0 0 40 32" key={index}>
          <g className="wing">
            <path d="M20 16C14 2 2 2 4 12c1 6 10 6 16 4z" fill={colour.light} />
            <path d="M20 16c-6 4-14 10-10 14 4 3 10-6 10-14z" fill={colour.dark} />
          </g>
          <g className="wing wing--r">
            <path d="M20 16c6-14 18-14 16-4-1 6-10 6-16 4z" fill={colour.light} />
            <path d="M20 16c6 4 14 10 10 14-4 3-10-6-10-14z" fill={colour.dark} />
          </g>
          <rect x="19" y="8" width="2" height="18" rx="1" fill={colour.body} />
        </svg>
      ))}
    </div>
  );
}

/* ---------------------------- hero-only hooks ---------------------------- */

// True while the element is visible on screen.
function useIsOnScreen(ref) {
  const [isOnScreen, setIsOnScreen] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isOnScreen;
}

// On desktop, moves each pill into the empty space beside a short headline line
// (a small gap from the words) instead of on top of the letters. On phones the CSS places them.
function usePlacePills(headlineRef, pillList) {
  useEffect(() => {
    const headline = headlineRef.current;
    const lines = headline.querySelectorAll(".line");
    const pills = headline.querySelectorAll(".sticker");
    const GAP = 14;

    function placePills() {
      const isPhone = window.innerWidth <= 720;
      pillList.forEach((pillInfo, index) => {
        const pill = pills[index];
        if (isPhone) {
          pill.removeAttribute("data-placed");
          pill.style.left = pill.style.top = pill.style.right = pill.style.bottom = "";
          return;
        }
        const line = lines[pillInfo.line];
        const words = line.querySelectorAll(".w");
        const firstWord = words[0];
        const lastWord = words[words.length - 1];

        const top = line.offsetTop + line.offsetHeight / 2 - pill.offsetHeight / 2;
        const left = pillInfo.side === "right"
          ? lastWord.offsetLeft + lastWord.offsetWidth + GAP
          : firstWord.offsetLeft - pill.offsetWidth - GAP;

        Object.assign(pill.style, { top: top + "px", left: left + "px", right: "auto", bottom: "auto" });
        pill.dataset.placed = "";
      });
    }

    placePills();
    document.fonts.ready.then(placePills); // measure again once the big font has loaded
    window.addEventListener("resize", placePills, { passive: true });
    return () => window.removeEventListener("resize", placePills);
  }, [headlineRef, pillList]);
}
