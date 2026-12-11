import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CITY_MAPS } from '../src/maps';
import { AVAILABLE_LOCALES } from '../src/i18n';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

describe('index.html search metadata', () => {
  it('quotes the current city and language counts', () => {
    const cities = [...html.matchAll(/(\d+) (?:real )?cities/g)].map((m) => Number(m[1]));
    const languages = [...html.matchAll(/(\d+) languages/g)].map((m) => Number(m[1]));
    expect(cities.length).toBeGreaterThan(0);
    expect(languages.length).toBeGreaterThan(0);
    expect(new Set(cities)).toEqual(new Set([CITY_MAPS.length]));
    expect(new Set(languages)).toEqual(new Set([AVAILABLE_LOCALES.length]));
  });

  it('lists every locale in the structured data', () => {
    const m = html.match(/"inLanguage":\s*(\[[^\]]*\])/);
    expect(m).not.toBeNull();
    expect(new Set(JSON.parse(m![1]))).toEqual(new Set(AVAILABLE_LOCALES.map((l) => l.code)));
  });

  it('offers raster favicons that exist in public/ and names the site', () => {
    for (const href of ['/favicon.ico', '/favicon-48.png', '/favicon.svg']) {
      expect(html).toContain(`href="${href}"`);
      expect(() => readFileSync(new URL(`../public${href}`, import.meta.url))).not.toThrow();
    }
    expect(html).toMatch(/"@type": "WebSite",\s*"name": "Metro Marble"/);
  });
});
