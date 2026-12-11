/**
 * Sao Paulo service data (P-020): the Metro runs 04:40 to midnight (Saturdays to about 01:00); the
 * Line 17 monorail is still in its transitional 06:00-22:00 service. Every line is an estimate.
 * The board ring mostly follows Line 5 and uses its headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 23, weekendLast: 24 };

export const SAOPAULO_SERVICE: CityServiceData = {
  mapId: 'saopaulo',
  timeZone: 'America/Sao_Paulo',
  lines: {
    RING: estimateLine({ peak: 2.2, day: 4, evening: 2.5, late: 6, weekend: 7 }, DAY), // mostly Line 5
    L2: estimateLine({ peak: 2.2, day: 4, evening: 2.5, late: 6, weekend: 6 }, DAY),
    L2E: estimateLine({ peak: 2.2, day: 4, evening: 2.5, late: 6, weekend: 6 }, DAY),
    L3: estimateLine({ peak: 1.75, day: 3.5, evening: 2, late: 5.5, weekend: 5 }, DAY),
    L10: estimateLine({ peak: 7, day: 11, evening: 7, late: 15, weekend: 15 }, DAY), // CPTM Line 10
    L17: estimateLine({ peak: 9, day: 9, evening: 9, late: 9, weekend: 9 }, { ...DAY, first: 6, last: 21 }), // Line 17 monorail, transitional service
  },
};
