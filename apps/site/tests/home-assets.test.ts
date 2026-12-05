import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { it } from "node:test";
import path from "node:path";
import { siteConfig } from "../lib/site-config";
import {
  CAPABILITIES,
  CHANGELOG_ROWS,
  CONTACT_CHANNELS,
  FAQS,
  INTEGRATIONS,
  NAV_ITEMS,
  USE_CASES,
} from "../components/home/palines-data";

const publicRoot = fileURLToPath(new URL("../public/", import.meta.url));

void it("ships Palines preview screenshots and core site assets", () => {
  assert.ok(
    existsSync(path.join(publicRoot, siteConfig.appScreenshot.slice(1))),
    `Missing ${siteConfig.appScreenshot}`
  );
  assert.ok(existsSync(path.join(publicRoot, "palines_preview_dark.png")));
  assert.ok(existsSync(path.join(publicRoot, "logo.svg")));
});

void it("ships the complete Palines homepage catalog", () => {
  assert.equal(NAV_ITEMS.length, 4);
  assert.equal(CAPABILITIES.length, 10);
  assert.equal(USE_CASES.length, 4);
  assert.equal(CONTACT_CHANNELS.length, 2);
  assert.equal(INTEGRATIONS.length, 16);
  assert.equal(CHANGELOG_ROWS.length, 6);
  assert.equal(FAQS.length, 6);
});
