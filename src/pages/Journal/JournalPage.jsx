// Photo journal (/journal): every album as a polaroid, newest first. Clicking one opens the album.
import { useEffect, useState } from "react";
import { loadJournalPage } from "../../api/pages/journalService.js";
import { loadAlbums } from "../../api/albums/service.js";
import PageMeta from "../../components/common/PageMeta.jsx";
import LoadError from "../../components/common/LoadError.jsx";
import Hero from "./components/Hero.jsx";
import AlbumCard from "./components/AlbumCard.jsx";
import usePaperPage from "../../hooks/usePaperPage.js";
import "./journal.css";

export default function JournalPage() {
  const [content, setContent] = useState(null);
  const [albums, setAlbums] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);
  usePaperPage();

  useEffect(() => {
    Promise.all([loadJournalPage(), loadAlbums()])
      .then(([pageContent, albumList]) => {
        setContent(pageContent);
        setAlbums(albumList);
      })
      .catch(() => setHasFailed(true));
  }, []);

  if (hasFailed) return <LoadError />;
  if (!content) return null; // the curtain covers the page while the content loads

  return (
    <>
      <PageMeta meta={content.meta} />
      <Hero content={content} />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap album-grid">
          {albums.map((album, index) => (
            <AlbumCard key={album.slug} album={album} index={index} content={content} />
          ))}
          {albums.length === 0 && <p className="lead">{content.empty}</p>}
        </div>
      </section>
    </>
  );
}
