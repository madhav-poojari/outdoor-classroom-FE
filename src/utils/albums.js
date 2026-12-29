// Small helpers for showing albums.

// The polaroid tilts, in the order of the original Home page design.
const TILTS = [-4, 3, -2, 5, -5, 2, -3];

export function albumTilt(index) {
  return TILTS[index % TILTS.length];
}

// "2026-12-05" → "Dec"
export function formatShortMonth(day) {
  return new Date(day + "T00:00:00").toLocaleDateString("en-US", { month: "short" });
}

// "2026-12-05" → "December 2026"
export function formatAlbumMonth(day) {
  return new Date(day + "T00:00:00").toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}
