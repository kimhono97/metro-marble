import { CLASSIC_START_ORDER_BONUS } from './rules';
import { ReplayActionEntry } from './replay';
import { RuleOptions } from './types';

/**
 * Spotlight Tutorial scenarios (P-005).
 *
 * Uses verified fixed-seed 4-player Classic matches on Singapore ('singapore') with zero engine
 * overrides. Mid/late-game beats jump cleanly via GameSession resume.
 */
export const TUTORIAL_MAP_ID = 'singapore';
export const TUTORIAL_SEED = 35;
export const TUTORIAL_DEF_AUCTION_SEED = 1;

export const TUTORIAL_RULES: Partial<RuleOptions> = {
  preset: 'classic',
  startOrderBonus: CLASSIC_START_ORDER_BONUS,
};

export const TUTORIAL_TARGETS = {
  hqStationId: 'keppel',
  turn1BuyStationId: 'buona_vista',
  turn2TransferLineId: 'EW',
  blockedZoneStationId: 'buona_vista',
  completableZoneStationId: 'keppel',
  publicOfferingStationId: 'kent_ridge',
  build1StationId: 'keppel',
  mortgageStationId: 'buona_vista',
  build2StationId: 'labrador_park',
  forcedAuctionStationId: 'orchard',
  rentStationId: 'holland_village',
  defAuctionStationId: 'novena',
  hubStationId: 'marina_bay',
} as const;

export type TutorialStepId =
  | 'welcome'
  | 'openNewGame'
  | 'setupMapRules'
  | 'setupStart'
  | 'chooseHq'
  | 'rollTurn1'
  | 'buyStation'
  | 'checkNetWorth'
  | 'inspectStation'
  | 'inspectHub'
  | 'myStations'
  | 'endTurn1'
  | 'rollTransfer'
  | 'skipToMidgame'
  | 'settlementCard'
  | 'pubCheckBlocked'
  | 'pubCheckBlockedInfo'
  | 'pubCheckCompletable'
  | 'pubPickMissing'
  | 'publicOfferingBuy'
  | 'monopolyConfirm'
  | 'buildFacility1'
  | 'afterBuildCheck'
  | 'mortgageStation'
  | 'buildFacility2'
  | 'skipToAuction'
  | 'rollForAuction'
  | 'forcedAuctionStart'
  | 'forcedAuctionFinish'
  | 'skipToRent'
  | 'rollForRent'
  | 'rentTableCheck'
  | 'skipToDefAuction'
  | 'defAuctionInspect'
  | 'defAuctionBid'
  | 'skipToClimax'
  | 'climaxBankruptcy'
  | 'valueChart'
  | 'fullMap'
  | 'topbarTools'
  | 'complete';

export const TUTORIAL_STEPS: readonly TutorialStepId[] = [
  'welcome',
  'openNewGame',
  'setupMapRules',
  'setupStart',
  'chooseHq',
  'rollTurn1',
  'buyStation',
  'checkNetWorth',
  'inspectStation',
  'inspectHub',
  'myStations',
  'endTurn1',
  'rollTransfer',
  'skipToMidgame',
  'settlementCard',
  'pubCheckBlocked',
  'pubCheckBlockedInfo',
  'pubCheckCompletable',
  'pubPickMissing',
  'publicOfferingBuy',
  'monopolyConfirm',
  'buildFacility1',
  'afterBuildCheck',
  'mortgageStation',
  'buildFacility2',
  'skipToAuction',
  'rollForAuction',
  'forcedAuctionStart',
  'forcedAuctionFinish',
  'skipToRent',
  'rollForRent',
  'rentTableCheck',
  'skipToDefAuction',
  'defAuctionInspect',
  'defAuctionBid',
  'skipToClimax',
  'climaxBankruptcy',
  'valueChart',
  'fullMap',
  'topbarTools',
  'complete',
] as const;

export const TUTORIAL_CHECKPOINT_INDICES = {
  round5Settlement: 55,
  round7ForcedAuction: 114,
  round9Rent: 181,
  round19Bankruptcy: 316,
} as const;

export const TUTORIAL_MAIN_LOG: readonly ReplayActionEntry[] = [{"p":3,"a":{"type":"CHOOSE_HQ","stationId":"holland_village"}},{"p":2,"a":{"type":"CHOOSE_HQ","stationId":"one_north"}},{"p":1,"a":{"type":"CHOOSE_HQ","stationId":"serangoon"}},{"p":0,"a":{"type":"CHOOSE_HQ","stationId":"keppel"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"PUBLIC_OFFERING_BUY","stationId":"kent_ridge"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"keppel"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"kent_ridge"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"START_AUCTION"}},{"p":0,"a":{"type":"BID","amount":10}},{"p":1,"a":{"type":"BID","amount":20}},{"p":2,"a":{"type":"BID","amount":30}},{"p":3,"a":{"type":"BID","amount":31}},{"p":0,"a":{"type":"BID","amount":41}},{"p":1,"a":{"type":"FOLD_AUCTION"}},{"p":2,"a":{"type":"FOLD_AUCTION"}},{"p":3,"a":{"type":"FOLD_AUCTION"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"labrador_park"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"keppel"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"bedok"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"buona_vista"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"tanjong_pagar"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"sungei_bedok"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"START_AUCTION"}},{"p":0,"a":{"type":"BID","amount":10}},{"p":1,"a":{"type":"BID","amount":20}},{"p":2,"a":{"type":"BID","amount":30}},{"p":3,"a":{"type":"BID","amount":40}},{"p":0,"a":{"type":"BID","amount":50}},{"p":1,"a":{"type":"FOLD_AUCTION"}},{"p":2,"a":{"type":"FOLD_AUCTION"}},{"p":3,"a":{"type":"FOLD_AUCTION"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"tanjong_rhu"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"labrador_park"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"kent_ridge"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"city_hall"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"START_AUCTION"}},{"p":0,"a":{"type":"BID","amount":10}},{"p":1,"a":{"type":"BID","amount":110}},{"p":2,"a":{"type":"BID","amount":120}},{"p":3,"a":{"type":"BID","amount":130}},{"p":0,"a":{"type":"BID","amount":140}},{"p":1,"a":{"type":"BID","amount":141}},{"p":2,"a":{"type":"BID","amount":142}},{"p":3,"a":{"type":"BID","amount":143}},{"p":0,"a":{"type":"BID","amount":153}},{"p":1,"a":{"type":"FOLD_AUCTION"}},{"p":2,"a":{"type":"FOLD_AUCTION"}},{"p":3,"a":{"type":"FOLD_AUCTION"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"orchard"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"START_AUCTION"}},{"p":1,"a":{"type":"BID","amount":100}},{"p":2,"a":{"type":"BID","amount":110}},{"p":3,"a":{"type":"BID","amount":120}},{"p":0,"a":{"type":"BID","amount":130}},{"p":1,"a":{"type":"FOLD_AUCTION"}},{"p":2,"a":{"type":"FOLD_AUCTION"}},{"p":3,"a":{"type":"FOLD_AUCTION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"START_AUCTION"}},{"p":2,"a":{"type":"BID","amount":10}},{"p":3,"a":{"type":"BID","amount":20}},{"p":0,"a":{"type":"BID","amount":30}},{"p":1,"a":{"type":"BID","amount":40}},{"p":2,"a":{"type":"BID","amount":50}},{"p":3,"a":{"type":"BID","amount":60}},{"p":0,"a":{"type":"FOLD_AUCTION"}},{"p":1,"a":{"type":"BID","amount":70}},{"p":2,"a":{"type":"BID","amount":80}},{"p":3,"a":{"type":"BID","amount":90}},{"p":1,"a":{"type":"BID","amount":91}},{"p":2,"a":{"type":"BID","amount":92}},{"p":3,"a":{"type":"BID","amount":93}},{"p":1,"a":{"type":"BID","amount":94}},{"p":2,"a":{"type":"BID","amount":95}},{"p":3,"a":{"type":"BID","amount":96}},{"p":1,"a":{"type":"BID","amount":97}},{"p":2,"a":{"type":"BID","amount":98}},{"p":3,"a":{"type":"FOLD_AUCTION"}},{"p":1,"a":{"type":"FOLD_AUCTION"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"newton"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"labrador_park"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"PAY_BAIL"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"keppel"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"kent_ridge"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"keppel"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"labrador_park"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"MORTGAGE","stationId":"botanic_gardens"}},{"p":2,"a":{"type":"MORTGAGE","stationId":"chinatown"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"MORTGAGE","stationId":"raffles_place"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"kent_ridge"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"keppel"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"MORTGAGE","stationId":"tiong_bahru"}},{"p":2,"a":{"type":"MORTGAGE","stationId":"caldecott"}},{"p":2,"a":{"type":"MORTGAGE","stationId":"outram_park"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"MORTGAGE","stationId":"bugis"}},{"p":3,"a":{"type":"MORTGAGE","stationId":"novena"}},{"p":3,"a":{"type":"MORTGAGE","stationId":"holland_village"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"kent_ridge"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"labrador_park"}},{"p":0,"a":{"type":"REDEEM","stationId":"buona_vista"}},{"p":0,"a":{"type":"REDEEM","stationId":"city_hall"}},{"p":0,"a":{"type":"REDEEM","stationId":"tanjong_pagar"}},{"p":0,"a":{"type":"REDEEM","stationId":"newton"}},{"p":0,"a":{"type":"REDEEM","stationId":"orchard"}},{"p":0,"a":{"type":"REDEEM","stationId":"tanjong_rhu"}},{"p":0,"a":{"type":"REDEEM","stationId":"bedok"}},{"p":0,"a":{"type":"REDEEM","stationId":"sungei_bedok"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"START_AUCTION"}},{"p":2,"a":{"type":"FOLD_AUCTION"}},{"p":3,"a":{"type":"BID","amount":10}},{"p":0,"a":{"type":"BID","amount":20}},{"p":1,"a":{"type":"BID","amount":30}},{"p":3,"a":{"type":"FOLD_AUCTION"}},{"p":0,"a":{"type":"BID","amount":40}},{"p":1,"a":{"type":"BID","amount":50}},{"p":0,"a":{"type":"BID","amount":60}},{"p":1,"a":{"type":"BID","amount":70}},{"p":0,"a":{"type":"BID","amount":80}},{"p":1,"a":{"type":"BID","amount":90}},{"p":0,"a":{"type":"BID","amount":100}},{"p":1,"a":{"type":"FOLD_AUCTION"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"MORTGAGE","stationId":"bayfront"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"MORTGAGE","stationId":"one_north"}},{"p":2,"a":{"type":"END_TURN"}}];

export const TUTORIAL_DEF_AUCTION_LOG: readonly ReplayActionEntry[] = [{"p":1,"a":{"type":"CHOOSE_HQ","stationId":"holland_village"}},{"p":0,"a":{"type":"CHOOSE_HQ","stationId":"serangoon"}},{"p":3,"a":{"type":"CHOOSE_HQ","stationId":"one_north"}},{"p":2,"a":{"type":"CHOOSE_HQ","stationId":"keppel"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"PUBLIC_OFFERING_BUY","stationId":"tai_seng"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"serangoon"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"chinatown"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"paya_lebar"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"bishan"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"harbourfront"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"tai_seng"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"serangoon"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"paya_lebar"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"tai_seng"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"serangoon"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"paya_lebar"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"BUY_STATION"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"tai_seng"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"serangoon"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"START_AUCTION"}},{"p":3,"a":{"type":"BID","amount":100}},{"p":0,"a":{"type":"BID","amount":110}},{"p":1,"a":{"type":"BID","amount":120}},{"p":2,"a":{"type":"BID","amount":130}},{"p":3,"a":{"type":"BID","amount":140}},{"p":0,"a":{"type":"BID","amount":150}},{"p":1,"a":{"type":"FOLD_AUCTION"}},{"p":2,"a":{"type":"FOLD_AUCTION"}},{"p":3,"a":{"type":"FOLD_AUCTION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"paya_lebar"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"tai_seng"}},{"p":0,"a":{"type":"MORTGAGE","stationId":"botanic_gardens"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUY_STATION"}},{"p":0,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"serangoon"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"tai_seng"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"BUY_STATION"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"BUILD_FACILITY","stationId":"paya_lebar"}},{"p":0,"a":{"type":"REDEEM","stationId":"bishan"}},{"p":0,"a":{"type":"REDEEM","stationId":"harbourfront"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"START_AUCTION"}},{"p":0,"a":{"type":"BID","amount":10}},{"p":1,"a":{"type":"BID","amount":110}},{"p":2,"a":{"type":"BID","amount":120}},{"p":3,"a":{"type":"BID","amount":130}},{"p":0,"a":{"type":"BID","amount":140}},{"p":1,"a":{"type":"BID","amount":150}},{"p":2,"a":{"type":"BID","amount":160}},{"p":3,"a":{"type":"BID","amount":170}},{"p":0,"a":{"type":"BID","amount":180}},{"p":1,"a":{"type":"BID","amount":190}},{"p":2,"a":{"type":"BID","amount":191}},{"p":3,"a":{"type":"BID","amount":192}},{"p":0,"a":{"type":"BID","amount":202}},{"p":1,"a":{"type":"FOLD_AUCTION"}},{"p":2,"a":{"type":"FOLD_AUCTION"}},{"p":3,"a":{"type":"FOLD_AUCTION"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"PAY_BAIL"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"REDEEM","stationId":"botanic_gardens"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"MORTGAGE","stationId":"orchard"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"BUY_STATION"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"REDEEM","stationId":"chinatown"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"PUBLIC_OFFERING_BUY","stationId":"marina_bay"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"MORTGAGE","stationId":"tanjong_pagar"}},{"p":1,"a":{"type":"MORTGAGE","stationId":"holland_village"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"MORTGAGE","stationId":"buona_vista"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"MORTGAGE","stationId":"marymount"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"END_TURN"}},{"p":2,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":2,"a":{"type":"ROLL"}},{"p":2,"a":{"type":"END_TURN"}},{"p":3,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":3,"a":{"type":"ROLL"}},{"p":3,"a":{"type":"END_TURN"}},{"p":0,"a":{"type":"PUBLIC_OFFERING_BUY","stationId":"newton"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"ROLL"}},{"p":0,"a":{"type":"END_TURN"}},{"p":1,"a":{"type":"PUBLIC_OFFERING_SKIP"}},{"p":1,"a":{"type":"ROLL"}},{"p":1,"a":{"type":"START_AUCTION"}},{"p":1,"a":{"type":"FOLD_AUCTION"}},{"p":2,"a":{"type":"BID","amount":215}},{"p":3,"a":{"type":"FOLD_AUCTION"}}];
