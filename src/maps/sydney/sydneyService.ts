/**
 * Sydney service data (P-020): Sydney Trains and Metro run about 04:30 to 01:00; the L1 light rail
 * and the F3 ferry stop earlier. Every line is an estimate for now (TfNSW's CC BY GTFS can replace
 * them). The board ring mostly follows Metro M1 and uses its published headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';
import { SYDNEY_RIDERSHIP } from './sydneyServiceRidership';

const DAY: ServiceDayEstimate = { first: 5, last: 24 };

export const SYDNEY_SERVICE: CityServiceData = {
  mapId: 'sydney',
  timeZone: 'Australia/Sydney',
  lines: {
    RING: estimateLine({ peak: 4, day: 5, evening: 4.5, late: 10, weekend: 10 }, DAY), // mostly Metro M1
    T2: estimateLine({ peak: 3.5, day: 7.5, evening: 4, late: 15, weekend: 10 }, DAY),
    L1: estimateLine({ peak: 8, day: 10, evening: 8, late: 15, weekend: 11 }, { ...DAY, first: 6, last: 23 }), // Dulwich Hill light rail
    T1: estimateLine({ peak: 3, day: 7.5, evening: 3, late: 15, weekend: 7.5 }, DAY),
    F3: estimateLine({ peak: 20, day: 30, evening: 20, late: 60, weekend: 30 }, { ...DAY, first: 6, last: 22 }), // Parramatta River ferry
  },
  ridership: SYDNEY_RIDERSHIP,
};
