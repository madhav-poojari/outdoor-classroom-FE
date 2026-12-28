// Staff actions on calendar events. (The list comes from loadEvents() in api/events/service.js.)
import { adminRequest } from "../client.js";

// Creates a new event, or saves changes when an id is given.
export function saveEvent(id, event) {
  if (id) return adminRequest("PUT", `/events/${encodeURIComponent(id)}`, event);
  return adminRequest("POST", "/events", event);
}

export function deleteEvent(id) {
  return adminRequest("DELETE", `/events/${encodeURIComponent(id)}`);
}
