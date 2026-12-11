/**
 * Paris service data (P-020): the Metro runs about 05:30 to 01:15, and to about 02:15 on Friday
 * and Saturday nights. Every line is an estimate for now. The board ring joins Line 2 (north) and
 * Line 6 (south) and uses Line 2's headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 25, weekendLast: 26 };

export const PARIS_SERVICE: CityServiceData = {
  mapId: 'paris',
  timeZone: 'Europe/Paris',
  lines: {
    RING: estimateLine({ peak: 2.5, day: 3.5, evening: 2.5, late: 7, weekend: 4 }, DAY), // Lines 2 and 6
    M1: estimateLine({ peak: 1.75, day: 2.5, evening: 2, late: 5, weekend: 3 }, DAY),
    M3: estimateLine({ peak: 2.5, day: 4, evening: 3, late: 7, weekend: 4.5 }, DAY),
    M4: estimateLine({ peak: 2, day: 3, evening: 2.5, late: 6, weekend: 3.5 }, DAY),
    M5: estimateLine({ peak: 2.5, day: 4, evening: 3, late: 7, weekend: 4.5 }, DAY),
    M10: estimateLine({ peak: 4, day: 6, evening: 5, late: 10, weekend: 7 }, DAY),
    M14: estimateLine({ peak: 1.5, day: 2.5, evening: 2, late: 5, weekend: 3 }, DAY),
  },
};
