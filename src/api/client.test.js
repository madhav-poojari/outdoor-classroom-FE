import { test } from "node:test";
import assert from "node:assert/strict";
import { adminRequest, setLoggedOutHandler } from "./client.js";

// A pretend backend: the first admin call says "token expired", refresh gives a new one.
function fakeBackend({ refreshWorks }) {
  const calls = [];
  let token = "old";
  globalThis.fetch = async (url, options) => {
    calls.push(url.replace("/api/v1/outdoor", ""));
    const reply = (status, data) => ({ ok: status < 400, status, json: async () => ({ success: status < 400, data, message: "no" }) });
    if (url.endsWith("/auth/refresh")) {
      if (!refreshWorks) return reply(401);
      token = "new";
      return reply(200, { access_token: "new" });
    }
    return options.headers.Authorization === `Bearer ${token}` && token === "new" ? reply(200, "done") : reply(401);
  };
  return calls;
}

test("an expired login is renewed once, even with two requests at the same time", async () => {
  const calls = fakeBackend({ refreshWorks: true });
  const results = await Promise.all([adminRequest("GET", "/a"), adminRequest("GET", "/b")]);
  assert.deepEqual(results, ["done", "done"]);
  assert.equal(calls.filter((path) => path === "/auth/refresh").length, 1);
});

test("when the login cannot be renewed, the admin pages are told", async () => {
  fakeBackend({ refreshWorks: false });
  let loggedOut = false;
  setLoggedOutHandler(() => (loggedOut = true));
  // a token left over from the test above is now wrong for this backend
  await assert.rejects(adminRequest("GET", "/a"));
  assert.ok(loggedOut);
});
