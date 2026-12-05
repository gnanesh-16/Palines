import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CAPABILITIES,
  FAQS,
  INTEGRATIONS,
  NAV_ITEMS,
  USE_CASES,
} from "./palines-data";

void test("homepage sections avoid legacy Retra or ChatJS branding", () => {
  const allText = [
    ...NAV_ITEMS.map((item) => item.label),
    ...CAPABILITIES.map((item) => item.label),
    ...USE_CASES.map((item) => `${item.title} ${item.description}`),
    ...INTEGRATIONS.map((item) => `${item.name} ${item.category}`),
    ...FAQS.map((item) => `${item.question} ${item.answer}`),
  ].join("\n");

  assert.doesNotMatch(allText, /\bRetra\b/iu);
  assert.doesNotMatch(allText, /\bChatJS\b/iu);
});

void test("all 16 integrations have unique IDs and names", () => {
  assert.equal(INTEGRATIONS.length, 16);
  assert.equal(new Set(INTEGRATIONS.map((i) => i.id)).size, 16);
  assert.equal(new Set(INTEGRATIONS.map((i) => i.name)).size, 16);
});
