// AlbumForm: the title, date, program and description of an album.
import { useState } from "react";
import { saveAlbum } from "../../../api/admin/albums.js";
import Field from "./Field.jsx";

export default function AlbumForm({ album, programs, onSaved }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  async function submit(submitEvent) {
    submitEvent.preventDefault();
    const values = Object.fromEntries(new FormData(submitEvent.currentTarget));
    setIsBusy(true);
    setError("");
    setMessage("");
    try {
      const saved = await saveAlbum(album?.id, { ...values, permission: values.permission === "on", cover_photo_id: album?.cover_photo_id || "" });
      setMessage("Album saved.");
      onSaved(saved);
    } catch (failure) {
      setError(failure.message);
    }
    setIsBusy(false);
  }

  return (
    <form className="adm-card adm-grid" onSubmit={submit}>
      <Field label="Title *" wide><input name="title" defaultValue={album?.title} required maxLength={80} /></Field>
      <Field label="Date of the trip *"><input type="date" name="date" defaultValue={album?.date} required /></Field>
      <Field label="Program">
        {/* the key makes the saved program show once the list has arrived */}
        <select key={programs.length} name="program" defaultValue={album?.program || ""}>
          <option value="">None</option>
          {programs.map((program) => <option key={program.slug} value={program.slug}>{program.name}</option>)}
        </select>
      </Field>
      <Field label="Description" wide><textarea name="description" defaultValue={album?.description} maxLength={300} rows={2} /></Field>
      <label className="adm-check adm-field--wide">
        <input type="checkbox" name="permission" required />
        <span>We have permission (from parents, for children) to publish the photos in this album. *</span>
      </label>
      {error && <p className="adm-error adm-field--wide" role="alert">{error}</p>}
      <div className="adm-actions adm-field--wide">
        <button type="submit" className="dark-btn" disabled={isBusy}>{isBusy ? "Saving…" : "Save album"}</button>
        {message && <span className="adm-ok" role="status">{message}</span>}
      </div>
    </form>
  );
}
