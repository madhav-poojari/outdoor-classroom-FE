// Photo journal page wording (/journal). Comes from the backend.
import { apiGet } from "../client.js";

export function loadJournalPage() {
  return apiGet("/content/page-journal");
}
