import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

// Run with the site dev server and PORT supplied by worktree-env.
const browser = await chromium.launch();
const output = fileURLToPath(
  new URL("../uiverify-screenshots/get-started/", import.meta.url)
);
await mkdir(output, { recursive: true });

const captureViewport = async (width: number): Promise<void> => {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { height: 900, width },
  });
  await page.goto(`http://localhost:${process.env.PORT}/`, {
    waitUntil: "domcontentloaded",
  });
  await page.getByTestId("homepage").waitFor();
  await page.evaluate(async () => await document.fonts.ready);
  await page.screenshot({
    animations: "disabled",
    path: `${output}${width}-default.png`,
    style: "nextjs-portal { visibility: hidden !important; }",
  });
  assert.equal(
    await page.evaluate(
      (): boolean => document.documentElement.scrollWidth <= window.innerWidth
    ),
    true,
    "The homepage does not cause horizontal page overflow"
  );
  await page.close();
};

try {
  await captureViewport(1440);
  await captureViewport(390);
  console.log(`Palines homepage verified; captures in ${output}`);
} finally {
  await browser.close();
}
