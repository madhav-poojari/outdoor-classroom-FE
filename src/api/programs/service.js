// Programs: the catalogue of experiences, plus their categories and durations.
// loadPrograms() is the ONLY place they come from: the backend, /api/v1/outdoor/content/programs.
//
// The catalogue holds:
//   categories → "in-city": { label, short, color, blurb }   (short = filter button text; colour used across the site)
//   durations  → "day": { label: "Day outing (8–10 hrs)", short: "Day outing" }   (short = on cards and in filters)
//   programs   → the list; "image" and each venue's "photo" are names from PHOTO in src/constants/photos.js.
//                Quirky names are SUGGESTIONS; the client can rename freely.
import { apiGet } from "../client.js";

export function loadPrograms() {
  return apiGet("/content/programs");
}
