// Staff actions on calendar events. (The list comes from loadEvents() in api/events/service.js.)
import { adminRequest } from "../client.js";

// Creates a new event, or saves changes when an id is given.
export function saveEvent(id, event) {
  if (id) return adminRequest("PUT", `/events/${encodeURIComponent(id)}`, event);
  return adminRequest("POST", "/events", event);
}

// Stores a picture and gives back its address, to be saved with the event.
export async function uploadEventPicture(blob) {
  const form = new FormData();
  form.append("file", blob, "photo.jpg");
  const { url } = await adminRequest("POST", "/event-pictures", form);
  return url;
}

export function deleteEvent(id) {
  return adminRequest("DELETE", `/events/${encodeURIComponent(id)}`);
}
