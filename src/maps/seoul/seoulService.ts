/**
 * Seoul service data (P-020): the subway runs about 05:30 to about 01:00 on weekdays and to about
 * midnight on weekends. Every line is an estimate for now; Seoul Metro's open timetable covers only
 * its own lines and can replace these later.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';
import { SEOUL_RIDERSHIP } from './seoulServiceRidership';

const DAY: ServiceDayEstimate = { first: 5, last: 24, weekendLast: 23 };

export const SEOUL_SERVICE: CityServiceData = {
  mapId: 'seoul',
  timeZone: 'Asia/Seoul',
  lines: {
    '2': estimateLine({ peak: 2.5, day: 5, evening: 3, late: 8, weekend: 6 }, DAY), // Line 2 loop
    '1': estimateLine({ peak: 3.5, day: 6, evening: 4, late: 10, weekend: 7 }, DAY), // Line 1 with the Korail Gyeongbu local
    '3': estimateLine({ peak: 3, day: 6, evening: 4, late: 9, weekend: 7 }, DAY),
    '4': estimateLine({ peak: 2.5, day: 6, evening: 3.5, late: 9, weekend: 7 }, DAY),
    '5w': estimateLine({ peak: 2.5, day: 5, evening: 3, late: 8, weekend: 6 }, DAY), // Line 5 trunk
    '5e': estimateLine({ peak: 2.5, day: 5, evening: 3, late: 8, weekend: 6 }, DAY), // Line 5 trunk
    '6': estimateLine({ peak: 4, day: 7, evening: 5, late: 10, weekend: 8 }, DAY),
    '7': estimateLine({ peak: 2.5, day: 6, evening: 3.5, late: 9, weekend: 7 }, DAY),
    '9': estimateLine({ peak: 3.5, day: 6, evening: 4, late: 10, weekend: 7 }, DAY), // Line 9, express and local together
    SB: estimateLine({ peak: 4, day: 8, evening: 5, late: 12, weekend: 9 }, DAY), // Suin-Bundang
    KJ: estimateLine({ peak: 8, day: 15, evening: 10, late: 20, weekend: 15 }, DAY), // Gyeongui-Jungang
    SL: estimateLine({ peak: 3.5, day: 6, evening: 4, late: 10, weekend: 7 }, DAY), // Sillim LRT
    DX: estimateLine({ peak: 5, day: 8, evening: 5, late: 12, weekend: 8 }, DAY), // Shinbundang
    AR: estimateLine({ peak: 6, day: 10, evening: 7, late: 12, weekend: 10 }, DAY), // AREX all-stop trains
  },
  ridership: SEOUL_RIDERSHIP,
};
