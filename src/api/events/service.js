// Events: dated runs of a program (Home "Up next", Calendar, Event pages).
// loadEvents() is the ONLY place events come from. Today it reads public/data/events.json;
// when the Go backend is ready, change the URL below to /api/v1/outdoor/events and nothing else changes.
// NOTE: all dates, prices and seat counts in events.json are PLACEHOLDERS.
import { loadPrograms } from "../programs/service.js";
import { PHOTO, img } from "../../constants/photos.js";

// Returns all events sorted by start date. Each event keeps its "program" slug and gets added:
//   programDetails  → the full program from programs.json
//   category, duration, categoryColor → ready to use;  categoryLabel → "In-city Experiences"
//   durationLabel → "Overnight (1–3 nights)",  durationShort → "Overnight"
//   startDate, endDate → real Date objects;  image → photo URL (the event's own, else the program's)
export async function loadEvents() {
  const [response, catalogue] = await Promise.all([fetch("/data/events.json"), loadPrograms()]);
  if (!response.ok) throw new Error(`Could not load events.json (${response.status})`);
  const rawEvents = await response.json();

  const events = rawEvents.map((event) => {
    const programDetails = catalogue.programs.find((program) => program.slug === event.program) || {};
    const category = programDetails.category || "in-city";
    const duration = programDetails.duration || "3h";
    const categoryDetails = catalogue.categories[category] || catalogue.categories["in-city"];
    const durationDetails = catalogue.durations[duration] || catalogue.durations["3h"];
    return {
      ...event,
      programDetails,
      category,
      duration,
      categoryColor: categoryDetails.color,
      categoryLabel: categoryDetails.label,
      durationLabel: durationDetails.label,
      durationShort: durationDetails.short,
      startDate: new Date(event.start + "T00:00:00"),
      endDate: new Date((event.end || event.start) + "T00:00:00"),
      image: event.image || img(PHOTO[programDetails.image] || PHOTO.hills),
    };
  });
  return events.sort((a, b) => a.startDate - b.startDate);
}

// Events that haven't finished yet (today counts as upcoming).
export async function loadUpcomingEvents() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const events = await loadEvents();
  return events.filter((event) => event.endDate >= today);
}

// Link to an event's page (still the old HTML page for now).
export function eventUrl(event) {
  return `/event.html?id=${encodeURIComponent(event.id)}`;
}
