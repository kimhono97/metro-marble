/**
 * Madrid service data (P-020): Metro de Madrid runs 06:00 to 01:30 every day. Every line is an
 * estimate: the CRTM GTFS licence requires the data to be kept always up to date, the kind of
 * upkeep P-020 avoids.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 6, last: 25 };

export const MADRID_SERVICE: CityServiceData = {
  mapId: 'madrid',
  timeZone: 'Europe/Madrid',
  lines: {
    L6: estimateLine({ peak: 3.5, day: 4.5, evening: 4, late: 8, weekend: 6 }, DAY), // Circular
    L1: estimateLine({ peak: 3, day: 4.5, evening: 3.5, late: 8, weekend: 6 }, DAY),
    L2: estimateLine({ peak: 4, day: 6, evening: 4.5, late: 10, weekend: 7 }, DAY),
    L3: estimateLine({ peak: 3, day: 5, evening: 3.5, late: 8, weekend: 6 }, DAY),
    L4: estimateLine({ peak: 4, day: 6, evening: 4.5, late: 10, weekend: 7 }, DAY),
    L5: estimateLine({ peak: 3, day: 5, evening: 3.5, late: 8, weekend: 6 }, DAY),
    L7: estimateLine({ peak: 4, day: 6, evening: 4.5, late: 10, weekend: 7 }, DAY),
    L9: estimateLine({ peak: 4, day: 6, evening: 5, late: 10, weekend: 7 }, DAY),
    L10: estimateLine({ peak: 3, day: 5, evening: 3.5, late: 8, weekend: 6 }, DAY),
    R: estimateLine({ peak: 5, day: 6, evening: 5, late: 10, weekend: 7 }, DAY), // Ramal Opera-Principe Pio
  },
};
