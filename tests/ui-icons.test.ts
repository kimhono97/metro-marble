import { describe, expect, it } from 'vitest';
import { EN_MESSAGES } from '../src/i18n/messages/en';
import { JA_MESSAGES } from '../src/i18n/messages/ja';
import { KO_MESSAGES } from '../src/i18n/messages/ko';
import { ZH_CN_MESSAGES } from '../src/i18n/messages/zh-CN';
import { ZH_TW_MESSAGES } from '../src/i18n/messages/zh-TW';
import { RU_MESSAGES } from '../src/i18n/messages/ru';
import { DE_MESSAGES } from '../src/i18n/messages/de';
import { HI_MESSAGES } from '../src/i18n/messages/hi';
import { ES_MESSAGES } from '../src/i18n/messages/es';
import { TH_MESSAGES } from '../src/i18n/messages/th';
import { FR_MESSAGES } from '../src/i18n/messages/fr';
import { AR_MESSAGES } from '../src/i18n/messages/ar';
import { PT_MESSAGES } from '../src/i18n/messages/pt';
import { IT_MESSAGES } from '../src/i18n/messages/it';

/**
 * UI icons are SVG components (src/ui/icons.tsx) rendered next to translated text.
 * Message catalogs must therefore stay plain text: no emoji, and no icon-like glyph
 * glued to the start or end of a label. In-sentence arrows such as "A → B" are fine.
 */
const CATALOGS: Record<string, Record<string, string>> = {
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

const PICTOGRAPHIC = /\p{Extended_Pictographic}/u;
const EDGE_GLYPH = /^\s*[←-⇿⌀-⏿■-◿☀-➿⬀-⯿]️?\s|\s[←-⇿⌀-⏿■-◿☀-➿⬀-⯿]️?\s*$/u;

describe('UI icon policy: message catalogs carry no icon glyphs', () => {
  for (const [locale, messages] of Object.entries(CATALOGS)) {
    it(`${locale} has no emoji or leading/trailing icon glyphs`, () => {
      const offenders = Object.entries(messages)
        .filter(([, value]) => PICTOGRAPHIC.test(value) || EDGE_GLYPH.test(value))
        .map(([key, value]) => `${key}: ${value}`);
      expect(offenders).toEqual([]);
    });
  }
});
