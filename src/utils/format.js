// Formatting helpers for dates and prices, e.g. "7 Nov – 8 Nov" and "₹3,000".

const DAY_AND_MONTH = { day: "numeric", month: "short" };

// "7" from a Date
export function formatDay(date) {
  return date.toLocaleDateString("en-IN", { day: "numeric" });
}

// "Nov" from a Date
export function formatMonth(date) {
  return date.toLocaleDateString("en-IN", { month: "short" });
}

// "December 2026" (calendar month title)
export function formatMonthTitle(date) {
  return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

// "Saturday, 13 December" (calendar list title for a picked day)
export function formatLongDay(date) {
  return date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
}

// One-day event → "Sat, 15 Nov". Multi-day event → "7 Nov – 8 Nov".
export function formatDateRange(event) {
  const isOneDay = !event.end || event.end === event.start;
  if (isOneDay) {
    return event.startDate.toLocaleDateString("en-IN", { weekday: "short", ...DAY_AND_MONTH });
  }
  const start = event.startDate.toLocaleDateString("en-IN", DAY_AND_MONTH);
  const end = event.endDate.toLocaleDateString("en-IN", DAY_AND_MONTH);
  return `${start} – ${end}`;
}

// 3000 → "₹3,000"
export function formatPrice(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}
