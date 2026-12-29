// Events: dated runs of a program (Home "Up next", Calendar, Event pages).
// loadEvents() is the ONLY place events come from: the backend, /api/v1/outdoor/events.
import { loadPrograms } from "../programs/service.js";
import { PHOTO, img } from "../../constants/photos.js";
import { apiGet } from "../client.js";
import { eventDuration } from "../../utils/eventDuration.js";

// Returns all events sorted by start date. Each event keeps its "program" slug and gets added:
//   programDetails  → the full program from programs.json
//   category, duration, categoryColor → ready to use;  categoryLabel → "In-city Experiences"
//   durationLabel → "Overnight (1–3 nights)",  durationShort → "Overnight"
//   startDate, endDate → real Date objects;  image → photo URL (the event's own, else the program's)
export async function loadEvents() {
  const [rawEvents, catalogue] = await Promise.all([apiGet("/events"), loadPrograms()]);
  const events = rawEvents.map((event) => withProgramDetails(event, catalogue));
  return events.sort((a, b) => a.startDate - b.startDate);
}

// Staff can type a program that is not in the catalogue: its name is all there is to know about it.
function typedProgram(event) {
  return {
    slug: event.program, name: event.program, category: event.category, age: event.age,
    real: "", essence: "", image: "", sticker: "", activities: [], core: [], venues: [],
  };
}

// One stored event plus everything the pages need from its program (also used by the admin preview).
export function withProgramDetails(event, catalogue) {
  const programDetails = catalogue.programs.find((program) => program.slug === event.program) || typedProgram(event);
  const category = programDetails.category || "in-city";
  const duration = eventDuration(event.start, event.end, programDetails.duration); // from its dates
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
    ownImage: event.image, // empty when the photo comes from the program (the admin form needs to know)
    image: event.image || img(PHOTO[programDetails.image] || PHOTO.hills),
  };
}

// Events that haven't finished yet (today counts as upcoming).
export async function loadUpcomingEvents() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const events = await loadEvents();
  return events.filter((event) => event.endDate >= today);
}

// Link to an event's page.
export function eventUrl(event) {
  return `/event?id=${encodeURIComponent(event.id)}`;
}
