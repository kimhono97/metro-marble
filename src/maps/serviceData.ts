/**
 * Real-world service and ridership data for a city map (P-020). Presentation only: the 3D scene
 * uses it for the ghost trains that run along the tracks and for the station glow, and the station
 * inspector shows the ridership. Game rules, prices and the RNG never read it.
 *
 * Each city keeps its data in `src/maps/<city>/<city>Service*.ts`, which Vite puts in its own
 * `service-<city>` chunk; `loadCityService` imports it on demand so the first load stays small.
 */

/** Service hours are counted on the service day: 24 = midnight, 25 = 01:00 the next morning */
export const SERVICE_HOURS = 27;

/** Where a line's numbers come from, shown to players so estimates never pass for timetables */
export type ServiceSource = 'timetable' | 'estimate';

export interface LineServiceProfile {
  source: ServiceSource;
  /**
   * Running seconds between consecutive stations of `SubwayLineSpec.stations` (a loop also has the
   * edge from the last station back to the first). Omitted for estimates: the scene derives them
   * from the stations' coordinates.
   */
  runSec?: number[];
  /** Trains per hour in each direction for service hours 0–26, weekdays */
  weekdayTph: number[];
  /** Trains per hour in each direction for service hours 0–26, weekends and holidays */
  holidayTph: number[];
}

export interface CityRidership {
  /** Year of the first value in each series */
  firstYear: number;
  /**
   * Average daily boardings + alightings of every operator at the station, one value per year from
   * `firstYear`; null where the source has no complete figure for that year
   */
  daily: Record<string, (number | null)[]>;
}

export interface CityServiceData {
  mapId: string;
  /** IANA time zone of the city, for the "local time now" clock */
  timeZone: string;
  /** Weekend days for the "local time now" clock (`Intl` short English names); defaults to Sat and Sun */
  weekendDays?: string[];
  /** Per line id; lines without an entry run no ghost trains */
  lines: Record<string, LineServiceProfile>;
  ridership?: CityRidership;
}

const LOADERS: Record<string, () => Promise<CityServiceData>> = {
  tokyo: () => import('./tokyo/tokyoService').then((m) => m.TOKYO_SERVICE),
  moscow: () => import('./moscow/moscowService').then((m) => m.MOSCOW_SERVICE),
  delhi: () => import('./delhi/delhiService').then((m) => m.DELHI_SERVICE),
  riyadh: () => import('./riyadh/riyadhService').then((m) => m.RIYADH_SERVICE),
  cairo: () => import('./cairo/cairoService').then((m) => m.CAIRO_SERVICE),
  casablanca: () => import('./casablanca/casablancaService').then((m) => m.CASABLANCA_SERVICE),
  london: () => import('./london/londonService').then((m) => m.LONDON_SERVICE),
  berlin: () => import('./berlin/berlinService').then((m) => m.BERLIN_SERVICE),
  madrid: () => import('./madrid/madridService').then((m) => m.MADRID_SERVICE),
  paris: () => import('./paris/parisService').then((m) => m.PARIS_SERVICE),
  milan: () => import('./milan/milanService').then((m) => m.MILAN_SERVICE),
  seoul: () => import('./seoul/seoulService').then((m) => m.SEOUL_SERVICE),
  beijing: () => import('./beijing/beijingService').then((m) => m.BEIJING_SERVICE),
  singapore: () => import('./singapore/singaporeService').then((m) => m.SINGAPORE_SERVICE),
  bangkok: () => import('./bangkok/bangkokService').then((m) => m.BANGKOK_SERVICE),
  taipei: () => import('./taipei/taipeiService').then((m) => m.TAIPEI_SERVICE),
  newyork: () => import('./newyork/newyorkService').then((m) => m.NEWYORK_SERVICE),
  mexicocity: () => import('./mexicocity/mexicocityService').then((m) => m.MEXICOCITY_SERVICE),
  saopaulo: () => import('./saopaulo/saopauloService').then((m) => m.SAOPAULO_SERVICE),
  santiago: () => import('./santiago/santiagoService').then((m) => m.SANTIAGO_SERVICE),
  sydney: () => import('./sydney/sydneyService').then((m) => m.SYDNEY_SERVICE),
};

/** True when the city has service data to load */
export function hasCityService(mapId: string): boolean {
  return mapId in LOADERS;
}

const cache = new Map<string, Promise<CityServiceData | null>>();

/** Loads a city's service data once; resolves to null for cities without data or on a load error */
export function loadCityService(mapId: string): Promise<CityServiceData | null> {
  let pending = cache.get(mapId);
  if (!pending) {
    const loader = LOADERS[mapId];
    pending = loader
      ? loader().catch(() => {
          cache.delete(mapId);
          return null;
        })
      : Promise.resolve(null);
    cache.set(mapId, pending);
  }
  return pending;
}

/** Latest year with a value and that value, or null when the station has no figure */
export function latestRidership(
  ridership: CityRidership | undefined,
  stationId: string
): { year: number; value: number } | null {
  const series = ridership?.daily[stationId];
  if (!series) return null;
  for (let i = series.length - 1; i >= 0; i--) {
    const v = series[i];
    if (v !== null && v > 0) return { year: ridership!.firstYear + i, value: v };
  }
  return null;
}
