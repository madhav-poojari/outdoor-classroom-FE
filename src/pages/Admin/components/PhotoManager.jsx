// PhotoManager: upload photos into an album, then caption, reorder, set the cover or remove them.
import { useState } from "react";
import { uploadPhoto, orderPhotos, deletePhoto, saveCaption, saveAlbum } from "../../../api/admin/albums.js";
import { preparePhoto } from "../../../utils/preparePhoto.js";
import PhotoTile from "./PhotoTile.jsx";

const MAX_PHOTOS = 50;

export default function PhotoManager({ album, onChange, onAlbum }) {
  const [progress, setProgress] = useState("");
  const [errors, setErrors] = useState([]);
  const photos = album.photos || [];

  async function upload(change) {
    const files = [...change.target.files];
    change.target.value = ""; // so the same file can be chosen again after a failure
    const failed = [];
    const room = MAX_PHOTOS - photos.length;
    if (files.length > room) failed.push(`Only ${room} more photos fit (an album holds ${MAX_PHOTOS}).`);
    setErrors([]);
    // one at a time, so one bad photo does not stop the others
    for (const [index, file] of files.slice(0, room).entries()) {
      setProgress(`Uploading ${index + 1} of ${Math.min(files.length, room)}…`);
      try {
        await uploadPhoto(album.id, await preparePhoto(file));
      } catch (failure) {
        failed.push(`${file.name}: ${failure.message}`);
      }
    }
    setProgress("");
    setErrors(failed);
    onChange();
  }

  // Runs one change, shows its error if any, and reloads the album.
  async function run(action) {
    setErrors([]);
    try {
      await action();
    } catch (failure) {
      setErrors([failure.message]);
    }
    await onChange();
  }

  function move(index, by) {
    const ids = photos.map((photo) => photo.id);
    [ids[index], ids[index + by]] = [ids[index + by], ids[index]];
    run(() => orderPhotos(album.id, ids));
  }

  function makeCover(photo) {
    const { title, date, program, description } = album;
    // permission was confirmed when the album was saved
    run(async () => onAlbum(await saveAlbum(album.id, { title, date, program, description, permission: true, cover_photo_id: photo.id })));
  }

  function remove(photo) {
    if (window.confirm("Remove this photo? This cannot be undone.")) run(() => deletePhoto(photo.id));
  }

  return (
    <section aria-label="Photos">
      <div className="adm-head">
        <h2>Photos ({photos.length})</h2>
        <label className="dark-btn adm-upload">
          + Add photos
          <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={upload} disabled={Boolean(progress)} />
        </label>
      </div>
      {progress && <p role="status">{progress}</p>}
      {errors.map((error) => <p key={error} className="adm-error" role="alert">{error}</p>)}
      <ul className="adm-photos">
        {photos.map((photo, index) => (
          <PhotoTile
            key={photo.id}
            photo={photo}
            number={index + 1}
            isCover={photo.url === album.cover_url}
            isFirst={index === 0}
            isLast={index === photos.length - 1}
            onMove={(by) => move(index, by)}
            onCaption={(caption) => run(() => saveCaption(photo.id, caption))}
            onCover={() => makeCover(photo)}
            onRemove={() => remove(photo)}
          />
        ))}
      </ul>
    </section>
  );
}
