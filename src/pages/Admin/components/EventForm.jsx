// EventForm: add or edit one event, with a live preview of its ticket.
// The same rules are checked again by the backend.
import { useState } from "react";
import { saveEvent } from "../../../api/admin/events.js";
import { withProgramDetails } from "../../../api/events/service.js";
import { fromForm } from "../../../utils/eventForm.js";
import TicketCard from "../../../components/events/TicketCard.jsx";
import Field from "./Field.jsx";
import PictureInput from "./PictureInput.jsx";
import ProgramInput from "./ProgramInput.jsx";

const PREVIEW_LABELS = { cursor: "View", agePrefix: "Ages", seatsLeft: "Only {count} seats left" };

export default function EventForm({ id, initialValues, catalogue, onSaved, onCancel }) {
  const [form, setForm] = useState(initialValues);
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const set = (changes) => setForm((old) => ({ ...old, ...changes }));
  // Every input below: <input {...input("city")} />
  const input = (name) => ({ name, value: form[name], onChange: (change) => set({ [name]: change.target.value }) });

  // Picking a listed program fills in the title and age group; both can still be changed.
  function pickProgram(value, program) {
    set({ program: value, ...(program && { title: program.name, age: program.age || "" }) });
  }
  const isNewProgram = form.program !== "" && !catalogue.programs.some((program) => program.slug === form.program);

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
          <Field label="Program *" hint="Choose from the list, or type a new name" wide>
            <ProgramInput name="program" value={form.program} programs={catalogue.programs} onChange={pickProgram} required />
          </Field>
          {isNewProgram && (
            <Field label="Category *" hint="A new program needs one, for its colour and the calendar filter" wide>
              <select {...input("category")} required>
                <option value="" disabled>Choose a category</option>
                {Object.entries(catalogue.categories).map(([key, category]) => <option key={key} value={key}>{category.label}</option>)}
              </select>
            </Field>
          )}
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
          <PictureInput value={form.image} onChange={(image) => set({ image })} onBusy={setIsUploading} />

          {error && <p className="adm-error adm-field--wide" role="alert">{error}</p>}
          <div className="adm-actions adm-field--wide">
            <button type="submit" className="dark-btn" disabled={isBusy || isUploading}>{isBusy ? "Saving…" : "Save event"}</button>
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
