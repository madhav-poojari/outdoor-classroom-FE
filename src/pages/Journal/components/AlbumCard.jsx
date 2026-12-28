// AlbumCard: one album as a taped polaroid, with its month and number of photos.
// Example: <AlbumCard album={album} index={0} content={content} />
import Polaroid from "../../../components/common/Polaroid.jsx";
import { albumUrl } from "../../../api/albums/service.js";
import { albumTilt, formatAlbumMonth } from "../../../utils/albums.js";

export default function AlbumCard({ album, index, content }) {
  const count = album.photo_count === 1 ? content.photoCountOne : content.photoCountMany;

  return (
    <a className="album-card" href={albumUrl(album)}>
      <Polaroid src={album.cover_url} caption={album.title} rotate={albumTilt(index)} reveal />
      <p>{formatAlbumMonth(album.date)} · {count.replace("{count}", album.photo_count)}</p>
    </a>
  );
}
