import { test } from "node:test";
import assert from "node:assert/strict";
import health, { config } from "../netlify/functions/health.ts";

test("health is served at /api/health", () => {
  assert.equal(config.path, "/api/health");
});

test("health reports ok and APP_ENV", async () => {
  const previous = process.env.APP_ENV;
  try {
    process.env.APP_ENV = "staging";
    const res = await health();
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: "ok", env: "staging" });
  } finally {
    if (previous === undefined) delete process.env.APP_ENV;
    else process.env.APP_ENV = previous;
  }
});

test("health falls back to 'local' when APP_ENV is unset", async () => {
  const previous = process.env.APP_ENV;
  try {
    delete process.env.APP_ENV;
    const res = await health();
    assert.deepEqual(await res.json(), { status: "ok", env: "local" });
  } finally {
    if (previous !== undefined) process.env.APP_ENV = previous;
  }
});
