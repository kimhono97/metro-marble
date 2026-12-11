/**
 * Delhi service data (P-020): DMRC lines run from about 05:30–06:00 to about 23:00. The DMRC GTFS
 * predates the Pink Line ring (2026) and sits behind a licence gate, so every line is an estimate.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 6, last: 23 };

export const DELHI_SERVICE: CityServiceData = {
  mapId: 'delhi',
  timeZone: 'Asia/Kolkata',
  lines: {
    PINK: estimateLine({ peak: 5.2, day: 8, evening: 6, late: 12, weekend: 10 }, DAY), // Pink Line ring
    YELLOW: estimateLine({ peak: 2.5, day: 4, evening: 2.5, late: 8, weekend: 5 }, DAY),
    BLUE: estimateLine({ peak: 3, day: 5, evening: 3, late: 8, weekend: 6 }, DAY), // Blue Line main
    BLUE_V: estimateLine({ peak: 6, day: 8, evening: 6, late: 12, weekend: 10 }, DAY), // Blue Line, Vaishali branch
    RED: estimateLine({ peak: 3.5, day: 6, evening: 4, late: 10, weekend: 8 }, DAY),
    VIOLET: estimateLine({ peak: 4, day: 6, evening: 4, late: 10, weekend: 8 }, DAY),
    GREEN: estimateLine({ peak: 5, day: 8, evening: 6, late: 12, weekend: 10 }, DAY), // Green Line main
    GREEN_K: estimateLine({ peak: 10, day: 12, evening: 10, late: 15, weekend: 15 }, DAY), // Green Line, Kirti Nagar branch
    AIRPORT: estimateLine({ peak: 10, day: 12, evening: 10, late: 15, weekend: 12 }, DAY), // Airport Express
  },
};
