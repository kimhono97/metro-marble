import { useEffect, useState } from 'react';
import { loadCityService, type CityServiceData } from '../maps/serviceData';

/** P-020 service data of a map, or null while it loads and for maps without data */
export function useCityService(mapId: string): CityServiceData | null {
  const [data, setData] = useState<{ mapId: string; value: CityServiceData | null } | null>(null);
  useEffect(() => {
    let alive = true;
    loadCityService(mapId).then((value) => {
      if (alive) setData({ mapId, value });
    });
    return () => {
      alive = false;
    };
  }, [mapId]);
  return data && data.mapId === mapId ? data.value : null;
}
