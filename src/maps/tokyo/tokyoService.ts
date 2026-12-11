/**
 * Tokyo service and ridership data (P-020). Toei lines run on their open timetable
 * (`tokyoServiceTimetable.ts`, generated); every other line uses a project estimate of its headways,
 * marked `estimate` so the game never presents it as a timetable. Station ridership comes from
 * MLIT's station passenger data (`tokyoServiceRidership.ts`, generated).
 */
import { SERVICE_HOURS, type CityServiceData, type LineServiceProfile } from '../serviceData';
import { TOKYO_TIMETABLE_LINES } from './tokyoServiceTimetable';
import { TOKYO_RIDERSHIP } from './tokyoServiceRidership';

/** Headways in minutes: weekday peak (07–09), daytime, evening peak (17–19) and late evening */
interface HeadwayEstimate {
  peak: number;
  day: number;
  evening: number;
  late: number;
}

/** Hourly trains per hour from four headways, on the usual Tokyo service day (05:00–00:59) */
function estimate(h: HeadwayEstimate): LineServiceProfile {
  const tph = (min: number) => Math.round((60 / min) * 10) / 10;
  const weekday: number[] = Array(SERVICE_HOURS).fill(0);
  const holiday: number[] = Array(SERVICE_HOURS).fill(0);
  const mid = (a: number, b: number) => (a + b) / 2;
  weekday[5] = tph(h.late);
  weekday[6] = tph(mid(h.peak, h.day));
  weekday[7] = weekday[8] = tph(h.peak);
  weekday[9] = tph(mid(h.peak, h.day));
  for (let x = 10; x <= 16; x++) weekday[x] = tph(h.day);
  for (let x = 17; x <= 19; x++) weekday[x] = tph(h.evening);
  for (let x = 20; x <= 22; x++) weekday[x] = tph(mid(h.day, h.late));
  weekday[23] = tph(h.late);
  weekday[24] = tph(h.late * 2);
  holiday[5] = tph(h.late);
  for (let x = 6; x <= 8; x++) holiday[x] = tph(h.day * 1.15);
  for (let x = 9; x <= 18; x++) holiday[x] = tph(h.day);
  for (let x = 19; x <= 22; x++) holiday[x] = tph(mid(h.day, h.late));
  holiday[23] = tph(h.late);
  holiday[24] = tph(h.late * 2);
  return { source: 'estimate', weekdayTph: weekday, holidayTph: holiday };
}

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
