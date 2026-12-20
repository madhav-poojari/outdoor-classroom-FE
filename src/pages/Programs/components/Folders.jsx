// Folders: one CategoryFolder per category (In-city, Overnight, Travel, Himalayan, Flagship),
// in the order of pages/programs.json → folders, and the "No experiences match" message.
// Old programs.html lines 45–46 (the old page built the folders in pages.js → programs()).
import CategoryFolder from "./CategoryFolder.jsx";
import { matchesFilters } from "../../../utils/programFilters.js";

export default function Folders({ content, catalogue, upcomingEvents, filters }) {
  // A folder needs its category in programs.json; skip it otherwise, so a typo can't break the page.
  const folders = content.folders.filter((folder) => catalogue.categories[folder.category]);

  const folderItems = folders.map((folder) => ({
    folder,
    // Each card's program, whether it passes the filters, and its next date (undefined = "On request").
    // upcomingEvents is sorted by date, so find() returns the soonest.
    cards: catalogue.programs
      .filter((program) => program.category === folder.category)
      .map((program) => ({
        program,
        isVisible: matchesFilters(program, filters),
        nextEvent: upcomingEvents.find((event) => event.program === program.slug),
      })),
  }));
  const visibleTotal = folderItems.flatMap((item) => item.cards).filter((card) => card.isVisible).length;

  return (
    <>
      <div className="wrap" id="folders" style={{ paddingBottom: 40 }}>
        {folderItems.map(({ folder, cards }, index) => (
          <CategoryFolder
            key={folder.category}
            categoryKey={folder.category}
            number={index + 1}
            category={catalogue.categories[folder.category]}
            sticker={folder.sticker}
            cards={cards}
            durations={catalogue.durations}
            labels={content.labels}
          />
        ))}
      </div>
      <p className="empty" id="empty" hidden={visibleTotal > 0}>
        {content.empty.text} <a className="arrow-link" href={content.empty.link.href}>{content.empty.link.label} <span>→</span></a>
      </p>
    </>
  );
}
