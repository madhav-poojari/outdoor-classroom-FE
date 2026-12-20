// CategoryFolder: a coloured folder with a tab ("✦ 01 · In-city Experiences"), a heading and the
// grid of ProgramCards for one category. Folders.jsx renders one per category.
// Example: <CategoryFolder categoryKey="in-city" number={1} category={…} sticker="mud-approved" cards={[…]} durations={…} labels={…} />
//   categoryKey → also the folder's id, so links like /programs#flagship jump to it
//   cards       → [{ program, isVisible, nextEvent }] in display order; the folder hides itself when none are visible
import Reveal from "../../../components/common/Reveal.jsx";
import Sticker from "../../../components/common/Sticker.jsx";
import ProgramCard from "./ProgramCard.jsx";
import { gridLayout } from "../../../utils/programFilters.js";

// Card stickers lean a little, each a different way (the old site picked these at random).
const STICKER_TILTS = [-7, 5, -3, 8, -5, 3, -9];

export default function CategoryFolder({ categoryKey, number, category, sticker, cards, durations, labels }) {
  const { columns, featureFirst } = gridLayout(cards.length);
  const hasVisibleCards = cards.some((card) => card.isVisible);

  return (
    <Reveal as="section" className={`folder c-${category.color}`} id={categoryKey} hidden={!hasVisibleCards}>
      <span className="folder__tab">✦ {String(number).padStart(2, "0")} · {category.label}</span>
      <div className="folder__body">
        {/* folders alternate their sticker tilt: -8°, 8°, -8°… */}
        <Sticker name={sticker} rotate={number % 2 ? -8 : 8} />
        <div className="folder__head">
          <div>
            <h2>{category.label}</h2>
            <p>{category.blurb}</p>
          </div>
          <span className="tag" style={{ background: "#fff" }}>{cards.length} {labels.experiencesCount}</span>
        </div>
        <div className="prog-grid" style={{ "--cols": columns }}>
          {cards.map(({ program, isVisible, nextEvent }, index) => (
            <ProgramCard
              key={program.slug}
              program={program}
              durationShort={durations[program.duration]?.short}
              nextEvent={nextEvent}
              labels={labels}
              featured={featureFirst && index === 0}
              hidden={!isVisible}
              stickerRotate={STICKER_TILTS[index % STICKER_TILTS.length]}
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
