/**
 * Riyadh service data (P-020): Riyadh Metro runs about 05:30 to midnight (Fridays from 10:00).
 * The operator publishes only network-wide headways (3–5 min peak, 5–10 off-peak), so every line
 * is an estimate. The board ring mostly follows the Blue Line and uses its headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 23 };

export const RIYADH_SERVICE: CityServiceData = {
  mapId: 'riyadh',
  timeZone: 'Asia/Riyadh',
  weekendDays: ['Fri', 'Sat'],
  lines: {
    RING: estimateLine({ peak: 4, day: 7, evening: 4, late: 10, weekend: 8 }, DAY), // mostly the Blue Line
    L2: estimateLine({ peak: 5, day: 8, evening: 5, late: 10, weekend: 10 }, DAY), // Red Line
    L5: estimateLine({ peak: 6, day: 8, evening: 6, late: 10, weekend: 10 }, DAY), // Green Line
  },
};
