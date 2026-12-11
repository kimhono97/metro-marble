/**
 * Mexico City service data (P-020): the Metro runs 05:00 to midnight on weekdays (Saturdays from
 * 06:00, Sundays from 07:00). STC publishes no timetable, so every line is an estimate. The board
 * ring mostly follows Line 5 and uses its headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 23, weekendFirst: 6 };

export const MEXICOCITY_SERVICE: CityServiceData = {
  mapId: 'mexicocity',
  timeZone: 'America/Mexico_City',
  lines: {
    RING: estimateLine({ peak: 3.5, day: 5, evening: 4, late: 7, weekend: 6.5 }, DAY), // mostly Line 5
    L1: estimateLine({ peak: 2.25, day: 3.5, evening: 2.5, late: 5, weekend: 4.5 }, DAY),
    L2: estimateLine({ peak: 2, day: 3, evening: 2.5, late: 5, weekend: 4 }, DAY),
    L3: estimateLine({ peak: 2.25, day: 3.5, evening: 2.5, late: 5, weekend: 4.5 }, DAY),
    L4: estimateLine({ peak: 5.5, day: 7.5, evening: 6, late: 10, weekend: 10 }, DAY),
    L8: estimateLine({ peak: 2.75, day: 4, evening: 3, late: 6, weekend: 5 }, DAY),
    LB: estimateLine({ peak: 3.5, day: 5, evening: 3.5, late: 7, weekend: 6 }, DAY),
  },
};
