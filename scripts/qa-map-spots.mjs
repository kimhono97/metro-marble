// 3D close-up captures of specific map spots (for before/after checks of map geometry).
//
// Usage (dev server running on :5173):
//   node scripts/qa-map-spots.mjs <output_dir> --map tokyo --lang ja 銀座 秋葉原 御茶ノ水
//
// Each positional argument is a playable cell's display name in --lang (as shown in the 2D
// full map). The script starts a single game on --map at 1280x800, hides the desktop side
// panels, then for each name clicks that station in the 2D full map (which focuses the 3D
// camera there), zooms in once, and saves `3d_<n>_<name>.png`. Run it once before editing
// ("before" dir) and once after ("after" dir) with the same arguments.
//
// --graphics <low|medium|high> pins the graphics preset. Headless Chrome renders with SwiftShader,
// which the `auto` preset treats as a low-end device and so hides the 3D landmarks and track
// structures; pass `--graphics high` to see them.
//
// Note: the 2D full map captures the pointer for drag-panning, so label clicks are sent with
// dispatchEvent('click') rather than a real mouse click.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const flags = {};
const positional = [];
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith('--')) flags[argv[i].slice(2)] = argv[++i];
  else positional.push(argv[i]);
}
const [outDir, ...names] = positional;
const mapId = flags.map ?? 'seoul';
const lang = flags.lang ?? 'ko';
const base = flags.url ?? process.env.QA_URL ?? 'http://localhost:5173/';

if (!outDir || names.length === 0) {
  console.error('Usage: node scripts/qa-map-spots.mjs <output_dir> --map <id> --lang <code> <station name> [...]');
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

const CHROME_PATH = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const CROP = { x: 290, y: 130, width: 700, height: 520 };
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl'],
});
try {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  if (flags.graphics) {
    await page.addInitScript((preset) => {
      localStorage.setItem('metro-marble-graphics-prefs-v1', JSON.stringify({ preset }));
    }, flags.graphics);
  }
  const url = new URL(base);
  url.searchParams.set('lang', lang);
  await page.goto(url.toString(), { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.locator('.hub-hero-btn').click();
  await page.waitForTimeout(600);
  await page.locator(`.map-tile[data-map-id="${mapId}"]`).click();
  await page.waitForTimeout(400);
  await page.locator('form button[type="submit"]').first().click();
  await page.waitForTimeout(7000); // AI seats choose HQs; the game then waits for P1
  await page.locator('[data-qa="toggle-sidebars"]').click();
  await page.waitForTimeout(300);

  let zoomed = false;
  for (const [i, name] of names.entries()) {
    await page.keyboard.press('m');
    await page.waitForTimeout(500);
    const label = page.locator('svg text').filter({ hasText: new RegExp(`^${escapeRe(name)}([\\s،\\d]|[^\\p{Ll}]*$)`, 'u') }).first();
    if ((await label.count()) === 0) {
      console.warn(`! station label not found in 2D map: ${name}`);
      await page.keyboard.press('Escape');
      continue;
    }
    await label.dispatchEvent('click');
    await page.waitForTimeout(250);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(1800);
    if (!zoomed) {
      await page.mouse.move(640, 400);
      for (let k = 0; k < 5; k++) {
        await page.mouse.wheel(0, -240);
        await page.waitForTimeout(120);
      }
      await page.waitForTimeout(900);
      zoomed = true;
    }
    const file = path.join(outDir, `3d_${i + 1}_${name}.png`);
    await page.screenshot({ path: file, clip: CROP });
    console.log('saved', file);
  }
} finally {
  await browser.close();
}
