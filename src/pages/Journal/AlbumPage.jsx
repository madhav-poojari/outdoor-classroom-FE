// One album (/journal/<album>): its photos in a grid; clicking a photo opens it large.
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { loadJournalPage } from "../../api/pages/journalService.js";
import { loadAlbum } from "../../api/albums/service.js";
import PageMeta from "../../components/common/PageMeta.jsx";
import LoadError from "../../components/common/LoadError.jsx";
import Label from "../../components/common/Label.jsx";
import usePaperPage from "../../hooks/usePaperPage.js";
import { formatAlbumMonth } from "../../utils/albums.js";
import PhotoTag from "./components/PhotoTag.jsx";
import PhotoViewer from "./components/PhotoViewer.jsx";
import "./journal.css";

export default function AlbumPage() {
  const { slug } = useParams();
  const [content, setContent] = useState(null);
  const [album, setAlbum] = useState(undefined); // undefined = loading, null = no such album
  const [openIndex, setOpenIndex] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);
  usePaperPage();

  useEffect(() => {
    loadJournalPage().then(setContent).catch(() => setHasFailed(true));
    loadAlbum(slug)
      .then(setAlbum)
      .catch((error) => (error.status === 404 ? setAlbum(null) : setHasFailed(true)));
  }, [slug]);

  if (hasFailed) return <LoadError />;
  if (!content || album === undefined) return null;

  return (
    <section className="section">
      <PageMeta meta={{ ...content.meta, title: album ? `${album.title} — Outdoor Classroom` : content.meta.title }} />
      <div className="wrap">
        <a className="arrow-link" href="/journal"><span>←</span> {content.back}</a>
        {!album && <p className="lead">{content.notFound}</p>}
        {album && (
          <>
            <header className="album-head">
              <Label>{formatAlbumMonth(album.date)}</Label>
              <h1 className="h2">{album.title}</h1>
              {album.description && <p className="lead">{album.description}</p>}
            </header>
            <ul className="photo-grid">
              {album.photos.map((photo, index) => (
                <li key={photo.id}>
                  <button type="button" onClick={() => setOpenIndex(index)} aria-label={[`${content.viewer.open} ${index + 1}`, photo.caption].filter(Boolean).join(": ")}>
                    <span className="photo-grid__frame">
                      <img src={photo.url} alt={photo.caption || `${album.title}, photo ${index + 1}`} loading="lazy" />
                    </span>
                    <PhotoTag text={photo.caption} />
                  </button>
                </li>
              ))}
            </ul>
            {openIndex !== null && (
              <PhotoViewer
                photos={album.photos}
                index={openIndex}
                labels={content.viewer}
                onMove={setOpenIndex}
                onClose={() => setOpenIndex(null)}
              />
            )}
          </>
        )}
      </div>
    </section>
  );
}
