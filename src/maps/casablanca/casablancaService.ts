/**
 * Casablanca service data (P-020): the tramway runs about 05:30–06:00 to 22:30. No open timetable
 * exists, so every line is an estimate from the operator's published peak headways. The board ring
 * mostly follows T1 and uses its headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 6, last: 22 };

export const CASABLANCA_SERVICE: CityServiceData = {
  mapId: 'casablanca',
  timeZone: 'Africa/Casablanca',
  lines: {
    RING: estimateLine({ peak: 5, day: 8, evening: 5, late: 12, weekend: 9 }, DAY), // mostly T1
    T3: estimateLine({ peak: 8, day: 10, evening: 8, late: 15, weekend: 10 }, DAY),
    T4: estimateLine({ peak: 8, day: 10, evening: 8, late: 15, weekend: 10 }, DAY),
    T2: estimateLine({ peak: 7, day: 10, evening: 7, late: 15, weekend: 12 }, DAY),
  },
};
