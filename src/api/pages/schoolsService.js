// Schools page content: every heading, list, pathway and case-study phase on /schools.
// loadSchoolsPage() is the ONLY place this content comes from. Today it reads public/data/pages/schools.json;
// when the Go backend is ready, change the URL below to the API and nothing else changes.

export async function loadSchoolsPage() {
  const response = await fetch("/data/pages/schools.json");
  if (!response.ok) throw new Error(`Could not load schools.json (${response.status})`);
  return response.json();
}
