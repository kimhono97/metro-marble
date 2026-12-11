/**
 * Cairo service data (P-020): metro lines run about 05:00 to 01:00; there is no official open
 * timetable, so every line is an estimate (Line 3 from RATP Dev's published 4.5 min, the rest from
 * press figures and general knowledge). The board's EAST and NILE loops join several real lines and
 * use the headways of the line they mostly follow.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 24 };

export const CAIRO_SERVICE: CityServiceData = {
  mapId: 'cairo',
  timeZone: 'Africa/Cairo',
  weekendDays: ['Fri', 'Sat'],
  lines: {
    EAST: estimateLine({ peak: 10, day: 15, evening: 12, late: 20, weekend: 15 }, DAY), // mostly the monorail
    NILE: estimateLine({ peak: 9, day: 12, evening: 9, late: 15, weekend: 12 }, DAY), // mostly the Line 3 Imbaba branch
    L3: estimateLine({ peak: 4.5, day: 6, evening: 4.5, late: 10, weekend: 8 }, DAY), // Line 3 trunk
    BRT: estimateLine({ peak: 2, day: 3, evening: 2, late: 6, weekend: 4 }, DAY), // Ring Road BRT
  },
};
