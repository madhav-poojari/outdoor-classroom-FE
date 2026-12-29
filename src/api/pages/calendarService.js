// Calendar page content: every heading, list, card and label on the Calendar page.
// loadPage is the ONLY place this content comes from: the backend, /api/v1/outdoor/content/page-calendar.
import { apiGet } from "../client.js";

export function loadCalendarPage() {
  return apiGet("/content/page-calendar");
}
