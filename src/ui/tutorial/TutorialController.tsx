import React, { useEffect } from 'react';
import { GameState, ReplayActionEntry } from '../../core';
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
  onPrepareSetup: () => void;
  onFocusInspector: (stationId: string) => void;
  onFocusMyStations: () => void;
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
  onPrepareSetup,
  onFocusInspector,
  onFocusMyStations,
  onSelectStation,
  onCloseMobileSheet,
  onJumpToCheckpoint,
  onCloseChart,
  onCloseFullMap,
  onExit,
  onStartClassic,
}) => {
  const { locale } = useI18n();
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
    if (stepId === 'pubCheckBlocked' && selectedStationId === TUTORIAL_TARGETS.blockedZoneStationId) {
      onFocusInspector(TUTORIAL_TARGETS.blockedZoneStationId);
      advance();
      return;
    }
    if (stepId === 'pubCheckCompletable' && selectedStationId === TUTORIAL_TARGETS.completableZoneStationId) {
      onFocusInspector(TUTORIAL_TARGETS.completableZoneStationId);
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
      onFocusInspector(TUTORIAL_TARGETS.build1StationId);
      advance();
      return;
    }

    // Round 5: Build #1 -> Mortgage -> Build #2
    if (
      stepId === 'buildFacility1' &&
      (gameState.cells[TUTORIAL_TARGETS.build1StationId]?.level ?? 0) >= 1
    ) {
      onFocusInspector(TUTORIAL_TARGETS.build1StationId);
      advance();
      return;
    }
    if (
      stepId === 'mortgageStation' &&
      gameState.cells[TUTORIAL_TARGETS.mortgageStationId]?.mortgaged === true
    ) {
      onFocusInspector(TUTORIAL_TARGETS.build2StationId);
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
      onFocusInspector(TUTORIAL_TARGETS.rentStationId);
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
    onPrepareSetup,
    onFocusInspector,
    onSelectStation,
    onCloseMobileSheet,
  ]);

  const isBusy = isShowingFeedback || isPlayingEvents;

  // Keep expected panels/stations open on steps that spotlight specific HUD pieces
  useEffect(() => {
    if (screen !== 'game' || isBusy) return;
    if (stepId === 'pubCheckBlocked' || stepId === 'pubCheckCompletable') {
      onFocusMyStations();
    } else if (stepId === 'pubCheckBlockedInfo') {
      onFocusInspector(TUTORIAL_TARGETS.blockedZoneStationId);
    } else if (stepId === 'pubPickMissing') {
      onFocusInspector(TUTORIAL_TARGETS.completableZoneStationId);
    } else if (stepId === 'publicOfferingBuy') {
      onCloseMobileSheet();
      onSelectStation(TUTORIAL_TARGETS.publicOfferingStationId);
    } else if (stepId === 'buildFacility1') {
      onFocusInspector(TUTORIAL_TARGETS.build1StationId);
    } else if (stepId === 'mortgageStation') {
      onFocusInspector(TUTORIAL_TARGETS.mortgageStationId);
    } else if (stepId === 'buildFacility2') {
      onFocusInspector(TUTORIAL_TARGETS.build2StationId);
    } else if (stepId === 'defAuctionInspect' && gameState?.phase === 'AUCTION') {
      onFocusInspector(TUTORIAL_TARGETS.defAuctionStationId);
    } else if (stepId === 'climaxBankruptcy' && gameState?.players[3]?.bankrupt) {
      onFocusMyStations();
    }
  }, [stepId, screen, isBusy, gameState?.phase, gameState?.players, onFocusMyStations, onFocusInspector, onSelectStation, onCloseMobileSheet]);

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
        onFocusInspector(TUTORIAL_TARGETS.turn1BuyStationId);
        advance();
      };
      break;
    case 'inspectStation':
      mode = 'info';
      targetId = 'station-inspector';
      onNext = () => {
        onFocusInspector(TUTORIAL_TARGETS.hubStationId);
        advance();
      };
      break;
    case 'inspectHub':
      mode = 'info';
      targetId = 'station-inspector';
      onNext = () => {
        onFocusMyStations();
        advance();
      };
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
        onNext = () => {
          onFocusMyStations();
          advance();
        };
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
      onNext = () => {
        onFocusMyStations();
        advance();
      };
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
      onNext = () => {
        onFocusInspector(TUTORIAL_TARGETS.mortgageStationId);
        advance();
      };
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
      targetId={targetId}
      mode={effectiveMode}
      hideWaitingPill={(isShowingFeedback || isPlayingEvents) && !aiRolledDouble}
      waitingText={aiRolledDouble ? tt('waitingDouble') : undefined}
      title={title}
      body={body}
      nextLabel={nextLabel}
      onNext={onNext}
      onExit={onExit}
      onStartClassic={onStartClassic}
    />
  );
};

export default TutorialController;
