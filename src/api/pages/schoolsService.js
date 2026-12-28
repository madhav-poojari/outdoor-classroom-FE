// Schools page content: every heading, list, card and label on the Schools page.
// loadPage is the ONLY place this content comes from: the backend, /api/v1/outdoor/content/page-schools.
import { apiGet } from "../client.js";

export function loadSchoolsPage() {
  return apiGet("/content/page-schools");
}
