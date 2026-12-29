// Admin → Calendar: upcoming and past events, with add, edit, duplicate and delete.
import { useEffect, useState } from "react";
import { loadEvents } from "../../api/events/service.js";
import { loadPrograms } from "../../api/programs/service.js";
import { deleteEvent } from "../../api/admin/events.js";
import { formatDateRange, formatPrice } from "../../utils/format.js";
import { toForm, EMPTY_EVENT } from "../../utils/eventForm.js";
import EventForm from "./components/EventForm.jsx";

export default function CalendarAdminPage() {
  const [events, setEvents] = useState(null);
  const [catalogue, setCatalogue] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showPast, setShowPast] = useState(false);
  const [editing, setEditing] = useState(null); // { id, values } while the form is open

  const reload = () => loadEvents().then(setEvents).catch((failure) => setError(failure.message));

  useEffect(() => {
    reload();
    loadPrograms().then(setCatalogue).catch((failure) => setError(failure.message));
  }, []);

  const openForm = (id, values) => {
    setMessage("");
    setError("");
    setEditing({ id, values });
  };
  const formValues = (event) => toForm({ ...event, image: event.ownImage });

  async function remove(event) {
    if (!window.confirm(`Delete "${event.title}" on ${event.start}? This cannot be undone.`)) return;
    try {
      await deleteEvent(event.id);
      setMessage(`Deleted "${event.title}".`);
    } catch (failure) {
      setError(failure.message);
    }
    reload();
  }

  function saved(title) {
    setEditing(null);
    setMessage(`Saved "${title}".`);
    reload();
  }

  if (!events || !catalogue) return <p role="status">{error || "Loading…"}</p>;

  if (editing) {
    return <EventForm id={editing.id} initialValues={editing.values} catalogue={catalogue} onSaved={saved} onCancel={() => setEditing(null)} />;
  }

  const today = new Date(new Date().setHours(0, 0, 0, 0));
  const shown = events.filter((event) => (event.endDate < today) === showPast);
  if (showPast) shown.reverse(); // most recent first

  return (
    <>
      <div className="adm-head">
        <h1>Calendar</h1>
        <button type="button" className="dark-btn" onClick={() => openForm(null, EMPTY_EVENT)}>+ Add event</button>
      </div>
      <div className="adm-tabs">
        <button type="button" aria-pressed={!showPast} onClick={() => setShowPast(false)}>Upcoming</button>
        <button type="button" aria-pressed={showPast} onClick={() => setShowPast(true)}>Past</button>
      </div>
      {message && <p className="adm-ok" role="status">{message}</p>}
      {error && <p className="adm-error" role="alert">{error}</p>}
      {shown.length === 0 && <p>No {showPast ? "past" : "upcoming"} events.</p>}
      <ul className="adm-list">
        {shown.map((event) => (
          <li key={event.id} className="adm-row">
            <img src={event.image} alt="" loading="lazy" />
            <div>
              <strong>{event.title}</strong>
              <span>{formatDateRange(event)} {event.startDate.getFullYear()} · {event.city} · {formatPrice(event.price)} · {event.seats_left}/{event.seats_total} seats</span>
            </div>
            <button type="button" onClick={() => openForm(event.id, formValues(event))} aria-label={`Edit ${event.title}`}>Edit</button>
            {/* a copy keeps everything but the dates and the seats sold */}
            <button type="button" onClick={() => openForm(null, { ...formValues(event), start: "", end: "", seats_left: String(event.seats_total) })} aria-label={`Duplicate ${event.title}`}>Duplicate</button>
            <button type="button" className="adm-danger" onClick={() => remove(event)} aria-label={`Delete ${event.title}`}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
