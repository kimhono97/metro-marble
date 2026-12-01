/**
 * Links from the app into the public GitHub issue board (P-016).
 *
 * Each link opens one of the issue forms in `.github/ISSUE_TEMPLATE/` with the fields the player
 * cannot easily look up (version, city, language, device) filled in through query parameters
 * named after the form fields' ids. Nothing is sent anywhere until the player submits the form
 * on GitHub, and only what is listed in the environment block is put into the URL — no room
 * codes, player names or game state.
 */

export const ISSUE_BOARD_URL = 'https://github.com/kimhono97/metro-marble/issues';

export type IssueReportKind = 'bug' | 'translation' | 'question';

/** Form file per kind; must match the files in `.github/ISSUE_TEMPLATE/` */
export const ISSUE_TEMPLATES: Record<IssueReportKind, string> = {
  bug: 'bug_report.yml',
  translation: 'translation.yml',
  question: 'question.yml',
};

export interface IssueReportContext {
  appVersion: string;
  /** City map id being played, or selected in the lobby */
  mapId?: string;
  locale: string;
  /** Where the link was pressed, e.g. `lobby` or `manual (in game)` */
  source: string;
  device?: IssueDeviceInfo;
}

export interface IssueDeviceInfo {
  viewport: string;
  pixelRatio: number;
  installed: boolean;
  webgl: 'ok' | 'software' | 'unavailable';
  userAgent: string;
}

/** Plain-text environment block for the forms' `environment` textarea (English, read by maintainers). */
export function formatIssueEnvironment(ctx: IssueReportContext): string {
  const lines = [
    `- Version: ${ctx.appVersion}`,
    `- City: ${ctx.mapId ?? '-'}`,
    `- Language: ${ctx.locale}`,
    `- Reported from: ${ctx.source}`,
  ];
  const d = ctx.device;
  if (d) {
    lines.push(
      `- Screen: ${d.viewport} @${Math.round(d.pixelRatio * 100) / 100}x`,
      `- Installed app (PWA): ${d.installed ? 'yes' : 'no'}`,
      `- WebGL: ${d.webgl}`,
      `- Browser: ${d.userAgent}`
    );
  }
  return lines.join('\n');
}

export function buildIssueReportUrl(kind: IssueReportKind, ctx: IssueReportContext): string {
  const params = new URLSearchParams();
  params.set('template', ISSUE_TEMPLATES[kind]);
  params.set('version', ctx.appVersion);
  params.set('language', ctx.locale);
  if (ctx.mapId) params.set('city', ctx.mapId);
  params.set('environment', formatIssueEnvironment(ctx));
  return `${ISSUE_BOARD_URL}/new?${params.toString()}`;
}
