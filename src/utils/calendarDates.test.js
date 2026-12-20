// Checks for calendarDates.js and eventFilters.js. Run with:  npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { monthGridDays, eventsOnDay, startMonth, addMonths } from "./calendarDates.js";
import { matchesFilters } from "./eventFilters.js";

const day = (text) => new Date(text + "T00:00:00");

test("month grid starts on Monday and stops when the month ends after row 5", () => {
  const december = monthGridDays(day("2026-12-01")); // 1 Dec 2026 is a Tuesday
  assert.equal(december[0].toDateString(), day("2026-11-30").toDateString());
  assert.equal(december.length, 35);
  const august = monthGridDays(day("2026-08-01")); // starts on Saturday: 6th row holds only 31 Aug
  assert.equal(august.length, 36);
});

test("multi-day events count on every day they run", () => {
  const events = [{ startDate: day("2026-12-04"), endDate: day("2026-12-06") }];
  assert.equal(eventsOnDay(events, day("2026-12-05")).length, 1);
  assert.equal(eventsOnDay(events, day("2026-12-07")).length, 0);
});

test("opens on this month, or on the first event's month when nothing is on this month", () => {
  const today = day("2026-12-05");
  assert.equal(startMonth(today, [{ startDate: day("2026-12-13") }]).getMonth(), 11);
  assert.equal(startMonth(today, [{ startDate: day("2027-01-09") }]).getMonth(), 0);
  assert.equal(startMonth(today, []).getMonth(), 11);
});

test("filters: 'all' lets everything through, a chosen city must match", () => {
  const event = { city: "Hyderabad", duration: "3h", category: "in-city" };
  assert.equal(matchesFilters(event, { city: "all", duration: "all", category: "all" }), true);
  assert.equal(matchesFilters(event, { city: "Hampi", duration: "all", category: "all" }), false);
});

test("next month after December is January", () => {
  assert.equal(addMonths(day("2026-12-01"), 1).getMonth(), 0);
});
