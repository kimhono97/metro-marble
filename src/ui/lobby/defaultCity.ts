import type { LocaleCode } from '../../i18n';

/**
 * Permission-free default city selection for the lobby globe.
 * Replaces browser GPS (`navigator.geolocation`) so first-time visitors never hit a
 * location permission prompt and the initial city resolves synchronously on mount.
 */

const EXACT_TZ_TO_CITY: Readonly<Record<string, string>> = {
  // East Asia
  'Asia/Seoul': 'seoul',
  'Asia/Tokyo': 'tokyo',
  'Asia/Shanghai': 'beijing',
  'Asia/Chongqing': 'beijing',
  'Asia/Harbin': 'beijing',
  'Asia/Urumqi': 'beijing',
  'Asia/Hong_Kong': 'beijing',
  'Asia/Macau': 'beijing',
  // Southeast & South Asia
  'Asia/Singapore': 'singapore',
  'Asia/Kuala_Lumpur': 'singapore',
  'Asia/Bangkok': 'bangkok',
  'Asia/Ho_Chi_Minh': 'bangkok',
  'Asia/Phnom_Penh': 'bangkok',
  'Asia/Vientiane': 'bangkok',
  'Asia/Kolkata': 'delhi',
  'Asia/Calcutta': 'delhi',
  'Asia/Kathmandu': 'delhi',
  // Middle East & North Africa
  'Asia/Riyadh': 'riyadh',
  'Asia/Dubai': 'riyadh',
  'Asia/Qatar': 'riyadh',
  'Asia/Kuwait': 'riyadh',
  'Asia/Bahrain': 'riyadh',
  'Asia/Muscat': 'riyadh',
  'Africa/Cairo': 'cairo',
  'Africa/Casablanca': 'casablanca',
  'Africa/El_Aaiun': 'casablanca',
  // Europe
  'Europe/London': 'london',
  'Europe/Dublin': 'london',
  'Europe/Berlin': 'berlin',
  'Europe/Vienna': 'berlin',
  'Europe/Zurich': 'berlin',
  'Europe/Rome': 'milan',
  'Europe/Vatican': 'milan',
  'Europe/San_Marino': 'milan',
  'Europe/Paris': 'paris',
  'Europe/Brussels': 'paris',
  'Europe/Luxembourg': 'paris',
  'Europe/Madrid': 'madrid',
  'Atlantic/Canary': 'madrid',
  'Europe/Lisbon': 'madrid',
  'Europe/Moscow': 'moscow',
  'Europe/Samara': 'moscow',
  'Europe/Kaliningrad': 'moscow',
  'Europe/Minsk': 'moscow',
  // Americas
  'America/New_York': 'newyork',
  'America/Chicago': 'newyork',
  'America/Denver': 'newyork',
  'America/Los_Angeles': 'newyork',
  'America/Phoenix': 'newyork',
  'America/Detroit': 'newyork',
  'America/Toronto': 'newyork',
  'America/Vancouver': 'newyork',
  'America/Montreal': 'newyork',
  'America/Mexico_City': 'mexicocity',
  'America/Cancun': 'mexicocity',
  'America/Monterrey': 'mexicocity',
  'America/Merida': 'mexicocity',
  'America/Tijuana': 'mexicocity',
  'America/Sao_Paulo': 'saopaulo',
  'America/Fortaleza': 'saopaulo',
  'America/Recife': 'saopaulo',
  'America/Bahia': 'saopaulo',
  'America/Manaus': 'saopaulo',
  'America/Belem': 'saopaulo',
  'America/Argentina/Buenos_Aires': 'saopaulo',
  'America/Santiago': 'saopaulo',
  // Oceania
  'Australia/Sydney': 'sydney',
  'Australia/Melbourne': 'sydney',
  'Australia/Brisbane': 'sydney',
  'Australia/Perth': 'sydney',
  'Australia/Adelaide': 'sydney',
  'Australia/Hobart': 'sydney',
  'Pacific/Auckland': 'sydney',
};

const LOCALE_TO_CITY: Readonly<Record<LocaleCode, string>> = {
  ko: 'seoul',
  ja: 'tokyo',
  'zh-CN': 'beijing',
  'zh-TW': 'tokyo',
  ru: 'moscow',
  de: 'berlin',
  hi: 'delhi',
  es: 'madrid',
  th: 'bangkok',
  fr: 'paris',
  ar: 'riyadh',
  pt: 'saopaulo',
  it: 'milan',
  en: 'london',
};

function cityFromTimeZone(timeZone: string | null | undefined): string | null {
  if (!timeZone) return null;
  const exact = EXACT_TZ_TO_CITY[timeZone];
  if (exact) return exact;
  if (timeZone.startsWith('Australia/') || timeZone.startsWith('Pacific/Auckland')) return 'sydney';
  if (timeZone.startsWith('America/Argentina/') || timeZone.startsWith('America/Brazil')) return 'saopaulo';
  if (timeZone.startsWith('America/Mexico')) return 'mexicocity';
  return null;
}

export interface DefaultCityInput {
  locale: LocaleCode;
  timeZone?: string | null;
  availableIds: readonly string[];
  /** True when the URL carries an explicit `?lang=` parameter */
  preferLocale?: boolean;
}

export function pickDefaultCityId({
  locale,
  timeZone,
  availableIds,
  preferLocale = false,
}: DefaultCityInput): string {
  const has = (id: string | null | undefined): id is string =>
    Boolean(id && availableIds.includes(id));

  const tzCity = cityFromTimeZone(timeZone);
  const localeCity = LOCALE_TO_CITY[locale];

  // Multi-region locales (`en`, `es`, `ar`) still benefit from timezone disambiguation
  // even when `?lang=` is explicit, unless the timezone points outside that language's maps.
  if (preferLocale) {
    if (has(localeCity)) return localeCity;
    if (has(tzCity)) return tzCity;
  } else {
    if (has(tzCity)) return tzCity;
    if (has(localeCity)) return localeCity;
  }

  return availableIds[0] ?? 'seoul';
}

export function detectBrowserTimeZone(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
}

export function hasExplicitLangParam(): boolean {
  try {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).has('lang');
  } catch {
    return false;
  }
}
