/**
 * Tokyo service and ridership data (P-020). Toei lines run on their open timetable
 * (`tokyoServiceTimetable.ts`, generated); every other line uses a project estimate of its headways,
 * marked `estimate` so the game never presents it as a timetable. Station ridership comes from
 * MLIT's station passenger data (`tokyoServiceRidership.ts`, generated).
 */
import type { CityServiceData, LineServiceProfile } from '../serviceData';
import { estimateLine as estimate } from '../serviceEstimate';
import { TOKYO_TIMETABLE_LINES } from './tokyoServiceTimetable';
import { TOKYO_RIDERSHIP } from './tokyoServiceRidership';

/** Project estimates for lines without an open timetable we use (JR, Tokyo Metro, Yurikamome, Rinkai) */
const ESTIMATED_LINES: Record<string, LineServiceProfile> = {
  JY: estimate({ peak: 2.5, day: 4, evening: 3, late: 6 }),
  JB: estimate({ peak: 2.5, day: 5, evening: 3.5, late: 7 }),
  G: estimate({ peak: 2, day: 3, evening: 2.5, late: 5 }),
  M: estimate({ peak: 2, day: 4, evening: 2.5, late: 6 }),
  H: estimate({ peak: 2.5, day: 5, evening: 3, late: 7 }),
  C: estimate({ peak: 2.5, day: 5, evening: 3, late: 7 }),
  Z: estimate({ peak: 2.5, day: 5, evening: 3, late: 7 }),
  N: estimate({ peak: 4, day: 6, evening: 5, late: 8 }),
  Y: estimate({ peak: 3, day: 6, evening: 4, late: 8 }),
  T: estimate({ peak: 2.5, day: 5, evening: 3, late: 7 }),
  U: estimate({ peak: 4, day: 6, evening: 5, late: 8 }),
  R: estimate({ peak: 4, day: 8, evening: 5, late: 10 }),
};

export const TOKYO_SERVICE: CityServiceData = {
  mapId: 'tokyo',
  timeZone: 'Asia/Tokyo',
  lines: { ...ESTIMATED_LINES, ...TOKYO_TIMETABLE_LINES },
  ridership: TOKYO_RIDERSHIP,
};
