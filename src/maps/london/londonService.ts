/**
 * London service data (P-020): the Tube and DLR run about 05:30 to 00:30 (Sundays from about
 * 07:00), with the Night Tube on Friday and Saturday nights on the Victoria, Jubilee, Central,
 * Northern (Charing Cross branch) and Piccadilly lines. Every line is an estimate for now; TfL's
 * timetables are TransXChange, not GTFS.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';
import { LONDON_RIDERSHIP } from './londonServiceRidership';

const DAY: ServiceDayEstimate = { first: 5, last: 24, weekendFirst: 6 };

export const LONDON_SERVICE: CityServiceData = {
  mapId: 'london',
  timeZone: 'Europe/London',
  lines: {
    CIR: estimateLine({ peak: 8, day: 10, evening: 8, late: 12, weekend: 10 }, DAY), // Circle line trains only
    CEN: estimateLine({ peak: 2, day: 2.5, evening: 2, late: 4, weekend: 3 }, { ...DAY, weekendOvernight: 10 }), // Central core
    BAK: estimateLine({ peak: 3, day: 3.5, evening: 3, late: 6, weekend: 4 }, DAY),
    VIC: estimateLine({ peak: 1.7, day: 2, evening: 1.7, late: 3.5, weekend: 2.5 }, { ...DAY, weekendOvernight: 10 }),
    NCX: estimateLine({ peak: 3, day: 4, evening: 3, late: 6, weekend: 4 }, { ...DAY, weekendOvernight: 8 }), // Northern, Charing Cross branch
    NBK: estimateLine({ peak: 2.5, day: 4, evening: 2.5, late: 6, weekend: 4 }, DAY), // Northern, Bank branch
    PIC: estimateLine({ peak: 2.5, day: 3, evening: 2.5, late: 5, weekend: 3.5 }, { ...DAY, weekendOvernight: 10 }),
    JUB: estimateLine({ peak: 2, day: 2.5, evening: 2, late: 4.5, weekend: 3 }, { ...DAY, weekendOvernight: 10 }),
    ELZ: estimateLine({ peak: 2.5, day: 3.5, evening: 2.5, late: 5, weekend: 4 }, DAY), // Elizabeth line central section
    WC: estimateLine({ peak: 3, day: 5, evening: 3, late: 8, weekend: 0 }, { ...DAY, first: 6 }), // Waterloo & City, weekdays only
    DIS: estimateLine({ peak: 3.5, day: 5, evening: 4, late: 7, weekend: 5 }, DAY), // District east
    DSW: estimateLine({ peak: 4, day: 5, evening: 4, late: 8, weekend: 5 }, DAY), // District west
    DLR: estimateLine({ peak: 4, day: 5, evening: 4, late: 8, weekend: 5 }, DAY),
    HC: estimateLine({ peak: 5, day: 5, evening: 5, late: 8, weekend: 6 }, DAY), // Hammersmith & City with the Circle
  },
  ridership: LONDON_RIDERSHIP,
};
