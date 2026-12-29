// AlbumCard: one album as a stack of its photos. Clicking the stack shuffles it;
// the title opens the album.
// Example: <AlbumCard album={album} content={content} />
import PhotoTag from "./PhotoTag.jsx";
import Stack from "../../../components/common/Stack.jsx";
import { albumUrl } from "../../../api/albums/service.js";
import { formatAlbumMonth } from "../../../utils/albums.js";

export default function AlbumCard({ album, content }) {
  const count = album.photo_count === 1 ? content.photoCountOne : content.photoCountMany;
  const photos = album.photos.map((photo) => (
    <img key={photo.id} src={photo.url} alt={album.description || photo.caption || album.title} loading="lazy" />
  ));

  return (
    <article className="album-card">
      <div className="album-card__stack">
        <Stack cards={photos} label={`${album.title} photos`} layout="pile" frame={8} radius={4} sendToBackOnClick />
        <PhotoTag text={album.description} />
      </div>
      <h2><a href={albumUrl(album)}>{album.title} <span aria-hidden="true">→</span></a></h2>
      <p>{formatAlbumMonth(album.date)} · {count.replace("{count}", album.photo_count)}</p>
    </article>
  );
}
