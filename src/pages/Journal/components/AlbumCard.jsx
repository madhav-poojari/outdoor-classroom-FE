// AlbumCard: one album as a stack of its photos. Clicking the stack shuffles it;
// the round sticker and the title open the album.
// Example: <AlbumCard album={album} index={0} content={content} />
import PhotoTag from "./PhotoTag.jsx";
import Stack from "../../../components/common/Stack.jsx";
import { sticker } from "../../../constants/photos.js";
import { albumUrl } from "../../../api/albums/service.js";
import { formatAlbumMonth } from "../../../utils/albums.js";

const STICKER_COLORS = ["pink", "blue", "purple"]; // albums take turns

export default function AlbumCard({ album, index, content }) {
  const count = album.photo_count === 1 ? content.photoCountOne : content.photoCountMany;
  const photos = album.photos.map((photo) => (
    <img key={photo.id} src={photo.url} alt={album.description || photo.caption || album.title} loading="lazy" />
  ));

  return (
    <article className="album-card">
      <div className="album-card__stack">
        <Stack cards={photos} label={`${album.title} photos`} layout="pile" frame={8} radius={4} sendToBackOnClick />
        <PhotoTag text={album.description} />
        {/* "stk" gives it the look and hover wiggle of the site's other stickers */}
        <a className="stk album-card__enter" href={albumUrl(album)} aria-label={`${content.open}: ${album.title}`}>
          <img src={sticker(`open-album-${STICKER_COLORS[index % STICKER_COLORS.length]}`)} alt="" draggable="false" />
        </a>
      </div>
      <h2><a href={albumUrl(album)}>{album.title} <span aria-hidden="true">→</span></a></h2>
      <p>{formatAlbumMonth(album.date)} · {count.replace("{count}", album.photo_count)}</p>
    </article>
  );
}
