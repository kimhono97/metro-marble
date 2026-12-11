/**
 * Project estimates of a line's service (P-020) for lines without an open timetable we use. The
 * result is marked `estimate`, so the game never presents it as a timetable.
 */
import { SERVICE_HOURS, type LineServiceProfile } from './serviceData';

/** Headways in minutes: weekday peak (07–09), daytime, evening peak (17–19) and late evening */
export interface HeadwayEstimate {
  peak: number;
  day: number;
  evening: number;
  late: number;
  /** Weekend and holiday daytime headway; defaults to `day`, 0 for a line closed on weekends */
  weekend?: number;
}

/**
 * Service day of a city, in service hours (24 = midnight, 25 = 01:00 the next morning). Hours are
 * the hour of the departure: `last: 24` means the last trains leave between 00:00 and 00:59.
 */
export interface ServiceDayEstimate {
  first: number;
  last: number;
  /** Weekend and holiday hours when they differ from weekdays */
  weekendFirst?: number;
  weekendLast?: number;
  /** Headway in minutes outside the hours above, for all-night service; omitted when trains stop */
  overnight?: number;
  /** All-night headway on weekends and holidays only (e.g. Berlin's U-Bahn on weekend nights) */
  weekendOvernight?: number;
}

/** The usual Tokyo-like service day: 05:00 to the last trains just after midnight */
export const DEFAULT_SERVICE_DAY: ServiceDayEstimate = { first: 5, last: 24 };

const tph = (min: number) => Math.round((60 / min) * 10) / 10;
const mid = (a: number, b: number) => (a + b) / 2;

function fill(
  first: number,
  last: number,
  overnight: number | undefined,
  band: (hour: number) => number,
  late: number,
): number[] {
  const out: number[] = Array(SERVICE_HOURS).fill(0);
  // Service days start at 03:00; hours 0–2 are counted as 24–26 of the day before
  for (let x = 3; x < SERVICE_HOURS; x++) {
    if (x >= first && x <= last) {
      // The last departing hour thins out to half the late-evening service
      out[x] = x === last && last >= 24 ? tph(late * 2) : tph(band(x));
    } else if (overnight) {
      out[x] = tph(overnight);
    }
  }
  return out;
}

/** Hourly trains per hour from four headways and the city's service day */
export function estimateLine(h: HeadwayEstimate, day: ServiceDayEstimate = DEFAULT_SERVICE_DAY): LineServiceProfile {
  const weekend = h.weekend ?? h.day;
  const weekdayTph = fill(
    day.first,
    day.last,
    day.overnight,
    (x) => {
      if (x < 6 || x >= 23) return h.late;
      if (x === 6 || x === 9) return mid(h.peak, h.day);
      if (x <= 8) return h.peak;
      if (x <= 16) return h.day;
      if (x <= 19) return h.evening;
      return mid(h.day, h.late);
    },
    h.late,
  );
  const holidayTph = fill(
    day.weekendFirst ?? day.first,
    day.weekendLast ?? day.last,
    day.weekendOvernight ?? day.overnight,
    (x) => {
      if (x < 6 || x >= 23) return h.late;
      if (x <= 8) return weekend * 1.15;
      if (x <= 18) return weekend;
      return mid(weekend, h.late);
    },
    h.late,
  );
  return { source: 'estimate', weekdayTph, holidayTph: h.weekend === 0 ? holidayTph.map(() => 0) : holidayTph };
}
