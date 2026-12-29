import { test } from "node:test";
import assert from "node:assert/strict";
import { matchProgram } from "./matchProgram.js";
import { pickEvent } from "./pickEvent.js";

const programs = [{ slug: "starry-night", name: "Starry Night" }];

test("a listed name is recognised, a new one is not", () => {
  assert.equal(matchProgram(programs, "starry night").slug, "starry-night");
  assert.equal(matchProgram(programs, "Starry Night Special"), undefined);
});

test("an event with a typed program still opens its page", () => {
  const today = new Date("2027-01-01");
  const event = { id: "kite", program: "Kite Day", endDate: today, programDetails: { slug: "Kite Day", name: "Kite Day" } };
  const picked = pickEvent({ events: [event], programs, id: "kite", defaultSlug: "starry-night", today });
  assert.equal(picked.program.name, "Kite Day");
});
