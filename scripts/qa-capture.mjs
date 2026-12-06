import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

// Usage: node scripts/qa-capture.mjs [output_dir] [--lang <code>] [--map <id>]
// Selectors are structural (not label text), so captures work in every UI language.
const flags = {};
const positional = [];
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i].startsWith('--')) flags[process.argv[i].slice(2)] = process.argv[++i];
  else positional.push(process.argv[i]);
}
const BASE_URL = (() => {
  const url = new URL(process.env.QA_URL || 'http://localhost:5173/');
  url.searchParams.set('lang', flags.lang ?? 'ko');
  return url.toString();
})();
const MAP_ID = flags.map;
const OUT_DIR = positional[0] || path.resolve(process.cwd(), 'docs/qa/before');
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

fs.mkdirSync(OUT_DIR, { recursive: true });

async function captureViewport(browser, name, width, height) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT_DIR, `${name}_hub.png`), fullPage: false });

  // Enter Unified New Game Setup
  await page.locator('.hub-hero-btn').click();
  await page.waitForTimeout(900);
  if (MAP_ID) {
    await page.locator(`.map-tile[data-map-id="${MAP_ID}"]`).click();
    await page.waitForTimeout(400);
  }
  await page.screenshot({ path: path.join(OUT_DIR, `${name}_lobby.png`), fullPage: false });

  if (width <= 900) {
    // Capture Step 2 (Rules) and Step 3 (Players) on mobile & tablet wizard
    await page.locator('[data-qa="setup-next"]').click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, `${name}_lobby_step2.png`), fullPage: false });

    await page.locator('[data-qa="setup-next"]').click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, `${name}_lobby_step3.png`), fullPage: false });

    await page.locator('[data-qa="wizard-start-single"]').click();
  } else {
    // Start single play game on desktop
    await page.locator('[data-qa="start-single"]').click();
  }
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join(OUT_DIR, `${name}_ingame.png`), fullPage: false });

  // Open Full Map modal
  await page.locator('[data-qa="open-full-map"]').first().click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT_DIR, `${name}_fullmap.png`), fullPage: false });

  await context.close();
}

async function main() {
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl'],
  });
  try {
    await captureViewport(browser, 'mobile_390', 390, 844);
    await captureViewport(browser, 'tablet_768', 768, 1024);
    await captureViewport(browser, 'desktop_1280', 1280, 800);
    console.log('Saved QA captures to:', OUT_DIR);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
