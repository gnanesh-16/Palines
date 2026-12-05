import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

// Run through bun test:visual:home against the worktree's site dev server.
const url = `http://localhost:${process.env.PORT}/`;
const output = fileURLToPath(
  new URL("../uiverify-screenshots/homepage/", import.meta.url)
);
const sizes = [
  { width: 390, height: 844 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

await mkdir(output, { recursive: true });
const browser = await chromium.launch();
const errors: string[] = [];

try {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    colorScheme: "light",
  });
  page.on("pageerror", (error) => {
    errors.push(error.message);
  });

  for (const size of sizes) {
    // oxlint-disable-next-line eslint/no-await-in-loop -- Inspect each viewport sequentially.
    await page.setViewportSize(size);
    // oxlint-disable-next-line eslint/no-await-in-loop
    await page.goto(url, { waitUntil: "domcontentloaded" });
    // oxlint-disable-next-line eslint/no-await-in-loop
    await page.getByTestId("homepage").waitFor();
    // oxlint-disable-next-line eslint/no-await-in-loop
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    // oxlint-disable-next-line eslint/no-await-in-loop -- Inspect each viewport sequentially.
    const fitsViewport = await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    );
    assert.equal(
      fitsViewport,
      true,
      `No horizontal overflow at ${size.width}x${size.height}`
    );
    // oxlint-disable-next-line eslint/no-await-in-loop
    await page.screenshot({
      animations: "disabled",
      path: `${output}palines-${size.width}x${size.height}.png`,
    });
  }

  // Verify view tabs and integrations toggle
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.getByRole("link", { name: "Integrations", exact: true }).click();
  assert.equal(
    await page.getByTestId("homepage").getAttribute("data-view"),
    "integrations"
  );
  const gmailBtn = page.getByRole("button", { name: "Connect Gmail" });
  await gmailBtn.click();
  await page.getByRole("button", { name: "Disconnect Gmail" }).waitFor();

  await page.getByRole("button", { name: "Palines home", exact: true }).click();
  assert.equal(
    await page.getByTestId("homepage").getAttribute("data-view"),
    "home"
  );

  // Verify FAQ accordion opens
  const faq = page.getByText("How do I start?", { exact: true });
  await faq.click();
  await page
    .getByText("Message Palines on WhatsApp or Telegram", { exact: false })
    .waitFor();

  // Verify view transition on footer brand link
  const footerMark = page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Palines home" });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  assert.equal(
    await footerMark.evaluate((el) => getComputedStyle(el).viewTransitionName),
    "palines-home-mark"
  );

  // Verify /app onboarding + workspace
  await page.getByRole("link", { name: "Message Palines" }).first().click();
  await page.waitForURL("**/app");
  await page.getByRole("heading", { name: /The personal agent/u }).waitFor();
  await page.getByRole("button", { name: "Skip to workspace" }).click();
  await page
    .getByRole("heading", { name: "How can I help you today?" })
    .waitFor();
  await page.screenshot({
    animations: "disabled",
    path: `${output}palines-app-workspace.png`,
  });

  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
