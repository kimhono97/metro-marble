import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CardSpec,
  CityMapSpec,
  DebtReason,
  LocaleCode,
  StationSpec,
  SubwayLineSpec,
  SuspendReason,
  ZoneSpec,
} from '../core';
import { EN_MESSAGES } from './messages/en';
import { JA_MESSAGES } from './messages/ja';
import { KO_MESSAGES, MessageDict, MessageKey } from './messages/ko';
import { ZH_CN_MESSAGES } from './messages/zh-CN';
import { ZH_TW_MESSAGES } from './messages/zh-TW';
import { RU_MESSAGES } from './messages/ru';
import { DE_MESSAGES } from './messages/de';
import { HI_MESSAGES } from './messages/hi';
import { ES_MESSAGES } from './messages/es';
import { TH_MESSAGES } from './messages/th';
import { FR_MESSAGES } from './messages/fr';
import { AR_MESSAGES } from './messages/ar';
import { PT_MESSAGES } from './messages/pt';
import { IT_MESSAGES } from './messages/it';

export type { LocaleCode, MessageKey };

/** All 14 supported locales enabled in the UI selector */
export const AVAILABLE_LOCALES: { code: LocaleCode; label: string }[] = [
  { code: 'ko', label: '한국어' },
  { code: 'en', label: 'English' },
  { code: 'ja', label: '日本語' },
  { code: 'zh-CN', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'ru', label: 'Русский' },
  { code: 'de', label: 'Deutsch' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'es', label: 'Español' },
  { code: 'th', label: 'ไทย' },
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
  { code: 'pt', label: 'Português' },
  { code: 'it', label: 'Italiano' },
];

const DICTIONARIES: Record<LocaleCode, MessageDict> = {
  ko: KO_MESSAGES,
  en: EN_MESSAGES,
  ja: JA_MESSAGES,
  'zh-CN': ZH_CN_MESSAGES,
  'zh-TW': ZH_TW_MESSAGES,
  ru: RU_MESSAGES,
  de: DE_MESSAGES,
  hi: HI_MESSAGES,
  es: ES_MESSAGES,
  th: TH_MESSAGES,
  fr: FR_MESSAGES,
  ar: AR_MESSAGES,
  pt: PT_MESSAGES,
  it: IT_MESSAGES,
};

/** Locales written right to left: the UI mirrors (`<html dir="rtl">`); maps and the globe do not */
const RTL_LOCALES: ReadonlySet<LocaleCode> = new Set<LocaleCode>(['ar']);

export function isRtlLocale(locale: LocaleCode): boolean {
  return RTL_LOCALES.has(locale);
}

/**
 * BCP 47 tag for `Intl` / `toLocaleString`. Arabic keeps Western digits and the Gregorian calendar
 * (`ar-SA` alone would switch to Arabic-Indic digits and the Umm al-Qura calendar), matching the
 * digits used everywhere else in the game.
 */
export function intlLocaleTag(locale: LocaleCode): string {
  if (locale === 'ar') return 'ar-u-nu-latn';
  // One Portuguese locale written in Brazilian Portuguese (São Paulo first; pt-PT browsers share it)
  if (locale === 'pt') return 'pt-BR';
  return locale;
}

export function translate(
  locale: LocaleCode,
  key: MessageKey,
  params?: Record<string, string | number>
): string {
  const dict = DICTIONARIES[locale] ?? KO_MESSAGES;
  let template: string = dict[key] ?? KO_MESSAGES[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      template = template.replaceAll(`{${k}}`, String(v));
    }
  }
  return template;
}

export function getLocalizedMapName(map: CityMapSpec, locale: LocaleCode): string {
  return map.i18n?.[locale]?.name ?? map.name;
}

export function getLocalizedMapSubtitle(map: CityMapSpec, locale: LocaleCode): string {
  return map.i18n?.[locale]?.subtitle ?? map.subtitle;
}

export function getLocalizedCurrencyUnit(map: CityMapSpec, locale: LocaleCode): string {
  return map.i18n?.[locale]?.currencyUnit ?? map.currencyUnit;
}

/**
 * Display-only city currency formatter.
 * Keeps internal core units (1500 starting cash, 60-400 deeds) untouched while rendering
 * realistic local currency magnitudes (e.g. Seoul ₩1,500억 / ₩150B, Tokyo ¥150億 / ¥15B, Beijing ¥15亿 / ¥1.5B).
 */
export function formatCurrency(
  coreAmount: number,
  map: CityMapSpec,
  locale: LocaleCode,
  opts?: { showSign?: boolean }
): string {
  const showSign = opts?.showSign ?? false;
  const sign = coreAmount < 0 ? '-' : showSign && coreAmount > 0 ? '+' : '';
  const absCore = Math.abs(coreAmount);

  if (!map.currency) {
    const unit = getLocalizedCurrencyUnit(map, locale);
    return `${sign}${absCore.toLocaleString()}${unit}`;
  }

  const { symbol, unitValue } = map.currency;
  // A symbol written in letters (SAR) needs a space before the number when it comes first: "SAR 12M"
  const prefix = /[A-Za-z]$/.test(symbol) ? `${symbol} ` : symbol;
  const absVal = absCore * unitValue;
  if (absVal === 0) {
    if (locale === 'ar') return `0 ${arabicCurrencySymbol(map)}`;
    if (locale === 'pt') return `${symbol}\u00a00`;
    return locale === 'ru' || locale === 'de' || locale === 'es' || locale === 'fr' || locale === 'it' ? `0 ${symbol}` : `${sign}${prefix}0`;
  }

  if (locale === 'ar') {
    // Arabic: Western digits, scale word and symbol after the number ("12 مليون ر.س", "1.5 مليار $");
    // below a million the full grouped amount. A left-to-right mark keeps the sign on the left of
    // the digits inside right-to-left text.
    const fmt = (n: number) => n.toLocaleString('en-US');
    const arSymbol = arabicCurrencySymbol(map);
    const arSign = sign ? `\u200e${sign}` : '';
    if (absVal >= 1_000_000_000) {
      const b = Number((absVal / 1_000_000_000).toFixed(2));
      return `${arSign}${fmt(b)} مليار ${arSymbol}`;
    }
    if (absVal >= 1_000_000) {
      const m = Number((absVal / 1_000_000).toFixed(2));
      return `${arSign}${fmt(m)} مليون ${arSymbol}`;
    }
    return `${arSign}${fmt(Math.round(absVal))} ${arSymbol}`;
  }

  if (locale === 'pt') {
    // Brazilian convention: symbol first with a space, decimal comma, "mi" / "bi" for millions and
    // billions ("R$ 1,5 mi", "€ 3 mi", "₩ 150 bi"); below a million the full grouped amount ("R$ 300.000")
    const nbsp = '\u00a0';
    const fmt = (n: number) => n.toLocaleString('pt-BR');
    if (absVal >= 1_000_000_000) {
      const b = Number((absVal / 1_000_000_000).toFixed(2));
      return `${sign}${symbol}${nbsp}${fmt(b)}${nbsp}bi`;
    }
    if (absVal >= 1_000_000) {
      const m = Number((absVal / 1_000_000).toFixed(2));
      return `${sign}${symbol}${nbsp}${fmt(m)}${nbsp}mi`;
    }
    return `${sign}${symbol}${nbsp}${fmt(Math.round(absVal))}`;
  }

  if (locale === 'it') {
    // Italian convention: decimal comma, abbreviated scale word, symbol last ("4,5 mln €",
    // "150 mld ₩"); below a million the full grouped amount ("60.000 €")
    const nbsp = '\u00a0';
    const fmt = (n: number) => n.toLocaleString('it-IT');
    if (absVal >= 1_000_000_000) {
      const b = Number((absVal / 1_000_000_000).toFixed(2));
      return `${sign}${fmt(b)}${nbsp}mld${nbsp}${symbol}`;
    }
    if (absVal >= 1_000_000) {
      const m = Number((absVal / 1_000_000).toFixed(2));
      return `${sign}${fmt(m)}${nbsp}mln${nbsp}${symbol}`;
    }
    return `${sign}${fmt(Math.round(absVal))}${nbsp}${symbol}`;
  }

  if (locale === 'en') {
    if (absVal >= 1_000_000_000) {
      const b = Number((absVal / 1_000_000_000).toFixed(2));
      return `${sign}${prefix}${b.toLocaleString()}B`;
    }
    if (absVal >= 1_000_000) {
      const m = Number((absVal / 1_000_000).toFixed(2));
      return `${sign}${prefix}${m.toLocaleString()}M`;
    }
    if (absVal >= 1_000) {
      const k = Math.round(absVal / 1_000);
      return `${sign}${prefix}${k.toLocaleString()}K`;
    }
    return `${sign}${prefix}${Math.round(absVal).toLocaleString()}`;
  }

  if (locale === 'ru') {
    // Russian convention: grouped number, short scale word, symbol last (e.g. "1,5 млрд ₽")
    const nbsp = ' ';
    const fmt = (n: number) => n.toLocaleString('ru-RU');
    if (absVal >= 1_000_000_000) {
      const b = Number((absVal / 1_000_000_000).toFixed(2));
      return `${sign}${fmt(b)}${nbsp}млрд${nbsp}${symbol}`;
    }
    if (absVal >= 1_000_000) {
      const m = Number((absVal / 1_000_000).toFixed(2));
      return `${sign}${fmt(m)}${nbsp}млн${nbsp}${symbol}`;
    }
    if (absVal >= 1_000) {
      const k = Math.round(absVal / 1_000);
      return `${sign}${fmt(k)}${nbsp}тыс.${nbsp}${symbol}`;
    }
    return `${sign}${fmt(Math.round(absVal))}${nbsp}${symbol}`;
  }

  if (locale === 'de') {
    // German convention: decimal comma, abbreviated scale word, symbol last (e.g. "1,5 Mrd. €").
    // Below a million the full grouped amount reads naturally ("60.000 €").
    const nbsp = ' ';
    const fmt = (n: number) => n.toLocaleString('de-DE');
    if (absVal >= 1_000_000_000) {
      const b = Number((absVal / 1_000_000_000).toFixed(2));
      return `${sign}${fmt(b)}${nbsp}Mrd.${nbsp}${symbol}`;
    }
    if (absVal >= 1_000_000) {
      const m = Number((absVal / 1_000_000).toFixed(2));
      return `${sign}${fmt(m)}${nbsp}Mio.${nbsp}${symbol}`;
    }
    return `${sign}${fmt(Math.round(absVal))}${nbsp}${symbol}`;
  }

  if (locale === 'es') {
    // Spanish convention: decimal comma, abbreviated scale word (M = millones, MM = mil millones), symbol last (e.g. "90 M €", "1,5 MM €")
    const nbsp = ' ';
    const fmt = (n: number) => n.toLocaleString('es-ES');
    if (absVal >= 1_000_000_000) {
      const b = Number((absVal / 1_000_000_000).toFixed(2));
      return `${sign}${fmt(b)}${nbsp}MM${nbsp}${symbol}`;
    }
    if (absVal >= 1_000_000) {
      const m = Number((absVal / 1_000_000).toFixed(2));
      return `${sign}${fmt(m)}${nbsp}M${nbsp}${symbol}`;
    }
    return `${sign}${fmt(Math.round(absVal))}${nbsp}${symbol}`;
  }

  if (locale === 'hi') {
    // Indian convention: symbol first, lakh (10^5) and crore (10^7) with Indian digit grouping
    // (e.g. "₹60 लाख", "₹1.2 करोड़", "₹1,50,000 करोड़")
    const fmt = (n: number) => n.toLocaleString('en-IN');
    if (absVal >= 10_000_000) {
      const crore = Number((absVal / 10_000_000).toFixed(2));
      return `${sign}${prefix}${fmt(crore)} करोड़`;
    }
    if (absVal >= 100_000) {
      const lakh = Number((absVal / 100_000).toFixed(2));
      return `${sign}${prefix}${fmt(lakh)} लाख`;
    }
    return `${sign}${prefix}${fmt(Math.round(absVal))}`;
  }

  if (locale === 'th') {
    // Thai convention: symbol first, ล้าน (10^6) with grouped digits ("฿120 ล้าน", "฿3,000 ล้าน");
    // below a million the full grouped amount ("฿500,000"). Latin digits, as Thai UIs use them.
    const fmt = (n: number) => n.toLocaleString('th-TH');
    if (absVal >= 1_000_000) {
      const m = Number((absVal / 1_000_000).toFixed(2));
      return `${sign}${prefix}${fmt(m)} ล้าน`;
    }
    return `${sign}${prefix}${fmt(Math.round(absVal))}`;
  }

  if (locale === 'fr') {
    // French convention: decimal comma, M (millions) and Md (milliards), symbol last ("1,5 M €",
    // "1,2 Md €"); below a million the full amount grouped with a narrow space ("60 000 €")
    const nbsp = ' ';
    const fmt = (n: number) => n.toLocaleString('fr-FR');
    if (absVal >= 1_000_000_000) {
      const b = Number((absVal / 1_000_000_000).toFixed(2));
      return `${sign}${fmt(b)}${nbsp}Md${nbsp}${symbol}`;
    }
    if (absVal >= 1_000_000) {
      const m = Number((absVal / 1_000_000).toFixed(2));
      return `${sign}${fmt(m)}${nbsp}M${nbsp}${symbol}`;
    }
    return `${sign}${fmt(Math.round(absVal))}${nbsp}${symbol}`;
  }

  const eokUnit =
    locale === 'ja' ? '億' : locale === 'zh-CN' ? '亿' : locale === 'zh-TW' ? '億' : '억';
  const manUnit =
    locale === 'ja' ? '万' : locale === 'zh-CN' ? '万' : locale === 'zh-TW' ? '萬' : '만';

  if (absVal >= 100_000_000) {
    const eok = Number((absVal / 100_000_000).toFixed(2));
    return `${sign}${prefix}${eok.toLocaleString()}${eokUnit}`;
  }
  if (absVal >= 10_000) {
    const man = Math.round(absVal / 10_000);
    return `${sign}${prefix}${man.toLocaleString()}${manUnit}`;
  }
  return `${sign}${prefix}${Math.round(absVal).toLocaleString()}`;
}

/** Arabic writes the Saudi riyal as ر.س, the Egyptian pound as ج.م and the Moroccan dirham as د.م.; other currencies keep their symbol */
function arabicCurrencySymbol(map: CityMapSpec): string {
  if (map.currency?.code === 'SAR') return 'ر.س';
  if (map.currency?.code === 'EGP') return 'ج.م';
  if (map.currency?.code === 'MAD') return 'د.م.';
  return map.currency?.symbol ?? '';
}

export function getLocalizedStationName(
  station: StationSpec | undefined,
  locale: LocaleCode,
  full = false
): string {
  if (!station) return '';
  const loc = station.i18n?.[locale];
  if (loc) return full ? (loc.fullName ?? loc.name) : loc.name;
  return full ? station.fullName : station.name;
}

/**
 * Station title for detail views (e.g. StationInspector):
 * Shows "UserLang (NativeLang)" when they differ (e.g. "Gangnam (강남)", "시부야 (渋谷)"),
 * or just the single name when identical or same locale.
 */
export function getLocalizedStationWithNative(
  map: CityMapSpec,
  stationId: string,
  locale: LocaleCode
): string {
  const st = map.stations[stationId];
  if (!st) return stationId;
  const userText = getLocalizedStationName(st, locale, true);
  const nativeLoc = map.nativeLocale ?? 'ko';
  if (locale === nativeLoc) return userText;
  const nativeText = getLocalizedStationName(st, nativeLoc, true);
  if (!nativeText || nativeText === userText) return userText;
  return `${userText} (${nativeText})`;
}

export function getLocalizedLineName(line: SubwayLineSpec | undefined, locale: LocaleCode): string {
  if (!line) return '';
  return line.i18n?.[locale] ?? line.name;
}

export function getLocalizedZoneName(zone: ZoneSpec | undefined, locale: LocaleCode): string {
  if (!zone) return '';
  return zone.i18n?.[locale] ?? zone.name;
}

export function getLocalizedCard(
  card: CardSpec | undefined,
  locale: LocaleCode
): { title: string; text: string } {
  if (!card) return { title: '', text: '' };
  const loc = card.i18n?.[locale];
  return loc ? { title: loc.title, text: loc.text } : { title: card.title, text: card.text };
}

export function formatDebtReason(
  reason: DebtReason,
  map: CityMapSpec,
  locale: LocaleCode
): string {
  if (reason.kind === 'rent') {
    const station = getLocalizedStationName(map.stations[reason.stationId], locale);
    return translate(locale, 'reason.debt.rent', { station });
  }
  if (reason.kind === 'bail') {
    return translate(locale, 'reason.debt.bail');
  }
  const card = map.cards.find((c) => c.id === reason.cardId);
  return getLocalizedCard(card, locale).title || reason.cardId;
}

export function formatSuspendReason(
  reason: SuspendReason,
  map: CityMapSpec,
  locale: LocaleCode
): string {
  if (reason.kind === 'triple_double') {
    return translate(locale, 'reason.suspend.tripleDouble');
  }
  const card = map.cards.find((c) => c.id === reason.cardId);
  return getLocalizedCard(card, locale).title || reason.cardId;
}

export interface I18nContextValue {
  locale: LocaleCode;
  setLocale: (next: LocaleCode) => void;
  t: (key: MessageKey, params?: Record<string, string | number>) => string;
  stationName: (map: CityMapSpec, stationId: string, full?: boolean) => string;
  stationNameWithNative: (map: CityMapSpec, stationId: string) => string;
  lineName: (line: SubwayLineSpec | undefined) => string;
  zoneName: (zone: ZoneSpec | undefined) => string;
  mapName: (map: CityMapSpec) => string;
  mapSubtitle: (map: CityMapSpec) => string;
  currencyUnit: (map: CityMapSpec) => string;
  money: (amount: number, map: CityMapSpec, opts?: { showSign?: boolean }) => string;
  debtReason: (reason: DebtReason, map: CityMapSpec) => string;
  suspendReason: (reason: SuspendReason, map: CityMapSpec) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = 'metro-marble-locale';

function normalizeLocaleTag(tag: string): LocaleCode | null {
  const lower = tag.trim().toLowerCase();
  if (!lower) return null;
  if (lower.startsWith('ko')) return 'ko';
  if (lower.startsWith('ja')) return 'ja';
  if (lower.startsWith('en')) return 'en';
  if (lower.startsWith('ru')) return 'ru';
  if (lower.startsWith('de')) return 'de';
  if (lower.startsWith('hi')) return 'hi';
  if (lower.startsWith('es')) return 'es';
  if (lower.startsWith('th')) return 'th';
  if (lower.startsWith('fr')) return 'fr';
  if (lower.startsWith('ar')) return 'ar';
  if (lower.startsWith('pt')) return 'pt';
  if (lower.startsWith('it')) return 'it';
  if (
    lower.startsWith('zh-tw') ||
    lower.startsWith('zh-hk') ||
    lower.startsWith('zh-mo') ||
    lower.includes('hant')
  ) {
    return 'zh-TW';
  }
  if (lower.startsWith('zh')) return 'zh-CN';
  return null;
}

function resolveAvailableLocale(candidate: LocaleCode | null): LocaleCode | null {
  if (candidate && DICTIONARIES[candidate]) return candidate;
  return null;
}

/**
 * Reflect an explicit language choice in the address bar (`?lang=`), preserving other
 * params such as `?room=`. Uses replaceState so it adds no history entry. Copied invite
 * links are built separately and intentionally omit `lang` so each recipient keeps
 * their own language.
 */
function syncLocaleToUrl(next: LocaleCode): void {
  try {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (url.searchParams.get('lang') === next) return;
    url.searchParams.set('lang', next);
    window.history.replaceState(window.history.state, '', url);
  } catch {
    // ignore URL/history errors (e.g. sandboxed iframes)
  }
}

function loadInitialLocale(): LocaleCode {
  try {
    // 1. Explicit URL ?lang= query param
    if (typeof window !== 'undefined') {
      const param = new URLSearchParams(window.location.search).get('lang');
      if (param) {
        const hit = resolveAvailableLocale(normalizeLocaleTag(param));
        if (hit) return hit;
      }
    }
    // 2. Saved user preference
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const hit = resolveAvailableLocale(normalizeLocaleTag(saved));
      if (hit) return hit;
    }
    // 3. Browser language auto-detection (ko / ja / zh-CN / zh-TW / ru / de / hi, fallback en -> ko)
    if (typeof navigator !== 'undefined') {
      const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
      for (const lang of langs) {
        const hit = resolveAvailableLocale(normalizeLocaleTag(lang));
        if (hit) return hit;
      }
    }
  } catch {
    // ignore storage/window errors
  }
  return DICTIONARIES.en ? 'en' : 'ko';
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<LocaleCode>(() => loadInitialLocale());

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.documentElement.dir = isRtlLocale(locale) ? 'rtl' : 'ltr';
      document.title = translate(locale, 'app.documentTitle');
    }
  }, [locale]);

  const setLocale = (next: LocaleCode) => {
    if (!DICTIONARIES[next]) return;
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    syncLocaleToUrl(next);
  };

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: (key, params) => translate(locale, key, params),
      stationName: (map, stationId, full) =>
        getLocalizedStationName(map.stations[stationId], locale, full),
      stationNameWithNative: (map, stationId) =>
        getLocalizedStationWithNative(map, stationId, locale),
      lineName: (line) => getLocalizedLineName(line, locale),
      zoneName: (zone) => getLocalizedZoneName(zone, locale),
      mapName: (map) => getLocalizedMapName(map, locale),
      mapSubtitle: (map) => getLocalizedMapSubtitle(map, locale),
      currencyUnit: (map) => getLocalizedCurrencyUnit(map, locale),
      money: (amount, map, opts) => formatCurrency(amount, map, locale, opts),
      debtReason: (reason, map) => formatDebtReason(reason, map, locale),
      suspendReason: (reason, map) => formatSuspendReason(reason, map, locale),
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    // Graceful fallback if rendered outside provider (e.g. unit tests)
    return {
      locale: 'ko',
      setLocale: () => {},
      t: (key, params) => translate('ko', key, params),
      stationName: (map, stationId, full) =>
        getLocalizedStationName(map.stations[stationId], 'ko', full),
      stationNameWithNative: (map, stationId) =>
        getLocalizedStationWithNative(map, stationId, 'ko'),
      lineName: (line) => getLocalizedLineName(line, 'ko'),
      zoneName: (zone) => getLocalizedZoneName(zone, 'ko'),
      mapName: (map) => getLocalizedMapName(map, 'ko'),
      mapSubtitle: (map) => getLocalizedMapSubtitle(map, 'ko'),
      currencyUnit: (map) => getLocalizedCurrencyUnit(map, 'ko'),
      money: (amount, map, opts) => formatCurrency(amount, map, 'ko', opts),
      debtReason: (reason, map) => formatDebtReason(reason, map, 'ko'),
      suspendReason: (reason, map) => formatSuspendReason(reason, map, 'ko'),
    };
  }
  return ctx;
}
