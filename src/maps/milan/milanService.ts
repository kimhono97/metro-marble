/**
 * Milan service data (P-020): the Metro runs about 05:30 to 00:30. Every line is an estimate for
 * now. The board ring mostly follows tram 9 (tram 10 on the west side) and uses its headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 24 };

export const MILAN_SERVICE: CityServiceData = {
  mapId: 'milan',
  timeZone: 'Europe/Rome',
  lines: {
    RING: estimateLine({ peak: 6, day: 8, evening: 7, late: 12, weekend: 10 }, DAY), // trams 9 and 10
    M1: estimateLine({ peak: 2.5, day: 5, evening: 3, late: 8, weekend: 6 }, DAY),
    M2: estimateLine({ peak: 3, day: 5, evening: 3.5, late: 8, weekend: 6 }, DAY),
    M3: estimateLine({ peak: 3.5, day: 5, evening: 4, late: 8, weekend: 7 }, DAY),
    M4: estimateLine({ peak: 3, day: 5, evening: 3.5, late: 8, weekend: 7 }, DAY),
  },
};
