/**
 * Singapore service data (P-020): MRT lines run about 05:30 to midnight (Sundays and public holidays
 * start about 30 min later). Every line is an estimate from LTA's published ranges (2–3 min peak,
 * 5–7 min off-peak); LTA DataMall's GTFS can replace them later.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 23, weekendFirst: 6 };

export const SINGAPORE_SERVICE: CityServiceData = {
  mapId: 'singapore',
  timeZone: 'Asia/Singapore',
  lines: {
    CC: estimateLine({ peak: 2, day: 5.5, evening: 2.5, late: 8, weekend: 6 }, DAY), // Circle Line loop
    CE: estimateLine({ peak: 4, day: 7, evening: 4, late: 10, weekend: 7 }, DAY), // Circle Line extension to Promenade
    NS: estimateLine({ peak: 2, day: 5, evening: 2.5, late: 7, weekend: 5 }, DAY),
    EW: estimateLine({ peak: 2, day: 5, evening: 2.5, late: 7, weekend: 5 }, DAY),
    NE: estimateLine({ peak: 2.5, day: 5, evening: 3, late: 7, weekend: 5 }, DAY),
    DT: estimateLine({ peak: 2.5, day: 5, evening: 3, late: 7, weekend: 5 }, DAY),
    TE: estimateLine({ peak: 3, day: 6, evening: 3.5, late: 8, weekend: 6 }, DAY),
  },
};
