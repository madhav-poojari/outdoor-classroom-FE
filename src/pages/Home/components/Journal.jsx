// Journal: "Fresh from the trail", a strip of taped polaroids: the newest 7 albums, each opening its album.
// Old index.html lines 273–279. Headings come from the home page content; photos from loadAlbums().
import { albumUrl } from "../../../api/albums/service.js";
import { formatShortMonth, albumTilt } from "../../../utils/albums.js";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Label from "../../../components/common/Label.jsx";
import Polaroid from "../../../components/common/Polaroid.jsx";

// The tape colour cycles plain → blue → pink along the strip.
const TAPES = ["", "tape--blue", "tape--pink"];

export default function Journal({ content, albums }) {
  return (
    <section className="section" id="journal" style={{ paddingBottom: 40 }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
        <div>
          <Label>{content.label}</Label>
          <SplitHeading parts={content.heading} />
        </div>
        <a className="arrow-link" href={content.link.href}>{content.link.label} <span>→</span></a>
      </div>

      <div className="journal-strip">
        {albums.slice(0, 7).map((album, index) => (
          <a className="journal-strip__item" key={album.slug} href={albumUrl(album)}>
            <Polaroid
              src={album.cover_url}
              caption={album.title}
              date={formatShortMonth(album.date)}
              rotate={albumTilt(index)}
              tapeClass={TAPES[index % TAPES.length]}
              reveal
            />
          </a>
        ))}
      </div>
    </section>
  );
}
