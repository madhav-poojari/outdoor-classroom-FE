// PictureInput: upload the event's picture. "value" is its address, empty when the program's photo is used.
// The picture uploads as soon as it is chosen; the event keeps it once you save.
// Example: <PictureInput value={form.image} onChange={(url) => …} onBusy={setIsUploading} />
import { useState } from "react";
import { uploadEventPicture } from "../../../api/admin/events.js";
import { preparePhoto } from "../../../utils/preparePhoto.js";

export default function PictureInput({ value, onChange, onBusy }) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  async function upload(change) {
    const file = change.target.files[0];
    change.target.value = ""; // so the same file can be chosen again after a failure
    if (!file) return;
    setIsUploading(true);
    onBusy(true);
    setError("");
    try {
      onChange(await uploadEventPicture(await preparePhoto(file)));
    } catch (failure) {
      setError(failure.message);
    }
    setIsUploading(false);
    onBusy(false);
  }

  return (
    <div className="adm-field adm-field--wide" role="group" aria-label="Event picture">
      <span>Event picture</span>
      <div className="adm-picture">
        {value && <img src={value} alt="Chosen event picture" />}
        <label className="ghost-btn adm-upload">
          {isUploading ? "Uploading…" : value ? "Change picture" : "Upload picture"}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={isUploading} />
        </label>
        {value && <button type="button" className="ghost-btn" onClick={() => onChange("")}>Remove</button>}
      </div>
      <small>JPG, PNG or WebP, up to 10 MB. Without one, the program's photo is used.</small>
      {error && <p className="adm-error" role="alert">{error}</p>}
    </div>
  );
}
