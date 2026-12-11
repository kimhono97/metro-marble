/**
 * Moscow service data (P-020): metro and MCC run about 05:30 to 01:00 every day. No open metro
 * timetable exists, so every line is an estimate from the operator's published peak figures (90 s on
 * the busiest radial lines, 4 min on the MCC) and general knowledge.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 5, last: 24 };

export const MOSCOW_SERVICE: CityServiceData = {
  mapId: 'moscow',
  timeZone: 'Europe/Moscow',
  lines: {
    mcc: estimateLine({ peak: 4, day: 6, evening: 4.5, late: 10, weekend: 6 }, DAY), // MCC (line 14)
    '5': estimateLine({ peak: 2, day: 3, evening: 2, late: 5, weekend: 3 }, DAY), // Koltsevaya
    '1': estimateLine({ peak: 1.5, day: 2.5, evening: 1.5, late: 4, weekend: 3 }, DAY), // Sokolnicheskaya
    '2': estimateLine({ peak: 1.5, day: 2.5, evening: 1.5, late: 4, weekend: 3 }, DAY), // Zamoskvoretskaya
    '3': estimateLine({ peak: 1.5, day: 3, evening: 2, late: 4, weekend: 3.5 }, DAY), // Arbatsko-Pokrovskaya
    '4': estimateLine({ peak: 5, day: 7, evening: 5, late: 10, weekend: 8 }, DAY), // Filyovskaya, Vystavochnaya branch
    '6': estimateLine({ peak: 1.5, day: 2.5, evening: 1.5, late: 4, weekend: 3 }, DAY), // Kaluzhsko-Rizhskaya
    '7': estimateLine({ peak: 1.5, day: 2.5, evening: 1.5, late: 4, weekend: 3 }, DAY), // Tagansko-Krasnopresnenskaya
    '8': estimateLine({ peak: 2, day: 4, evening: 2.5, late: 6, weekend: 4 }, DAY), // Kalininskaya
    '9': estimateLine({ peak: 1.5, day: 2.5, evening: 1.5, late: 4, weekend: 3 }, DAY), // Serpukhovsko-Timiryazevskaya
    '10': estimateLine({ peak: 1.75, day: 3, evening: 2, late: 5, weekend: 3.5 }, DAY), // Lyublinsko-Dmitrovskaya
  },
};
