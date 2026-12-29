// Staff actions on photo journal albums and their photos.
import { adminRequest } from "../client.js";

export const listAlbums = () => adminRequest("GET", "/albums");
export const getAlbum = (id) => adminRequest("GET", `/albums/${id}`);
export const deleteAlbum = (id) => adminRequest("DELETE", `/albums/${id}`);
export const orderPhotos = (albumId, ids) => adminRequest("PUT", `/albums/${albumId}/order`, { ids });
export const saveCaption = (photoId, caption) => adminRequest("PATCH", `/photos/${photoId}`, { caption });
export const deletePhoto = (photoId) => adminRequest("DELETE", `/photos/${photoId}`);

export function saveAlbum(id, album) {
  return id ? adminRequest("PUT", `/albums/${id}`, album) : adminRequest("POST", "/albums", album);
}

export function uploadPhoto(albumId, blob) {
  const form = new FormData();
  form.append("file", blob, "photo.jpg");
  return adminRequest("POST", `/albums/${albumId}/photos`, form);
}
