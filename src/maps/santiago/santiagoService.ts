/**
 * Santiago service data (P-020): Metro de Santiago runs 06:00 to 23:00 on weekdays (later starts on
 * weekends). Every line is an estimate. The board ring mostly follows Line 4 and uses its headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 6, last: 22, weekendFirst: 7 };

export const SANTIAGO_SERVICE: CityServiceData = {
  mapId: 'santiago',
  timeZone: 'America/Santiago',
  lines: {
    RING: estimateLine({ peak: 2.75, day: 4.5, evening: 3, late: 7, weekend: 6 }, DAY), // mostly Line 4
    L2N: estimateLine({ peak: 2.5, day: 4, evening: 3, late: 6.5, weekend: 6 }, DAY),
    L3: estimateLine({ peak: 3, day: 5, evening: 3.5, late: 7, weekend: 7 }, DAY),
    L5: estimateLine({ peak: 2.5, day: 4, evening: 3, late: 6.5, weekend: 6 }, DAY),
    L4S: estimateLine({ peak: 2.75, day: 4.5, evening: 3, late: 7, weekend: 6 }, DAY),
    L6: estimateLine({ peak: 3, day: 5.5, evening: 3.5, late: 7.5, weekend: 7 }, DAY),
  },
};
