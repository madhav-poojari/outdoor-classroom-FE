// Home page content: every heading, list, card and label on the Home page.
// loadHomePage() is the ONLY place this content comes from. Today it reads public/data/pages/home.json;
// when the Go backend is ready, change the URL below to the API and nothing else changes.
// (Events for "Up next" come from loadEvents() in api/events/service.js, not from here.)

export async function loadHomePage() {
  const response = await fetch("/data/pages/home.json");
  if (!response.ok) throw new Error(`Could not load home.json (${response.status})`);
  return response.json();
}
