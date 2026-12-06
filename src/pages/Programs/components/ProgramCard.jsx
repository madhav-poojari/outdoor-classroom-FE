// ProgramCard: one experience in a folder — photo with a sticker, real name, quirky name,
// first sentence, duration, ages and the next date on the calendar (or "On request").
// Example: <ProgramCard program={program} durationShort="3 hours" nextEvent={event} labels={content.labels} stickerRotate={-7} />
//   nextEvent → the next upcoming event of this program, or undefined ("On request")
//   labels    → small texts from pages/programs.json → labels (cursor, "Ages", "Next:", "On request")
//   featured  → the wide card that fills a row (see gridLayout in utils/programFilters.js)
//   hidden    → filtered out (kept on the page, hidden by the CSS, like the old site)
import { PHOTO, img, sticker } from "../../../constants/photos.js";
import { formatDay, formatMonth } from "../../../utils/format.js";

// Link to an experience's page (still the old HTML page for now).
function programUrl(program) {
  return `/event.html?program=${encodeURIComponent(program.slug)}`;
}

export default function ProgramCard({ program, durationShort = "", nextEvent, labels, featured, hidden, stickerRotate }) {
  const classes = ["prog", featured && "prog--feat", hidden && "hide"].filter(Boolean).join(" ");
  const firstSentence = program.essence.split(/(?<=\.)\s/)[0];

  return (
    <a className={classes} href={programUrl(program)} data-cursor={labels.cursor}>
      <div className="prog__img">
        <img src={img(PHOTO[program.image])} alt="" loading="lazy" />
        <img className="stk" src={sticker(program.sticker)} alt="" style={{ "--r": `${stickerRotate}deg` }} />
      </div>
      <div className="prog__body">
        <p className="prog__real">{program.real}</p>
        <h3>{program.name}</h3>
        <p className="prog__teaser">{firstSentence}</p>
        <div className="prog__meta">
          <span>{durationShort}</span>
          <span>{labels.agePrefix} {program.age}</span>
          {nextEvent ? (
            <span className="prog__next on">{labels.nextPrefix} {formatDay(nextEvent.startDate)} {formatMonth(nextEvent.startDate)}</span>
          ) : (
            <span className="prog__next">{labels.onRequest}</span>
          )}
          <span className="prog__go" aria-hidden="true">→</span>
        </div>
      </div>
    </a>
  );
}
