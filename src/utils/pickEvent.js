// Which program and dated event the Event page shows. Same rules as the old pages.js → eventPage().
//   ?id=…      → that event (even a past one) and its program
//   ?program=… → that program and its next upcoming date (event is null if it has none)
//   (a program typed by staff is not in the catalogue, so it comes with the event)
//   neither, or an unknown value → the default program
// Also returns "runs": every upcoming date of the chosen program.
export function pickEvent({ events, programs, id, slug, defaultSlug, today }) {
  const findProgram = (wanted) => programs.find((program) => program.slug === wanted);
  const byId = events.find((event) => event.id === id);
  const program = findProgram(byId?.program) || byId?.programDetails || findProgram(slug) || findProgram(defaultSlug);
  const runs = events.filter((event) => event.program === program.slug && event.endDate >= today);
  return { program, event: byId || runs[0] || null, runs };
}
