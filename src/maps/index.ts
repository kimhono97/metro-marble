import { CityMapSpec } from '../core/types';
import { SEOUL_MAP } from './seoul/seoulMap';
import { TOKYO_MAP } from './tokyo/tokyoMap';
import { BEIJING_MAP } from './beijing/beijingMap';
import { MOSCOW_MAP } from './moscow/moscowMap';
import { SINGAPORE_MAP } from './singapore/singaporeMap';
import { LONDON_MAP } from './london/londonMap';
import { BERLIN_MAP } from './berlin/berlinMap';
import { DELHI_MAP } from './delhi/delhiMap';
import { MADRID_MAP } from './madrid/madridMap';
import { NEWYORK_MAP } from './newyork/newyorkMap';
import { MEXICOCITY_MAP } from './mexicocity/mexicocityMap';
import { BANGKOK_MAP } from './bangkok/bangkokMap';
import { PARIS_MAP } from './paris/parisMap';
import { RIYADH_MAP } from './riyadh/riyadhMap';
import { CAIRO_MAP } from './cairo/cairoMap';
import { CASABLANCA_MAP } from './casablanca/casablancaMap';
import { SAOPAULO_MAP } from './saopaulo/saopauloMap';
import { SYDNEY_MAP } from './sydney/sydneyMap';
import { SANTIAGO_MAP } from './santiago/santiagoMap';
import { TAIPEI_MAP } from './taipei/taipeiMap';
import { MILAN_MAP } from './milan/milanMap';

export const CITY_MAPS: CityMapSpec[] = [
  SEOUL_MAP,
  TOKYO_MAP,
  BEIJING_MAP,
  MOSCOW_MAP,
  SINGAPORE_MAP,
  LONDON_MAP,
  BERLIN_MAP,
  DELHI_MAP,
  MADRID_MAP,
  NEWYORK_MAP,
  MEXICOCITY_MAP,
  BANGKOK_MAP,
  PARIS_MAP,
  RIYADH_MAP,
  CAIRO_MAP,
  CASABLANCA_MAP,
  SAOPAULO_MAP,
  SYDNEY_MAP,
  SANTIAGO_MAP,
  TAIPEI_MAP,
  MILAN_MAP,
];

export function getCityMapById(id: string): CityMapSpec {
  const found = CITY_MAPS.find((m) => m.id === id);
  if (!found) throw new Error(`Unknown city map: ${id}`);
  return found;
}
