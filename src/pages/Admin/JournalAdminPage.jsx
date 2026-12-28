// Admin → Photo journal: all albums, with add, edit and delete.
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { listAlbums, deleteAlbum } from "../../api/admin/albums.js";
import { formatAlbumMonth } from "../../utils/albums.js";

export default function JournalAdminPage() {
  const [albums, setAlbums] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const reload = () => listAlbums().then(setAlbums).catch((failure) => setError(failure.message));
  useEffect(() => {
    reload();
  }, []);

  async function remove(album) {
    if (!window.confirm(`Delete the album "${album.title}" and its ${album.photo_count} photos? This cannot be undone.`)) return;
    try {
      await deleteAlbum(album.id);
    } catch (failure) {
      setError(failure.message);
    }
    reload();
  }

  if (!albums) return <p role="status">{error || "Loading…"}</p>;

  return (
    <>
      <div className="adm-head">
        <h1>Photo journal</h1>
        <button type="button" className="dark-btn" onClick={() => navigate("new")}>+ Add album</button>
      </div>
      <p className="adm-hint">The newest 7 albums (by date) are shown on the home page. An album without photos is not shown to visitors.</p>
      {error && <p className="adm-error" role="alert">{error}</p>}
      {albums.length === 0 && <p>No albums yet.</p>}
      <ul className="adm-list">
        {albums.map((album) => (
          <li key={album.id} className="adm-row">
            {album.cover_url ? <img src={album.cover_url} alt="" loading="lazy" /> : <span className="adm-nophoto" />}
            <div>
              <strong>{album.title}</strong>
              <span>{formatAlbumMonth(album.date)} · {album.photo_count} photos</span>
            </div>
            <button type="button" onClick={() => navigate(album.id)} aria-label={`Edit ${album.title}`}>Edit</button>
            <button type="button" className="adm-danger" onClick={() => remove(album)} aria-label={`Delete ${album.title}`}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
