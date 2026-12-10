/**
 * Registry of the three-act city scores (P-009), keyed by the theme ids maps reference in
 * `CityMapSpec.bgm.acts`.
 */
import type { BgmThemeId } from '../../core/types';
import type { ThemePattern } from '../bgmScore';
import { BEIJING_ACT_A, BEIJING_ACT_B, BEIJING_ACT_C } from './beijingActs';
import { BERLIN_ACT_A, BERLIN_ACT_B, BERLIN_ACT_C } from './berlinActs';
import { DELHI_ACT_A, DELHI_ACT_B, DELHI_ACT_C } from './delhiActs';
import { LONDON_ACT_A, LONDON_ACT_B, LONDON_ACT_C } from './londonActs';
import { MADRID_ACT_A, MADRID_ACT_B, MADRID_ACT_C } from './madridActs';
import { NEWYORK_ACT_A, NEWYORK_ACT_B, NEWYORK_ACT_C } from './newyorkActs';
import { MEXICOCITY_ACT_A, MEXICOCITY_ACT_B, MEXICOCITY_ACT_C } from './mexicocityActs';
import { BANGKOK_ACT_A, BANGKOK_ACT_B, BANGKOK_ACT_C } from './bangkokActs';
import { PARIS_ACT_A, PARIS_ACT_B, PARIS_ACT_C } from './parisActs';
import { RIYADH_ACT_A, RIYADH_ACT_B, RIYADH_ACT_C } from './riyadhActs';
import { CAIRO_ACT_A, CAIRO_ACT_B, CAIRO_ACT_C } from './cairoActs';
import { CASABLANCA_ACT_A, CASABLANCA_ACT_B, CASABLANCA_ACT_C } from './casablancaActs';
import { SAOPAULO_ACT_A, SAOPAULO_ACT_B, SAOPAULO_ACT_C } from './saopauloActs';
import { SYDNEY_ACT_A, SYDNEY_ACT_B, SYDNEY_ACT_C } from './sydneyActs';
import { SANTIAGO_ACT_A, SANTIAGO_ACT_B, SANTIAGO_ACT_C } from './santiagoActs';
import { TAIPEI_ACT_A, TAIPEI_ACT_B, TAIPEI_ACT_C } from './taipeiActs';
import { MILAN_ACT_A, MILAN_ACT_B, MILAN_ACT_C } from './milanActs';
import { MOSCOW_ACT_A, MOSCOW_ACT_B, MOSCOW_ACT_C } from './moscowActs';
import { SEOUL_ACT_A, SEOUL_ACT_B, SEOUL_ACT_C } from './seoulActs';
import { SINGAPORE_ACT_A, SINGAPORE_ACT_B, SINGAPORE_ACT_C } from './singaporeActs';
import { TOKYO_ACT_A, TOKYO_ACT_A_V1, TOKYO_ACT_B, TOKYO_ACT_C } from './tokyoActs';

export type CityActTheme = Exclude<BgmThemeId, 'seoul' | 'tokyo' | 'beijing' | 'moscow' | 'singapore' | 'london' | 'berlin' | 'delhi' | 'madrid' | 'newyork' | 'mexicocity' | 'bangkok' | 'paris' | 'riyadh' | 'cairo' | 'casablanca' | 'saopaulo' | 'sydney' | 'santiago' | 'taipei' | 'milan' | 'default'>;

export const CITY_ACT_PATTERNS: Record<CityActTheme, ThemePattern> = {
  tokyoA: TOKYO_ACT_A,
  tokyoB: TOKYO_ACT_B,
  tokyoC: TOKYO_ACT_C,
  seoulA: SEOUL_ACT_A,
  seoulB: SEOUL_ACT_B,
  seoulC: SEOUL_ACT_C,
  beijingA: BEIJING_ACT_A,
  beijingB: BEIJING_ACT_B,
  beijingC: BEIJING_ACT_C,
  moscowA: MOSCOW_ACT_A,
  moscowB: MOSCOW_ACT_B,
  moscowC: MOSCOW_ACT_C,
  singaporeA: SINGAPORE_ACT_A,
  singaporeB: SINGAPORE_ACT_B,
  singaporeC: SINGAPORE_ACT_C,
  londonA: LONDON_ACT_A,
  londonB: LONDON_ACT_B,
  londonC: LONDON_ACT_C,
  berlinA: BERLIN_ACT_A,
  berlinB: BERLIN_ACT_B,
  berlinC: BERLIN_ACT_C,
  delhiA: DELHI_ACT_A,
  delhiB: DELHI_ACT_B,
  delhiC: DELHI_ACT_C,
  madridA: MADRID_ACT_A,
  madridB: MADRID_ACT_B,
  madridC: MADRID_ACT_C,
  newyorkA: NEWYORK_ACT_A,
  newyorkB: NEWYORK_ACT_B,
  newyorkC: NEWYORK_ACT_C,
  mexicocityA: MEXICOCITY_ACT_A,
  mexicocityB: MEXICOCITY_ACT_B,
  mexicocityC: MEXICOCITY_ACT_C,
  bangkokA: BANGKOK_ACT_A,
  bangkokB: BANGKOK_ACT_B,
  bangkokC: BANGKOK_ACT_C,
  parisA: PARIS_ACT_A,
  parisB: PARIS_ACT_B,
  parisC: PARIS_ACT_C,
  riyadhA: RIYADH_ACT_A,
  riyadhB: RIYADH_ACT_B,
  riyadhC: RIYADH_ACT_C,
  cairoA: CAIRO_ACT_A,
  cairoB: CAIRO_ACT_B,
  cairoC: CAIRO_ACT_C,
  casablancaA: CASABLANCA_ACT_A,
  casablancaB: CASABLANCA_ACT_B,
  casablancaC: CASABLANCA_ACT_C,
  saopauloA: SAOPAULO_ACT_A,
  saopauloB: SAOPAULO_ACT_B,
  saopauloC: SAOPAULO_ACT_C,
  sydneyA: SYDNEY_ACT_A,
  sydneyB: SYDNEY_ACT_B,
  sydneyC: SYDNEY_ACT_C,
  santiagoA: SANTIAGO_ACT_A,
  santiagoB: SANTIAGO_ACT_B,
  santiagoC: SANTIAGO_ACT_C,
  taipeiA: TAIPEI_ACT_A,
  taipeiB: TAIPEI_ACT_B,
  taipeiC: TAIPEI_ACT_C,
  milanA: MILAN_ACT_A,
  milanB: MILAN_ACT_B,
  milanC: MILAN_ACT_C,
};

/** Earlier versions kept only for side-by-side listening in the development BGM lab */
export const LAB_ONLY_PATTERNS = {
  tokyoA1: TOKYO_ACT_A_V1,
} satisfies Record<string, ThemePattern>;
