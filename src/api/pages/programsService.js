// Programs page content: every heading, list, card and label on the Programs page.
// loadPage is the ONLY place this content comes from: the backend, /api/v1/outdoor/content/page-programs.
import { apiGet } from "../client.js";

export function loadProgramsPage() {
  return apiGet("/content/page-programs");
}
