// The admin event form keeps every field as text; these turn an event into form values and back.

export const EMPTY_EVENT = {
  program: "", category: "", title: "", start: "", end: "", city: "", venue: "", age: "", price: "", price_note: "",
  seats_total: "", seats_left: "", departure: "", return: "", includes: "", payment: "razorpay", payment_link: "", image: "",
};

const NUMBERS = ["price", "seats_total", "seats_left"];

// Only the form's fields are taken: a loaded event also carries program details that are not saved.
export function toForm(event) {
  return Object.fromEntries(Object.keys(EMPTY_EVENT).map((key) => [key, String(event[key] ?? "")]));
}

// A photo address that was only filled in from the program is not stored (see loadEvents).
export function fromForm(form) {
  const event = { ...form };
  for (const key of NUMBERS) event[key] = Number(form[key]);
  if (event.payment !== "razorpay") event.payment_link = "";
  return event;
}
