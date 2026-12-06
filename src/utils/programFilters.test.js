// Checks for programFilters.js. Run with:  npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { matchesAge, matchesFilters, gridLayout } from "./programFilters.js";

test("age filter matches the old site's rules", () => {
  assert.equal(matchesAge("5+", "kids"), true);
  assert.equal(matchesAge("10+", "kids"), false);
  assert.equal(matchesAge("10+", "up-to-12"), true);
  assert.equal(matchesAge("12+", "up-to-12"), true);
  assert.equal(matchesAge("12+", "adults"), true);
  assert.equal(matchesAge("Educators", "adults"), true);
  assert.equal(matchesAge("Educators", "kids"), false);
  assert.equal(matchesAge("All ages", "kids"), true);
  assert.equal(matchesAge("Kids 5+ with a parent", "kids"), true);
  assert.equal(matchesAge("Kids 5+ with a parent", "adults"), false);
});

test("all filters must match", () => {
  const program = { category: "in-city", duration: "3h", age: "8+" };
  assert.equal(matchesFilters(program, { category: "all", duration: "all", age: "all" }), true);
  assert.equal(matchesFilters(program, { category: "travel", duration: "all", age: "all" }), false);
  assert.equal(matchesFilters(program, { category: "in-city", duration: "day", age: "all" }), false);
});

test("grid layout fills every row", () => {
  assert.deepEqual(gridLayout(3), { columns: 3, featureFirst: false });
  assert.deepEqual(gridLayout(7), { columns: 4, featureFirst: true });
  assert.deepEqual(gridLayout(5), { columns: 3, featureFirst: true });
  assert.deepEqual(gridLayout(6), { columns: 3, featureFirst: false });
});
