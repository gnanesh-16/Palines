import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createSeedState,
  dayLabel,
  MODELS,
  replyFor,
  STORAGE_KEY,
} from "./app-data";

void test("workspace storage key and seed state use Palines branding", () => {
  assert.equal(STORAGE_KEY, "palines-cj-v2");
  const seed = createSeedState();
  assert.equal(seed.model, 0);
  assert.equal(seed.cur, null);
  assert.equal(seed.chats.length, 2);
  assert.equal(MODELS.length, 5);
  assert.equal(dayLabel(0), "Today");
  assert.equal(dayLabel(1), "Yesterday");
  assert.equal(dayLabel(3), "Previous 7 days");
});

void test("demo replies use Palines branding and handle topics", () => {
  assert.match(replyFor("chase the invoice"), /invoice/iu);
  assert.match(replyFor("draft an email reply"), /voice/iu);
  assert.match(replyFor("check my calendar tomorrow"), /standup/iu);
  assert.match(replyFor("plan a trip to Coorg"), /Saturday/iu);
  const fallback = replyFor("hello");
  assert.match(fallback, /\bPalines\b/u);
  assert.doesNotMatch(fallback, /\bRetra\b/iu);
});
