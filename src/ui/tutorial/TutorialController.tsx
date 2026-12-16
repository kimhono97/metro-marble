import React, { useEffect } from 'react';
import { CityMapSpec, GameState, ReplayActionEntry } from '../../core';
import {
  TUTORIAL_CHECKPOINT_INDICES,
  TUTORIAL_DEF_AUCTION_LOG,
  TUTORIAL_DEF_AUCTION_SEED,
  TUTORIAL_MAIN_LOG,
  TUTORIAL_SEED,
  TUTORIAL_STEPS,
  TUTORIAL_TARGETS,
  TutorialStepId,
} from '../../core/tutorial';
import { useI18n } from '../../i18n';
import { markTutorialDone } from '../../storage/tutorialStorage';
import { markAllFirstTimeHintsSeen } from '../hud/FirstTimeHints';
import { LobbyView } from '../lobby/GameSetupScreen';
import { getTutorialText, TutorialStepKey } from './tutorialMessages';
import { TutorialOverlay, TutorialOverlayMode } from './TutorialOverlay';

/** What a step needs on screen before its own explanation or action makes sense */
type NavGoal =
  | { kind: 'myStations' }
  | { kind: 'inspector'; stationId: string; via: 'map' | 'myStations' | 'zone'; first?: boolean };

interface NavPhase {
  targetId: string;
  body: string;
  mapStationId?: string;
}

const NAV_GOALS: Partial<Record<TutorialStepId, NavGoal>> = {
  inspectStation: { kind: 'inspector', stationId: TUTORIAL_TARGETS.turn1BuyStationId, via: 'map', first: true },
  inspectHub: { kind: 'inspector', stationId: TUTORIAL_TARGETS.hubStationId, via: 'map' },
  myStations: { kind: 'myStations' },
  pubCheckBlocked: { kind: 'myStations' },
  pubCheckBlockedInfo: { kind: 'inspector', stationId: TUTORIAL_TARGETS.blockedZoneStationId, via: 'myStations' },
  pubCheckCompletable: { kind: 'myStations' },
  pubPickMissing: { kind: 'inspector', stationId: TUTORIAL_TARGETS.completableZoneStationId, via: 'myStations' },
  monopolyConfirm: { kind: 'inspector', stationId: TUTORIAL_TARGETS.build1StationId, via: 'zone', first: true },
  buildFacility1: { kind: 'inspector', stationId: TUTORIAL_TARGETS.build1StationId, via: 'zone' },
  afterBuildCheck: { kind: 'inspector', stationId: TUTORIAL_TARGETS.build1StationId, via: 'zone' },
  mortgageStation: { kind: 'inspector', stationId: TUTORIAL_TARGETS.mortgageStationId, via: 'myStations' },
  buildFacility2: { kind: 'inspector', stationId: TUTORIAL_TARGETS.build2StationId, via: 'myStations' },
  rentTableCheck: { kind: 'inspector', stationId: TUTORIAL_TARGETS.rentStationId, via: 'map' },
  defAuctionInspect: { kind: 'inspector', stationId: TUTORIAL_TARGETS.defAuctionStationId, via: 'map' },
  climaxBankruptcy: { kind: 'myStations' },
};

export interface TutorialControllerProps {
  stepIndex: number;
  onStepIndexChange: (nextIndex: number) => void;
  screen: 'lobby' | 'game' | 'replay';
  lobbyView: LobbyView;
  gameState: GameState | null;
  selectedStationId: string | null;
  hasPendingDecision: boolean;
  isAnimatingMove: boolean;
  isShowingFeedback: boolean;
  isPlayingEvents: boolean;
  showChart: boolean;
  showFullMap: boolean;
  isMobile: boolean;
  mobileSheet: 'none' | 'stations' | 'inspector' | 'logs';
  map: CityMapSpec | null | undefined;
  onPrepareSetup: () => void;
  /** Fly the camera to a station without selecting it (the player taps it themselves) */
  onFocusCamera: (stationId: string) => void;
  /** Desktop: show the side panels if the player hid them */
  onRevealPanels: () => void;
  onClearSelection: () => void;
  /** Board station the coach card currently asks the player to tap (null when none) */
  onMapTargetChange: (stationId: string | null) => void;
  onSelectStation: (stationId: string) => void;
  onCloseMobileSheet: () => void;
  onJumpToCheckpoint: (seed: number, checkpoint: readonly ReplayActionEntry[]) => void;
  onCloseChart: () => void;
  onCloseFullMap: () => void;
  onExit: () => void;
  onStartClassic: () => void;
}

export const TutorialController: React.FC<TutorialControllerProps> = ({
  stepIndex,
  onStepIndexChange,
  screen,
  lobbyView,
  gameState,
  selectedStationId,
  hasPendingDecision,
  isShowingFeedback,
  isPlayingEvents,
  showChart,
  showFullMap,
  isMobile,
  mobileSheet,
  map,
  onPrepareSetup,
  onFocusCamera,
  onRevealPanels,
  onClearSelection,
  onMapTargetChange,
  onSelectStation,
  onCloseMobileSheet,
  onJumpToCheckpoint,
  onCloseChart,
  onCloseFullMap,
  onExit,
  onStartClassic,
}) => {
  const { locale, t, stationName } = useI18n();
  const tt = (key: TutorialStepKey) => getTutorialText(locale, key);
  const stepId: TutorialStepId = TUTORIAL_STEPS[stepIndex] ?? 'complete';

  const advance = () => {
    onStepIndexChange(Math.min(stepIndex + 1, TUTORIAL_STEPS.length - 1));
  };

  // Reactive transitions driven by real UI & GameState changes
  useEffect(() => {
    if (stepId === 'openNewGame' && screen === 'lobby' && lobbyView === 'setup') {
      onPrepareSetup();
      advance();
      return;
    }
    if (stepId === 'setupStart' && screen === 'game') {
      advance();
      return;
    }
    if (!gameState || screen !== 'game') return;

    // Opening (Round 1~2)
    if (stepId === 'chooseHq' && gameState.players[0]?.hqStationId === TUTORIAL_TARGETS.hqStationId) {
      advance();
      return;
    }
    if (
      stepId === 'rollTurn1' &&
      hasPendingDecision &&
      gameState.phase === 'BUY_OR_AUCTION' &&
      gameState.pendingBuyStationId === TUTORIAL_TARGETS.turn1BuyStationId
    ) {
      advance();
      return;
    }
    if (stepId === 'buyStation' && gameState.cells[TUTORIAL_TARGETS.turn1BuyStationId]?.ownerIndex === 0) {
      advance();
      return;
    }
    if (
      stepId === 'endTurn1' &&
      hasPendingDecision &&
      gameState.round >= 2 &&
      gameState.activePlayerIndex === 0 &&
      gameState.phase === 'PRE_ROLL'
    ) {
      advance();
      return;
    }
    if (
      stepId === 'rollTransfer' &&
      hasPendingDecision &&
      gameState.round >= 2 &&
      gameState.activePlayerIndex === 0 &&
      gameState.phase !== 'PRE_ROLL'
    ) {
      advance();
      return;
    }

    // Round 5: Public Offering (blocked zone -> completable zone -> pick missing -> buy)
    // A row tap in the station list selects the station and (on mobile) opens its details sheet.
    const detailsOpen = !isMobile || mobileSheet === 'inspector';
    if (
      stepId === 'pubCheckBlocked' &&
      selectedStationId === TUTORIAL_TARGETS.blockedZoneStationId &&
      detailsOpen
    ) {
      advance();
      return;
    }
    if (
      stepId === 'pubCheckCompletable' &&
      selectedStationId === TUTORIAL_TARGETS.completableZoneStationId &&
      detailsOpen
    ) {
      advance();
      return;
    }
    if (stepId === 'pubPickMissing' && selectedStationId === TUTORIAL_TARGETS.publicOfferingStationId) {
      onCloseMobileSheet();
      advance();
      return;
    }
    if (
      stepId === 'publicOfferingBuy' &&
      hasPendingDecision &&
      gameState.cells[TUTORIAL_TARGETS.publicOfferingStationId]?.ownerIndex === 0 &&
      gameState.phase === 'PRE_ROLL'
    ) {
      advance();
      return;
    }

    // Round 5: Build #1 -> Mortgage -> Build #2
    if (
      stepId === 'buildFacility1' &&
      (gameState.cells[TUTORIAL_TARGETS.build1StationId]?.level ?? 0) >= 1
    ) {
      advance();
      return;
    }
    if (
      stepId === 'mortgageStation' &&
      gameState.cells[TUTORIAL_TARGETS.mortgageStationId]?.mortgaged === true
    ) {
      advance();
      return;
    }
    if (
      stepId === 'buildFacility2' &&
      (gameState.cells[TUTORIAL_TARGETS.build2StationId]?.level ?? 0) >= 1
    ) {
      onCloseMobileSheet();
      onSelectStation(TUTORIAL_TARGETS.build2StationId);
      advance();
      return;
    }

    // Round 7: Roll onto Orchard -> Forced auction (insufficient cash -> START_AUCTION -> fold)
    if (
      stepId === 'rollForAuction' &&
      hasPendingDecision &&
      gameState.phase === 'BUY_OR_AUCTION' &&
      gameState.pendingBuyStationId === TUTORIAL_TARGETS.forcedAuctionStationId
    ) {
      advance();
      return;
    }
    if (
      stepId === 'forcedAuctionStart' &&
      gameState.phase === 'AUCTION' &&
      gameState.auction?.stationId === TUTORIAL_TARGETS.forcedAuctionStationId
    ) {
      advance();
      return;
    }
    if (
      stepId === 'forcedAuctionFinish' &&
      gameState.phase !== 'AUCTION' &&
      gameState.lastAuctionResult?.stationId === TUTORIAL_TARGETS.forcedAuctionStationId
    ) {
      advance();
      return;
    }

    // Round 9: Rent payment on rival station
    if (
      stepId === 'rollForRent' &&
      hasPendingDecision &&
      gameState.players[0]?.stationId === TUTORIAL_TARGETS.rentStationId &&
      gameState.phase === 'POST_ROLL'
    ) {
      // The next step asks the player to tap the station on the board themselves
      onClearSelection();
      advance();
      return;
    }

    // Defensive auction (seed 1 Novena: P0 wins blocking rival monopoly)
    if (
      stepId === 'defAuctionBid' &&
      gameState.phase !== 'AUCTION' &&
      gameState.cells[TUTORIAL_TARGETS.defAuctionStationId]?.ownerIndex === 0
    ) {
      onCloseMobileSheet();
      advance();
      return;
    }
  }, [
    stepId,
    screen,
    lobbyView,
    gameState,
    selectedStationId,
    hasPendingDecision,
    isShowingFeedback,
    isMobile,
    mobileSheet,
    onPrepareSetup,
    onClearSelection,
    onSelectStation,
    onCloseMobileSheet,
  ]);

  const isBusy = isShowingFeedback || isPlayingEvents;

  // The offering purchase is made from the action dock: keep the board clear and the bought station selected
  useEffect(() => {
    if (screen !== 'game' || isBusy) return;
    if (stepId === 'publicOfferingBuy') {
      onCloseMobileSheet();
      onSelectStation(TUTORIAL_TARGETS.publicOfferingStationId);
    }
  }, [stepId, screen, isBusy, onSelectStation, onCloseMobileSheet]);

  let mode: TutorialOverlayMode = 'info';
  let targetId: string | null = null;
  let title = tt(`step.${stepId}.title` as TutorialStepKey);
  let body = tt(`step.${stepId}.body` as TutorialStepKey);
  let nextLabel: string | undefined;
  let onNext: (() => void) | undefined = advance;

  switch (stepId) {
    case 'welcome':
      mode = 'info';
      nextLabel = tt('start');
      break;
    case 'openNewGame':
      mode = 'action';
      targetId = 'hub-new-game';
      onNext = undefined;
      break;
    case 'setupMapRules':
      mode = 'info';
      targetId = 'setup-rules';
      break;
    case 'setupStart':
      mode = 'action';
      targetId = 'setup-start-game';
      onNext = undefined;
      break;
    case 'chooseHq':
      if (!hasPendingDecision || gameState?.phase !== 'CHOOSE_HQ') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = `hq-${TUTORIAL_TARGETS.hqStationId}`;
      }
      onNext = undefined;
      break;
    case 'rollTurn1':
      if (!hasPendingDecision || gameState?.phase !== 'PRE_ROLL') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-roll';
      }
      onNext = undefined;
      break;
    case 'buyStation':
      if (!hasPendingDecision || gameState?.phase !== 'BUY_OR_AUCTION') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-buy';
      }
      onNext = undefined;
      break;
    case 'checkNetWorth':
      mode = 'info';
      targetId = 'player-card-0';
      onNext = () => {
        // The next step teaches opening station details by tapping the station on the board
        onClearSelection();
        advance();
      };
      break;
    case 'inspectStation':
    case 'inspectHub':
      mode = 'info';
      targetId = 'station-inspector';
      break;
    case 'myStations':
      mode = 'info';
      targetId = 'my-stations';
      onNext = () => {
        onCloseMobileSheet();
        advance();
      };
      break;
    case 'endTurn1':
      if (!hasPendingDecision || gameState?.phase !== 'POST_ROLL') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-end-turn';
      }
      onNext = undefined;
      break;
    case 'rollTransfer':
      if (!hasPendingDecision || gameState?.phase !== 'PRE_ROLL') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-roll';
      }
      onNext = undefined;
      break;

    // CP1: Round 5 Settlement + Public Offering + Build1 + Mortgage + Build2
    case 'skipToMidgame':
      mode = 'info';
      nextLabel = tt('jumpNext');
      onNext = () => {
        onJumpToCheckpoint(
          TUTORIAL_SEED,
          TUTORIAL_MAIN_LOG.slice(0, TUTORIAL_CHECKPOINT_INDICES.round5Settlement)
        );
        advance();
      };
      break;
    case 'settlementCard':
      if (!hasPendingDecision || !gameState || gameState.round < 5 || gameState.phase !== 'PUBLIC_OFFERING') {
        mode = 'waiting';
        onNext = undefined;
      } else {
        mode = 'info';
      }
      break;
    case 'pubCheckBlocked':
      if (!hasPendingDecision || gameState?.phase !== 'PUBLIC_OFFERING') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = `my-station-${TUTORIAL_TARGETS.blockedZoneStationId}`;
      }
      onNext = undefined;
      break;
    case 'pubCheckBlockedInfo':
      mode = 'info';
      targetId = 'inspector-zone-members';
      break;
    case 'pubCheckCompletable':
      if (!hasPendingDecision || gameState?.phase !== 'PUBLIC_OFFERING') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = `my-station-${TUTORIAL_TARGETS.completableZoneStationId}`;
      }
      onNext = undefined;
      break;
    case 'pubPickMissing':
      if (!hasPendingDecision || gameState?.phase !== 'PUBLIC_OFFERING') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = `zone-member-${TUTORIAL_TARGETS.publicOfferingStationId}`;
      }
      onNext = undefined;
      break;
    case 'publicOfferingBuy':
      if (!hasPendingDecision || gameState?.phase !== 'PUBLIC_OFFERING') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-pub-buy';
      }
      onNext = undefined;
      break;
    case 'monopolyConfirm':
      mode = 'info';
      targetId = 'station-inspector';
      break;
    case 'buildFacility1':
      if (!hasPendingDecision || gameState?.phase !== 'PRE_ROLL') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'inspector-build';
      }
      onNext = undefined;
      break;
    case 'afterBuildCheck':
      mode = 'info';
      targetId = 'inspector-rent-table';
      break;
    case 'mortgageStation':
      if (!hasPendingDecision || gameState?.phase !== 'PRE_ROLL') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'inspector-mortgage';
      }
      onNext = undefined;
      break;
    case 'buildFacility2':
      if (!hasPendingDecision || gameState?.phase !== 'PRE_ROLL') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'inspector-build';
      }
      onNext = undefined;
      break;

    // CP2: Round 7 Roll -> Forced Auction (insufficient cash)
    case 'skipToAuction':
      mode = 'info';
      nextLabel = tt('jumpNext');
      onNext = () => {
        onJumpToCheckpoint(
          TUTORIAL_SEED,
          TUTORIAL_MAIN_LOG.slice(0, TUTORIAL_CHECKPOINT_INDICES.round7ForcedAuction)
        );
        advance();
      };
      break;
    case 'rollForAuction':
      if (!hasPendingDecision || gameState?.phase !== 'PRE_ROLL') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-roll';
      }
      onNext = undefined;
      break;
    case 'forcedAuctionStart':
      if (!hasPendingDecision || gameState?.phase !== 'BUY_OR_AUCTION') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-start-auction';
      }
      onNext = undefined;
      break;
    case 'forcedAuctionFinish':
      if (!hasPendingDecision || gameState?.phase !== 'AUCTION') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-fold';
      }
      onNext = undefined;
      break;

    // CP3: Round 9 Rent Payment + Rent Table
    case 'skipToRent':
      mode = 'info';
      nextLabel = tt('jumpNext');
      onNext = () => {
        onJumpToCheckpoint(
          TUTORIAL_SEED,
          TUTORIAL_MAIN_LOG.slice(0, TUTORIAL_CHECKPOINT_INDICES.round9Rent)
        );
        advance();
      };
      break;
    case 'rollForRent':
      if (!hasPendingDecision || gameState?.phase !== 'PRE_ROLL') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-roll';
      }
      onNext = undefined;
      break;
    case 'rentTableCheck':
      mode = 'info';
      targetId = 'inspector-rent-table';
      onNext = () => {
        onCloseMobileSheet();
        advance();
      };
      break;

    // CP3B: Defensive Auction (blocking rival monopoly above market price)
    case 'skipToDefAuction':
      mode = 'info';
      nextLabel = tt('jumpNext');
      onNext = () => {
        onJumpToCheckpoint(TUTORIAL_DEF_AUCTION_SEED, TUTORIAL_DEF_AUCTION_LOG);
        advance();
      };
      break;
    case 'defAuctionInspect':
      if (!hasPendingDecision || gameState?.phase !== 'AUCTION') {
        mode = 'waiting';
        onNext = undefined;
      } else {
        mode = 'info';
        targetId = 'inspector-zone-members';
        onNext = () => {
          onCloseMobileSheet();
          advance();
        };
      }
      break;
    case 'defAuctionBid':
      if (!hasPendingDecision || gameState?.phase !== 'AUCTION') {
        mode = 'waiting';
      } else {
        mode = 'action';
        targetId = 'action-bid-first';
      }
      onNext = undefined;
      break;

    // CP4: Round 19 Climax — Rival Bankruptcy & Property Transfer
    case 'skipToClimax':
      mode = 'info';
      nextLabel = tt('jumpNext');
      onNext = () => {
        onJumpToCheckpoint(
          TUTORIAL_SEED,
          TUTORIAL_MAIN_LOG.slice(0, TUTORIAL_CHECKPOINT_INDICES.round19Bankruptcy)
        );
        advance();
      };
      break;
    case 'climaxBankruptcy':
      if (!hasPendingDecision || !gameState || !gameState.players[3]?.bankrupt || gameState.activePlayerIndex !== 0) {
        mode = 'waiting';
        onNext = undefined;
      } else {
        mode = 'info';
        targetId = 'my-stations';
        onNext = () => {
          onCloseMobileSheet();
          advance();
        };
      }
      break;

    // Strategic tools & complete
    case 'valueChart':
      if (showChart) {
        mode = 'modal_info';
        title = tt('step.valueChartOpen.title');
        body = tt('step.valueChartOpen.body');
        onNext = () => {
          onCloseChart();
          advance();
        };
      } else {
        mode = 'action';
        targetId = 'topbar-chart';
        onNext = undefined;
      }
      break;
    case 'fullMap':
      if (showFullMap) {
        mode = 'modal_info';
        title = tt('step.fullMapOpen.title');
        body = tt('step.fullMapOpen.body');
        onNext = () => {
          onCloseFullMap();
          advance();
        };
      } else {
        mode = 'action';
        targetId = 'topbar-full-map';
        onNext = undefined;
      }
      break;
    case 'topbarTools':
      mode = 'info';
      targetId = 'topbar-tools';
      onNext = () => {
        markTutorialDone();
        markAllFirstTimeHintsSeen();
        advance();
      };
      break;
    case 'complete':
      mode = 'info';
      onNext = undefined;
      break;
  }

  // Never show/flicker the tutorial card while events or center dialogs are playing,
  // or while waiting for AI turns to return control to the player.
  const needsHumanDecision = stepId !== 'complete' && stepId !== 'skipToClimax';
  const effectiveMode: TutorialOverlayMode =
    screen === 'game' &&
    stepId !== 'complete' &&
    (isBusy || (needsHumanDecision && !hasPendingDecision))
      ? 'waiting'
      : mode;

  // Navigation phase: before a step explains or uses a panel, the player opens it with the real UI
  // (board tap, mobile tab, station-list row, same-zone link). Derived from UI state each render,
  // so closing a panel mid-step simply brings the opening instruction back.
  const goal = screen === 'game' ? NAV_GOALS[stepId] : undefined;
  let phase: NavPhase | null = null;
  if (goal && (effectiveMode === 'info' || effectiveMode === 'action')) {
    const fill = (key: TutorialStepKey, vars: Record<string, string>) =>
      tt(key).replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);
    const openStations: NavPhase = {
      targetId: 'm-tab-stations',
      body: fill('nav.openMyStations', { tab: t('hud.mobileMyStations') }),
    };
    const openDetails: NavPhase = {
      targetId: 'm-tab-inspector',
      body: fill('nav.openInspector', { tab: t('hud.mobileDetail') }),
    };
    if (goal.kind === 'myStations') {
      if (isMobile && mobileSheet !== 'stations') phase = openStations;
    } else if (selectedStationId === goal.stationId) {
      if (isMobile && mobileSheet !== 'inspector') phase = openDetails;
    } else {
      const id = goal.stationId;
      const station = map ? stationName(map, id) : id;
      const zoneOf = (sid: string | null) => {
        const deed = sid && map ? map.stations[sid]?.deed : undefined;
        return deed?.kind === 'street' ? deed.groupId ?? null : null;
      };
      // The same-zone list only links stations of the selected station's zone; fall back to the station list
      const via = goal.via === 'zone' && (!zoneOf(selectedStationId) || zoneOf(selectedStationId) !== zoneOf(id))
        ? 'myStations'
        : goal.via;
      if (via === 'map') {
        phase = {
          targetId: `map-station-${id}`,
          body: fill(goal.first ? 'nav.tapMapFirst' : 'nav.tapMap', { station }),
          mapStationId: id,
        };
      } else if (via === 'myStations') {
        phase = isMobile && mobileSheet !== 'stations'
          ? openStations
          : { targetId: `my-station-${id}`, body: fill('nav.pickMyStation', { station }) };
      } else {
        phase = isMobile && mobileSheet !== 'inspector'
          ? openDetails
          : {
              targetId: `zone-member-${id}`,
              body: fill(goal.first ? 'nav.pickZoneFirst' : 'nav.pickZone', { station, list: t('inspector.sameZone') }),
            };
      }
    }
  }
  const mapStationId = phase?.mapStationId ?? null;
  const needsPanels = goal !== undefined && !isMobile;

  // Desktop: the panels a step talks about must be on screen
  useEffect(() => {
    if (needsPanels) onRevealPanels();
  }, [needsPanels, stepId, onRevealPanels]);

  // Board tap: fly the camera to the station and mark it as the tap target
  useEffect(() => {
    onMapTargetChange(mapStationId);
    if (!mapStationId) return;
    onFocusCamera(mapStationId);
    return () => onMapTargetChange(null);
  }, [mapStationId, onMapTargetChange, onFocusCamera]);

  // A mobile sheet would cover the station the player has to tap
  useEffect(() => {
    if (mapStationId && isMobile && mobileSheet !== 'none') onCloseMobileSheet();
  }, [mapStationId, isMobile, mobileSheet, onCloseMobileSheet]);

  const activePlayer = gameState ? gameState.players[gameState.activePlayerIndex] : null;
  const aiRolledDouble =
    screen === 'game' &&
    effectiveMode === 'waiting' &&
    gameState !== null &&
    gameState.activePlayerIndex !== 0 &&
    (activePlayer?.doublesCount ?? 0) > 0;

  return (
    <TutorialOverlay
      stepId={stepId}
      stepIndex={stepIndex}
      totalSteps={TUTORIAL_STEPS.length}
      targetId={phase ? phase.targetId : targetId}
      mode={phase ? 'action' : effectiveMode}
      hideWaitingPill={(isShowingFeedback || isPlayingEvents) && !aiRolledDouble}
      waitingText={aiRolledDouble ? tt('waitingDouble') : undefined}
      title={title}
      body={phase ? phase.body : body}
      nextLabel={phase ? undefined : nextLabel}
      onNext={phase ? undefined : onNext}
      onExit={onExit}
      onStartClassic={onStartClassic}
    />
  );
};

export default TutorialController;
