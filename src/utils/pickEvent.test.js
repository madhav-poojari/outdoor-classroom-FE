// Checks for pickEvent.js. Run with:  npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { pickEvent } from "./pickEvent.js";

const programs = [{ slug: "stars" }, { slug: "mud" }];
const events = [
  { id: "stars-past", program: "stars", endDate: new Date(2026, 0, 1) },
  { id: "stars-next", program: "stars", endDate: new Date(2027, 0, 1) },
];
const pick = (id, slug) => pickEvent({ events, programs, id, slug, defaultSlug: "stars", today: new Date(2026, 5, 1) });

test("an id shows that event, even a past one", () => {
  assert.equal(pick("stars-past", null).event.id, "stars-past");
});

test("a program shows its next date, or no event when it has none", () => {
  assert.equal(pick(null, "stars").event.id, "stars-next");
  assert.equal(pick(null, "mud").event, null);
});

test("unknown values fall back to the default program", () => {
  assert.equal(pick("nope", "nope").program.slug, "stars");
});
