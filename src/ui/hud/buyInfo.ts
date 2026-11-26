import { CityMapSpec, GameState, getMarketFactor } from '../../core';
import type { MessageKey } from '../../i18n';

interface BuyInfoFormatters {
  t: (key: MessageKey, params?: Record<string, string | number>) => string;
  money: (amount: number, map: CityMapSpec) => string;
  zoneName: (zone: CityMapSpec['zones'][number] | undefined) => string;
}

/**
 * One-line context for the "buy or auction" decision: how much of the station's group the
 * buyer already owns and what the station would earn, at today's market price.
 * Streets show base rent (doubled once the whole zone is owned); hubs and landmarks show
 * the rent the buyer would collect after this purchase.
 */
export function describeBuyCandidate(
  state: GameState,
  map: CityMapSpec,
  stationId: string,
  buyerIndex: number,
  { t, money, zoneName }: BuyInfoFormatters
): string | null {
  const deed = map.stations[stationId]?.deed;
  if (!deed) return null;
  const factor = getMarketFactor(state, stationId);
  const ownedBy = (ids: string[]) => ids.filter((id) => state.cells[id]?.ownerIndex === buyerIndex).length;

  if (deed.kind === 'street') {
    const zone = map.zones.find((z) => z.id === deed.groupId);
    if (!zone) return null;
    return t('dock.buyInfo.street', {
      zone: zoneName(zone),
      owned: ownedBy(zone.stations),
      total: zone.stations.length,
      rent: money(Math.max(1, Math.round(deed.rent[0] * factor)), map),
    });
  }

  const sameKind = Object.values(map.stations)
    .filter((s) => s.deed?.kind === deed.kind)
    .map((s) => s.id);
  const owned = ownedBy(sameKind);
  const afterBuy = deed.rent[Math.min(owned, deed.rent.length - 1)] ?? 0;
  if (deed.kind === 'hub') {
    return t('dock.buyInfo.hub', {
      owned,
      total: sameKind.length,
      rent: money(Math.max(1, Math.round(afterBuy * factor)), map),
    });
  }
  return t('dock.buyInfo.landmark', {
    owned,
    total: sameKind.length,
    mult: money(Math.max(1, Math.round(afterBuy * factor)), map),
  });
}
