// PhotoViewer: one photo, large, over the page. Arrow keys move, Esc closes.
// It is a native <dialog>, so the browser keeps keyboard focus inside it and returns it afterwards.
import { useEffect, useRef } from "react";

export default function PhotoViewer({ photos, index, labels, onMove, onClose }) {
  const ref = useRef(null);
  const photo = photos[index];
  const step = (by) => onMove((index + by + photos.length) % photos.length);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  function onKeyDown(event) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label={photo.caption || labels.open}
      onClose={onClose}
      onKeyDown={onKeyDown}
      // a click on the dark area around the photo closes it
      onClick={(event) => event.target === ref.current && ref.current.close()}
    >
      <figure>
        <img src={photo.url} alt={photo.caption || `${labels.open} ${index + 1}`} />
        <figcaption>{photo.caption} <small>{index + 1} / {photos.length}</small></figcaption>
      </figure>
      <div className="viewer__bar">
        <button type="button" className="ghost-btn" onClick={() => step(-1)} aria-label={labels.previous}>←</button>
        <button type="button" className="pill-btn" onClick={() => ref.current.close()}>{labels.close}</button>
        <button type="button" className="ghost-btn" onClick={() => step(1)} aria-label={labels.next}>→</button>
      </div>
    </dialog>
  );
}
