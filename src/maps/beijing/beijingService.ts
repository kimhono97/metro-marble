/**
 * Beijing service data (P-020): the subway runs about 05:00 to about 23:30 every day. No open
 * timetable exists, so every line is an estimate.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 23 };

export const BEIJING_SERVICE: CityServiceData = {
  mapId: 'beijing',
  timeZone: 'Asia/Shanghai',
  lines: {
    '10': estimateLine({ peak: 2, day: 4, evening: 2.5, late: 7, weekend: 4 }, DAY), // Line 10 loop
    '2': estimateLine({ peak: 2, day: 4, evening: 2.5, late: 6, weekend: 4 }, DAY), // Line 2 loop
    '1': estimateLine({ peak: 2, day: 4, evening: 2.5, late: 6, weekend: 4 }, DAY), // Line 1 / Batong
    '4': estimateLine({ peak: 2, day: 4, evening: 2.5, late: 6, weekend: 4 }, DAY), // Line 4 / Daxing
    '5': estimateLine({ peak: 2, day: 4, evening: 2.5, late: 6, weekend: 4 }, DAY),
    '6': estimateLine({ peak: 2.5, day: 5, evening: 3, late: 8, weekend: 5 }, DAY),
    '7': estimateLine({ peak: 3, day: 6, evening: 4, late: 8, weekend: 6 }, DAY),
    '8': estimateLine({ peak: 3, day: 6, evening: 4, late: 8, weekend: 6 }, DAY),
    '9': estimateLine({ peak: 3, day: 6, evening: 4, late: 8, weekend: 6 }, DAY),
    '14': estimateLine({ peak: 3.5, day: 6, evening: 4, late: 8, weekend: 6 }, DAY),
    '19': estimateLine({ peak: 4.5, day: 8, evening: 5, late: 10, weekend: 8 }, DAY), // Line 19 express
    '13w': estimateLine({ peak: 3, day: 6, evening: 3.5, late: 8, weekend: 6 }, DAY), // Line 13
    '13e': estimateLine({ peak: 3, day: 6, evening: 3.5, late: 8, weekend: 6 }, DAY), // Line 13
  },
};
