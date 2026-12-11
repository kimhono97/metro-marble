/**
 * New York service data (P-020): the subway runs all night (about every 20 min per service, about
 * 10 min on trunks shared by two services); NYC Ferry runs about 06:00 to 21:30. Every line is an
 * estimate for now; trunk lines count every service that shares the drawn track. The board ring
 * mostly follows the G and uses its headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 24, overnight: 20 };

export const NEWYORK_SERVICE: CityServiceData = {
  mapId: 'newyork',
  timeZone: 'America/New_York',
  lines: {
    RING: estimateLine({ peak: 7.5, day: 8, evening: 8, late: 11, weekend: 9 }, DAY), // mostly the G
    LEX: estimateLine({ peak: 1.2, day: 2.5, evening: 1.3, late: 3.3, weekend: 2.6 }, { ...DAY, overnight: 10 }), // 4/5/6 together
    BWY: estimateLine({ peak: 1.9, day: 2.2, evening: 2, late: 3.7, weekend: 3 }, { ...DAY, overnight: 10 }), // N/Q/R/W together
    SIXTH: estimateLine({ peak: 4, day: 7, evening: 5, late: 11, weekend: 8 }, DAY), // mostly the F
    SEVENTH: estimateLine({ peak: 1.5, day: 2.5, evening: 1.6, late: 3.5, weekend: 3 }, { ...DAY, overnight: 10 }), // 1/2/3 together
    L: estimateLine({ peak: 3, day: 5, evening: 3, late: 7, weekend: 5 }, DAY),
    JZ: estimateLine({ peak: 4.5, day: 8, evening: 5, late: 11, weekend: 9 }, DAY),
    FERRY: estimateLine({ peak: 24, day: 37, evening: 24, late: 36, weekend: 30 }, { ...DAY, first: 6, last: 21, overnight: undefined }), // NYC Ferry East River
  },
};
