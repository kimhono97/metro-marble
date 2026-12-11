/**
 * Bangkok service data (P-020): MRT, BTS and the Airport Rail Link run about 05:30–06:00 to
 * midnight; the Chao Phraya Express boat runs about 06:00 to 19:00. Every line is an estimate from
 * the operators' published peak and off-peak headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 6, last: 23 };

export const BANGKOK_SERVICE: CityServiceData = {
  mapId: 'bangkok',
  timeZone: 'Asia/Bangkok',
  lines: {
    BL: estimateLine({ peak: 4, day: 7, evening: 4, late: 10, weekend: 7.5 }, DAY), // MRT Blue loop
    BLT: estimateLine({ peak: 4, day: 7, evening: 4, late: 10, weekend: 7.5 }, DAY), // MRT Blue tail to Lak Song
    SUK: estimateLine({ peak: 2.7, day: 5, evening: 3, late: 8, weekend: 6 }, DAY), // BTS Sukhumvit
    SIL: estimateLine({ peak: 3.75, day: 6, evening: 4, late: 8, weekend: 7 }, DAY), // BTS Silom
    ARL: estimateLine({ peak: 10, day: 13, evening: 10, late: 15, weekend: 13 }, DAY), // Airport Rail Link
    BOAT: estimateLine({ peak: 12, day: 18, evening: 15, late: 18, weekend: 18 }, { ...DAY, last: 19 }), // Chao Phraya Express, orange flag
  },
};
