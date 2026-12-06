// Experiences page content (/programs): hero, filter labels, folder order and stickers, call to action.
// loadProgramsPage() is the ONLY place this content comes from. Today it reads public/data/pages/programs.json;
// when the Go backend is ready, change the URL below to the API and nothing else changes.
// (The experiences themselves come from loadPrograms() in api/programs/service.js, not from here.)

export async function loadProgramsPage() {
  const response = await fetch("/data/pages/programs.json");
  if (!response.ok) throw new Error(`Could not load programs.json (${response.status})`);
  return response.json();
}
