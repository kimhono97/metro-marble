import { CityMapSpec } from '../core/types';
import { SEOUL_MAP } from './seoul/seoulMap';

export const CITY_MAPS: CityMapSpec[] = [SEOUL_MAP];

export function getCityMapById(id: string): CityMapSpec {
  const found = CITY_MAPS.find((m) => m.id === id);
  if (!found) throw new Error(`Unknown city map: ${id}`);
  return found;
}
