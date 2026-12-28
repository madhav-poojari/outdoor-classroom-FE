import { test } from "node:test";
import assert from "node:assert/strict";
import { eventDuration } from "./eventDuration.js";

test("the dates decide the duration", () => {
  assert.equal(eventDuration("2026-12-28", "2026-12-31", "3h"), "overnight"); // 3 nights
  assert.equal(eventDuration("2026-12-28", "2027-01-01", "3h"), "multiday"); // 4 nights
  assert.equal(eventDuration("2026-12-28", "", "3h"), "3h");
  assert.equal(eventDuration("2026-12-28", "2026-12-28", "multiday"), "day");
});
