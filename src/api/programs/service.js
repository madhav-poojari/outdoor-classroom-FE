// Programs: the catalogue of experiences, plus their categories and durations.
// loadPrograms() is the ONLY place they come from. Today it reads public/data/programs.json;
// when the Go backend is ready, change the URL below to the API and nothing else changes.
//
// programs.json holds:
//   categories → "in-city": { label, short, color, blurb }   (short = filter button text; colour used across the site)
//   durations  → "day": { label: "Day outing (8–10 hrs)", short: "Day outing" }   (short = on cards and in filters)
//   programs   → the list; "image" and each venue's "photo" are names from PHOTO in src/constants/photos.js.
//                Quirky names are SUGGESTIONS; the client can rename freely.

export async function loadPrograms() {
  const response = await fetch("/data/programs.json");
  if (!response.ok) throw new Error(`Could not load programs.json (${response.status})`);
  return response.json();
}
