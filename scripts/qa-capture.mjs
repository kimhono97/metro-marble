import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const BASE_URL = process.env.QA_URL || 'http://localhost:5173/';
const OUT_DIR = process.argv[2] || path.resolve(process.cwd(), 'docs/qa/before');
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

fs.mkdirSync(OUT_DIR, { recursive: true });

async function captureViewport(browser, name, width, height) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT_DIR, `${name}_hub.png`), fullPage: false });

  // Enter Unified New Game Setup
  const newGameBtn = page.getByRole('button', { name: /새 게임 시작/ });
  await newGameBtn.click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT_DIR, `${name}_lobby.png`), fullPage: false });

  // Start single play game
  const startBtn = page.getByRole('button', { name: /싱글 게임 시작하기/ });
  await startBtn.click();
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join(OUT_DIR, `${name}_ingame.png`), fullPage: false });

  // Open Full Map modal
  // Match by accessible name: on small mobile the button is an icon-only SVG with aria-label.
  const mapBtn = page.locator('header.top-bar').getByRole('button', { name: /전체 맵/ }).first();
  await mapBtn.click();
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
