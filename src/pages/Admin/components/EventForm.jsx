// EventForm: add or edit one event, with a live preview of its ticket.
// The same rules are checked again by the backend.
import { useState } from "react";
import { saveEvent } from "../../../api/admin/events.js";
import { withProgramDetails } from "../../../api/events/service.js";
import { fromForm } from "../../../utils/eventForm.js";
import TicketCard from "../../../components/events/TicketCard.jsx";
import Field from "./Field.jsx";

const PREVIEW_LABELS = { cursor: "View", agePrefix: "Ages", seatsLeft: "Only {count} seats left" };

export default function EventForm({ id, initialValues, catalogue, onSaved, onCancel }) {
  const [form, setForm] = useState(initialValues);
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const set = (changes) => setForm((old) => ({ ...old, ...changes }));
  // Every input below: <input {...input("city")} />
  const input = (name) => ({ name, value: form[name], onChange: (change) => set({ [name]: change.target.value }) });

  // Picking a program fills in the title and age group; both can still be changed.
  function pickProgram(change) {
    const program = catalogue.programs.find((item) => item.slug === change.target.value);
    set({ program: change.target.value, title: program?.name || "", age: program?.age || "" });
  }

  async function submit(submitEvent) {
    submitEvent.preventDefault();
    setIsBusy(true);
    setError("");
    try {
      const saved = await saveEvent(id, fromForm(form));
      onSaved(saved.title);
    } catch (failure) {
      setError(failure.message);
      setIsBusy(false);
    }
  }

  const canPreview = form.program && form.start;

  return (
    <>
      <div className="adm-head"><h1>{id ? "Edit event" : "New event"}</h1></div>
      <div className="adm-editor">
        <form className="adm-card adm-grid" onSubmit={submit}>
          <Field label="Program *" wide>
            <select name="program" value={form.program} onChange={pickProgram} required>
              <option value="" disabled>Choose a program</option>
              {catalogue.programs.map((program) => <option key={program.slug} value={program.slug}>{program.name}</option>)}
            </select>
          </Field>
          <Field label="Title *" wide><input {...input("title")} required maxLength={120} /></Field>
          <Field label="Start date *"><input type="date" {...input("start")} required /></Field>
          <Field label="End date" hint="Leave empty for a one-day event"><input type="date" {...input("end")} min={form.start} /></Field>
          <Field label="City *"><input {...input("city")} required maxLength={80} /></Field>
          <Field label="Venue *"><input {...input("venue")} required maxLength={160} /></Field>
          <Field label="Age group *"><input {...input("age")} required maxLength={60} /></Field>
          <Field label="Price ₹ *"><input type="number" min="0" step="1" {...input("price")} required /></Field>
          <Field label="Price note" wide><input {...input("price_note")} maxLength={160} /></Field>
          <Field label="Total seats *"><input type="number" min="1" step="1" {...input("seats_total")} required /></Field>
          <Field label="Seats left *"><input type="number" min="0" max={form.seats_total || undefined} step="1" {...input("seats_left")} required /></Field>
          <Field label="Departure"><input {...input("departure")} maxLength={100} placeholder="Sat 8 AM" /></Field>
          <Field label="Return"><input {...input("return")} maxLength={100} placeholder="Sun 6 PM" /></Field>
          <Field label="Includes *" wide><input {...input("includes")} required maxLength={200} placeholder="Travel, stay, food" /></Field>
          <Field label="Payment *">
            <select {...input("payment")}>
              <option value="razorpay">Razorpay</option>
              <option value="upi">UPI</option>
            </select>
          </Field>
          {form.payment === "razorpay" && (
            <Field label="Payment link" hint="Empty: the button opens WhatsApp"><input type="url" {...input("payment_link")} placeholder="https://" /></Field>
          )}
          <Field label="Photo link" hint="Empty: the program's photo is used" wide><input type="url" {...input("image")} placeholder="https://" /></Field>

          {error && <p className="adm-error adm-field--wide" role="alert">{error}</p>}
          <div className="adm-actions adm-field--wide">
            <button type="submit" className="dark-btn" disabled={isBusy}>{isBusy ? "Saving…" : "Save event"}</button>
            <button type="button" className="ghost-btn" onClick={onCancel}>Cancel</button>
          </div>
        </form>

        <aside aria-label="Preview">
          <p>Preview</p>
          {canPreview
            ? <div inert><TicketCard event={withProgramDetails(fromForm(form), catalogue)} labels={PREVIEW_LABELS} /></div>
            : <p className="adm-hint">Choose a program and a start date to see the ticket.</p>}
        </aside>
      </div>
    </>
  );
}
