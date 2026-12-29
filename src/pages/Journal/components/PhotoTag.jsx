// PhotoTag: a small grey label over the edge of a photo, holding its description.
// It appears on hover or keyboard focus, and stays visible on touch screens (see journal.css).
// Screen readers skip it, because they already hear the same words as the photo's alt text.
// Example: <PhotoTag text={photo.caption} />
export default function PhotoTag({ text }) {
  if (!text) return null;
  return (
    <span className="photo-tag" aria-hidden="true"><span>{text}</span></span>
  );
}
