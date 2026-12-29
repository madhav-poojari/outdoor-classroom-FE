// Photo journal albums (public). Each album: { slug, title, date, description, cover_url, photo_count }
// photos: [{ id, url, caption }] — in the list only the first 4 (cover first), all of them when one album is opened.
import { apiGet } from "../client.js";

// Newest first.
export function loadAlbums() {
  return apiGet("/albums");
}

export function loadAlbum(slug) {
  return apiGet(`/albums/${encodeURIComponent(slug)}`);
}

export function albumUrl(album) {
  return `/journal/${encodeURIComponent(album.slug)}`;
}
