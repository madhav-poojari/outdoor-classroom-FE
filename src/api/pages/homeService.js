// Home page content: every heading, list, card and label on the Home page.
// loadPage is the ONLY place this content comes from: the backend, /api/v1/outdoor/content/page-home.
// (Events for "Up next" come from loadEvents(), and journal photos from loadAlbums().)
import { apiGet } from "../client.js";

export function loadHomePage() {
  return apiGet("/content/page-home");
}
