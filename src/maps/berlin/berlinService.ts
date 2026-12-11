/**
 * Berlin service data (P-020): U-Bahn and S-Bahn run about 04:00 to 01:00, and all night on
 * weekend nights (every 15 min; not the U4). Every line is an estimate for now, including BVG's
 * reduced U1/U3 service since June 2026; VBB publishes a CC BY 4.0 GTFS that can replace it.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 4, last: 25, weekendOvernight: 15 };

export const BERLIN_SERVICE: CityServiceData = {
  mapId: 'berlin',
  timeZone: 'Europe/Berlin',
  lines: {
    RING: estimateLine({ peak: 5, day: 5, evening: 5, late: 10, weekend: 5 }, DAY), // S41/S42 Ringbahn
    U1: estimateLine({ peak: 5, day: 5, evening: 5, late: 10, weekend: 10 }, DAY),
    U2: estimateLine({ peak: 4, day: 5, evening: 4, late: 10, weekend: 5 }, DAY),
    U3: estimateLine({ peak: 5, day: 5, evening: 5, late: 10, weekend: 10 }, DAY),
    U4: estimateLine({ peak: 5, day: 10, evening: 5, late: 10, weekend: 10 }, { ...DAY, weekendOvernight: undefined }),
    U5: estimateLine({ peak: 4, day: 5, evening: 4, late: 10, weekend: 5 }, DAY),
    U6: estimateLine({ peak: 4, day: 5, evening: 4, late: 10, weekend: 5 }, DAY),
    U7: estimateLine({ peak: 4, day: 5, evening: 4, late: 10, weekend: 5 }, DAY),
    U8: estimateLine({ peak: 4, day: 5, evening: 4, late: 10, weekend: 5 }, DAY),
    U9: estimateLine({ peak: 4, day: 5, evening: 4, late: 10, weekend: 5 }, DAY),
    STB: estimateLine({ peak: 2.5, day: 3.3, evening: 2.5, late: 6, weekend: 3.3 }, DAY), // Stadtbahn, S3/S5/S7/S9 together
    S1: estimateLine({ peak: 2.5, day: 3.3, evening: 2.5, late: 7, weekend: 3.3 }, DAY), // north-south tunnel, S1/S2/S25/S26 together
    S2: estimateLine({ peak: 5, day: 5, evening: 5, late: 10, weekend: 10 }, DAY), // S2/S25/S26 to Suedkreuz
    S15: estimateLine({ peak: 10, day: 10, evening: 10, late: 20, weekend: 10 }, { ...DAY, weekendOvernight: 30 }), // S15 shuttle
  },
};
