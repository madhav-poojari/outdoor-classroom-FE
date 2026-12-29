// Admin → one album: first its details, then (once saved) its photos.
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAlbum } from "../../api/admin/albums.js";
import { loadPrograms } from "../../api/programs/service.js";
import AlbumForm from "./components/AlbumForm.jsx";
import PhotoManager from "./components/PhotoManager.jsx";

export default function AlbumAdminPage() {
  const { id } = useParams(); // "new" for a new album
  const isNew = id === "new";
  const [album, setAlbum] = useState(null);
  const [programs, setPrograms] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const reload = () => getAlbum(id).then(setAlbum).catch((failure) => setError(failure.message));

  useEffect(() => {
    loadPrograms().then((catalogue) => setPrograms(catalogue.programs)).catch(() => {});
    if (!isNew) reload();
  }, [id]);

  if (!isNew && !album) return <p role="status">{error || "Loading…"}</p>;

  function saved(savedAlbum) {
    setAlbum(savedAlbum);
    if (isNew) navigate(`/admin/journal/${savedAlbum.id}`, { replace: true });
  }

  return (
    <>
      <div className="adm-head">
        <h1>{isNew ? "New album" : album.title}</h1>
        <button type="button" className="ghost-btn" onClick={() => navigate("/admin/journal")}>← All albums</button>
      </div>
      {error && <p className="adm-error" role="alert">{error}</p>}
      <AlbumForm key={album?.id || "new"} album={album} programs={programs} onSaved={saved} />
      {album
        ? <PhotoManager album={album} onChange={reload} onAlbum={setAlbum} />
        : <p className="adm-hint">Save the album first, then add its photos.</p>}
    </>
  );
}
