// Venues: a sideways-scrolling row of places this program can run, with ← → buttons.
import { useRef } from "react";
import Label from "../../../components/common/Label.jsx";
import { PHOTO, img } from "../../../constants/photos.js";

export default function Venues({ labels, venues, colour }) {
  const rowRef = useRef(null);
  const scroll = (distance) => rowRef.current.scrollBy({ left: distance, behavior: "smooth" });

  return (
    <section className="ev-section">
      <div className="sec-head">
        <Label>{labels.venues}</Label>
        <div className="v-nav">
          <button aria-label={labels.previousVenue} onClick={() => scroll(-320)}>←</button>
          <button aria-label={labels.nextVenue} onClick={() => scroll(320)}>→</button>
        </div>
      </div>
      <div className="venues" ref={rowRef}>
        {venues.map((venue) => (
          <a key={venue.name} className="pcard venue" href="#">
            <img src={img(PHOTO[venue.photo] || PHOTO.hills)} alt="" loading="lazy" />
            <div className="chip">
              <span className="chip__icon" style={{ background: `var(--${colour})`, color: `var(--${colour}-ink)` }}>
                <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
              </span>
              <div><h4>{venue.name}</h4><p>{venue.city}</p></div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
