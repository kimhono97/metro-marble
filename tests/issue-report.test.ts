import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildIssueReportUrl,
  formatIssueEnvironment,
  ISSUE_BOARD_URL,
  ISSUE_TEMPLATES,
  IssueReportContext,
} from '../src/ui/issueReport';

const TEMPLATE_DIR = path.resolve(__dirname, '../.github/ISSUE_TEMPLATE');
const LABELS: { name: string; color: string; description: string }[] = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../.github/labels.json'), 'utf8')
);

const ctx: IssueReportContext = {
  appVersion: '0.12.1',
  mapId: 'tokyo',
  locale: 'ja',
  source: 'manual (in game)',
  device: {
    viewport: '390x844',
    pixelRatio: 3,
    installed: true,
    webgl: 'ok',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
  },
};

/** Field ids declared in a form file (`id: <name>` lines) */
function formFieldIds(file: string): string[] {
  const text = fs.readFileSync(path.join(TEMPLATE_DIR, file), 'utf8');
  return [...text.matchAll(/^\s+id:\s*([\w-]+)\s*$/gm)].map((m) => m[1]);
}

function formLabels(file: string): string[] {
  const text = fs.readFileSync(path.join(TEMPLATE_DIR, file), 'utf8');
  const m = text.match(/^labels:\s*\[(.*)\]\s*$/m);
  return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
}

describe('issue report links (P-016)', () => {
  it('opens the matching form with the context filled in', () => {
    const url = new URL(buildIssueReportUrl('bug', ctx));
    expect(`${url.origin}${url.pathname}`).toBe(`${ISSUE_BOARD_URL}/new`);
    expect(url.searchParams.get('template')).toBe('bug_report.yml');
    expect(url.searchParams.get('version')).toBe('0.12.1');
    expect(url.searchParams.get('city')).toBe('tokyo');
    expect(url.searchParams.get('language')).toBe('ja');
    const env = url.searchParams.get('environment') ?? '';
    expect(env).toContain('- Screen: 390x844 @3x');
    expect(env).toContain('- Installed app (PWA): yes');
    expect(env).toContain('- Reported from: manual (in game)');
  });

  it('leaves the city out when none is known and keeps the URL short', () => {
    const url = new URL(buildIssueReportUrl('question', { ...ctx, mapId: undefined }));
    expect(url.searchParams.has('city')).toBe(false);
    expect(formatIssueEnvironment({ ...ctx, mapId: undefined, device: undefined })).toBe(
      ['- Version: 0.12.1', '- City: -', '- Language: ja', '- Reported from: manual (in game)'].join('\n')
    );
    // GitHub and browsers handle far longer URLs, but keep a wide margin
    expect(buildIssueReportUrl('translation', ctx).length).toBeLessThan(2000);
  });

  it('only prefills fields that every linked form declares', () => {
    for (const [kind, file] of Object.entries(ISSUE_TEMPLATES)) {
      const ids = formFieldIds(file);
      const url = new URL(buildIssueReportUrl(kind as keyof typeof ISSUE_TEMPLATES, ctx));
      for (const key of url.searchParams.keys()) {
        if (key === 'template') continue;
        expect(ids, `${file} lacks field "${key}"`).toContain(key);
      }
    }
  });

  it('uses only labels listed in .github/labels.json', () => {
    const known = new Set(LABELS.map((l) => l.name));
    for (const l of LABELS) expect(l.color).toMatch(/^[0-9a-f]{6}$/);
    const forms = fs.readdirSync(TEMPLATE_DIR).filter((f) => f.endsWith('.yml') && f !== 'config.yml');
    expect(forms.length).toBeGreaterThanOrEqual(3);
    for (const f of forms) {
      for (const label of formLabels(f)) expect(known, `${f}: ${label}`).toContain(label);
    }
  });
});
