import { LocaleCode, LocalizedText } from '../core/types';

/**
 * Adds one locale to a map module's i18n records from an id-keyed table (one entry per line).
 * A locale added after a map was written (e.g. Arabic) lives in its own table at the end of the
 * map's `*I18n.ts`, so the positional helpers of the other locales stay untouched. Runs once at
 * module load and throws on an id the record does not have, so a typo cannot silently drop a name.
 */
export function addLocaleText<T>(
  record: Record<string, LocalizedText<T>>,
  locale: LocaleCode,
  table: Record<string, T>,
  label: string
): void {
  for (const [id, value] of Object.entries(table)) {
    const entry = record[id];
    if (!entry) throw new Error(`${label}: no entry "${id}" for locale ${locale}`);
    entry[locale] = value;
  }
}

/** Station names: a plain name, or [name, fullName] when the full name differs */
export function addLocaleStationNames(
  record: Record<string, LocalizedText<{ name: string; fullName?: string }>>,
  locale: LocaleCode,
  table: Record<string, string | readonly [string, string]>,
  label: string
): void {
  for (const [id, value] of Object.entries(table)) {
    const entry = record[id];
    if (!entry) throw new Error(`${label}: no station "${id}" for locale ${locale}`);
    entry[locale] = typeof value === 'string' ? { name: value } : { name: value[0], fullName: value[1] };
  }
}

/** Card title and text */
export function addLocaleCards(
  record: Record<string, LocalizedText<{ title: string; text: string }>>,
  locale: LocaleCode,
  table: Record<string, readonly [string, string]>,
  label: string
): void {
  for (const [id, [title, text]] of Object.entries(table)) {
    const entry = record[id];
    if (!entry) throw new Error(`${label}: no card "${id}" for locale ${locale}`);
    entry[locale] = { title, text };
  }
}
