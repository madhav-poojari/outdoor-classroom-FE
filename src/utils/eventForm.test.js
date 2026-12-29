import { test } from "node:test";
import assert from "node:assert/strict";
import { toForm, fromForm } from "./eventForm.js";
import { scaledSize } from "./preparePhoto.js";

test("form values go back to numbers, and extra fields are dropped", () => {
  const form = toForm({ title: "A", price: 0, seats_total: 5, seats_left: 0, payment: "upi", payment_link: "https://x.y", startDate: new Date() });
  assert.equal(form.price, "0");
  assert.equal("startDate" in form, false);
  const event = fromForm(form);
  assert.equal(event.price, 0);
  assert.equal(event.seats_left, 0);
  assert.equal(event.payment_link, ""); // UPI has no payment link
});

test("large pictures shrink, small ones stay", () => {
  assert.deepEqual(scaledSize(4000, 3000), { width: 2000, height: 1500 });
  assert.deepEqual(scaledSize(800, 600), { width: 800, height: 600 });
});
