// Calendar page content (/calendar): hero, filter labels, calendar labels, list texts.
// loadCalendarPage() is the ONLY place this content comes from. Today it reads public/data/pages/calendar.json;
// when the Go backend is ready, change the URL below to the API and nothing else changes.
// (The events themselves come from loadUpcomingEvents() in api/events/service.js, not from here.)
// Texts with {count} get the number put in, e.g. "{count} upcoming experiences" → "7 upcoming experiences".

export async function loadCalendarPage() {
  const response = await fetch("/data/pages/calendar.json");
  if (!response.ok) throw new Error(`Could not load calendar.json (${response.status})`);
  return response.json();
}
