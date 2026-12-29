// How long an event lasts, worked out from its dates. Returns a key of the catalogue's "durations".
// A one-day event keeps its program's "3h" or "day", because dates cannot tell those two apart.
export function eventDuration(start, end, programDuration) {
  const nights = Math.round((new Date(end || start) - new Date(start)) / 86_400_000);
  if (nights >= 4) return "multiday";
  if (nights >= 1) return "overnight";
  return programDuration === "3h" ? "3h" : "day";
}
