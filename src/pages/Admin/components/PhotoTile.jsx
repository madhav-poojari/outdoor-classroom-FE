// PhotoTile: one uploaded photo in the admin, with its caption and buttons.
// The caption is saved when you leave the box.
export default function PhotoTile({ photo, number, isCover, isFirst, isLast, onMove, onCaption, onCover, onRemove }) {
  return (
    <li className="adm-card">
      <img src={photo.url} alt={photo.caption || `Photo ${number}`} loading="lazy" />
      <input
        defaultValue={photo.caption}
        maxLength={80}
        placeholder="Describe this photo (shown on it)"
        aria-label={`Caption for photo ${number}`}
        onBlur={(leave) => leave.target.value !== photo.caption && onCaption(leave.target.value)}
      />
      <div className="adm-actions">
        <button type="button" onClick={() => onMove(-1)} disabled={isFirst} aria-label={`Move photo ${number} earlier`}>←</button>
        <button type="button" onClick={() => onMove(1)} disabled={isLast} aria-label={`Move photo ${number} later`}>→</button>
        <button type="button" onClick={onCover} disabled={isCover}>{isCover ? "Cover ✓" : "Make cover"}</button>
        <button type="button" className="adm-danger" onClick={onRemove} aria-label={`Remove photo ${number}`}>Remove</button>
      </div>
    </li>
  );
}
