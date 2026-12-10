import { BgmAct, CityOperatorNames } from '../../core/types';

/** A station name, or [name, fullName] when the full name differs */
export type MilanStationName = string | readonly [string, string];

/** Card amounts used by the Milan deck, in core units */
export type MilanMoneyUnits = 10 | 15 | 20 | 25 | 40 | 50 | 100 | 115 | 150 | 200;

/**
 * Every Milan text in one locale. Card texts are built from the effect sentence frames, so each
 * locale writes one canonical sentence per effect (docs/NEW_CITY_GUIDE.md §6).
 */
export interface MilanLocaleText {
  map: { name: string; subtitle: string; currencyUnit?: string };
  bgm: Record<BgmAct, string>;
  operators: CityOperatorNames;
  lines: Record<'RING' | 'M1' | 'M2' | 'M3' | 'M4', string>;
  segments: Record<'T9' | 'T10', string>;
  zones: Record<'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L', string>;
  water: Record<'darsena' | 'naviglio_grande' | 'naviglio_pavese', string>;
  stations: Record<string, MilanStationName>;
  /** Card titles by card id (mi-news-1 … mi-notice-16) */
  cardTitles: Record<string, string>;
  /** Effect sentences; amounts arrive already formatted (milanMoney.ts) */
  effects: {
    settle: string;
    goto: (station: string) => string;
    hub: string;
    landmark: string;
    free: string;
    back: (steps: number) => string;
    jail: string;
    collect: (amount: string) => string;
    pay: (amount: string) => string;
    payEach: (amount: string) => string;
    collectEach: (amount: string) => string;
    repairs: (perLevel: string, perComplex: string) => string;
  };
}
