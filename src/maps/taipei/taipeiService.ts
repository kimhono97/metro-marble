/**
 * Taipei service data (P-020): the MRT runs about 06:00 to midnight every day. Every line is an
 * estimate from Taipei Metro's published line headways; its open headway data and the TDX APIs can
 * replace them later. The board ring mostly follows the Circular line and uses its headways.
 *
 * Every line is a project estimate (`estimate`), never shown as a timetable. Headways in minutes:
 * weekday peak, daytime, evening peak, late evening and weekend daytime.
 */
import type { CityServiceData } from '../serviceData';
import { estimateLine, type ServiceDayEstimate } from '../serviceEstimate';

const DAY: ServiceDayEstimate = { first: 6, last: 23 };

export const TAIPEI_SERVICE: CityServiceData = {
  mapId: 'taipei',
  timeZone: 'Asia/Taipei',
  lines: {
    RING: estimateLine({ peak: 6, day: 9, evening: 6, late: 13, weekend: 9 }, DAY), // mostly the Circular line
    OXZ: estimateLine({ peak: 6, day: 9.5, evening: 6, late: 12, weekend: 9.5 }, DAY), // Zhonghe-Xinlu, Xinzhuang branch
    APT: estimateLine({ peak: 6, day: 7.5, evening: 6, late: 15, weekend: 7.5 }, DAY), // Taoyuan Airport MRT
    BL: estimateLine({ peak: 3, day: 4, evening: 3, late: 10, weekend: 4.5 }, DAY), // Bannan
    R: estimateLine({ peak: 3, day: 4.5, evening: 3, late: 13, weekend: 4.5 }, DAY), // Tamsui-Xinyi
    G: estimateLine({ peak: 3, day: 4, evening: 3, late: 12, weekend: 8 }, DAY), // Songshan-Xindian
    OS: estimateLine({ peak: 3, day: 5, evening: 3, late: 6, weekend: 5 }, DAY), // Zhonghe-Xinlu trunk
    BR: estimateLine({ peak: 3, day: 6, evening: 3, late: 12, weekend: 6 }, DAY), // Wenhu
  },
};
