// Date helpers for the Calendar page: which days a month grid shows, which events fall on a day,
// and which month to open on. Same rules as the old pages.js → calendar(). (The filters are in eventFilters.js.)

export function isSameDay(a, b) {
  return a.toDateString() === b.toDateString();
}

// Events that run on "day" (a multi-day event counts on every day from start to end).
export function eventsOnDay(events, day) {
  return events.filter((event) => day >= event.startDate && day <= event.endDate);
}

// The days shown for a month, Monday first: the few days of the previous month that fill the first week,
// the month itself, then the next month's days to finish row 5. If the month runs into a 6th row,
// that row stops on the month's last day (same as the old page).
export function monthGridDays(month) {
  const firstWeekday = (month.getDay() + 6) % 7; // 0 = Monday … 6 = Sunday
  const gridStart = new Date(month.getFullYear(), month.getMonth(), 1 - firstWeekday);
  const days = [];
  for (let index = 0; index < 42; index++) {
    const day = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
    // from the 6th row on, show no days of the next month
    if (index >= 35 && day.getMonth() !== month.getMonth()) break;
    days.push(day);
  }
  return days;
}

// Open on this month, unless the first upcoming event starts after this month ends: then open on its month.
export function startMonth(today, upcomingEvents) {
  const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastDayOfThisMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const firstEvent = upcomingEvents[0];
  if (firstEvent && firstEvent.startDate > lastDayOfThisMonth) {
    return new Date(firstEvent.startDate.getFullYear(), firstEvent.startDate.getMonth(), 1);
  }
  return thisMonth;
}

// Moves a month forwards (+1) or backwards (-1).
export function addMonths(month, count) {
  return new Date(month.getFullYear(), month.getMonth() + count, 1);
}
