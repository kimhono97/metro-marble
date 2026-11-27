import { applyAction, createGame, createPlayerView, getLegalActions } from './engine';
import { ReplayActionEntry, getTimeoutDefaultAction } from './replay';
import { getActiveDeciderIndex } from './rules';
import {
  CityMapSpec,
  DomainEvent,
  GameState,
  PlayerAction,
  PlayerInit,
  PlayerPort,
  PresentationPort,
  RuleOptions,
} from './types';

export interface SessionConfig {
  map: CityMapSpec;
  players: PlayerInit[];
  ports: PlayerPort[];
  seed: number;
  rules?: Partial<RuleOptions>;
  presentation?: PresentationPort;
  /** Optional per-decision timeout in seconds (0 or undefined = unlimited) */
  turnTimeoutSec?: number;
  onTimeout?: (playerIndex: number, fallback: PlayerAction) => void;
  /**
   * Continue an existing game instead of starting at move 0 (P-006 host handover).
   * `actions`: the moves played so far — replayed silently to rebuild the state.
   * `state`: optional state to continue from when the move list may be incomplete; when given
   * it is trusted as the current state and `actions` only seeds the replay log.
   */
  resume?: { actions: ReplayActionEntry[]; state?: GameState };
}

/**
 * Hexagonal Application Orchestrator.
 * Connects pure GameState/Engine with any combination of PlayerPort adapters
 * (Human UI, Local AI, Remote WebSocket/Ably, LLM Agent) and PresentationPort.
 */
export class GameSession {
  readonly map: CityMapSpec;
  readonly ports: PlayerPort[];
  readonly turnTimeoutSec: number;
  private presentation?: PresentationPort;
  private onTimeout?: (playerIndex: number, fallback: PlayerAction) => void;
  private state: GameState;
  private actionLog: ReplayActionEntry[] = [];
  private aborted = false;

  constructor(config: SessionConfig) {
    if (config.players.length !== config.ports.length) {
      throw new Error('players and ports must have the same length');
    }
    this.map = config.map;
    this.ports = config.ports;
    this.turnTimeoutSec = config.turnTimeoutSec ?? 0;
    this.presentation = config.presentation;
    this.onTimeout = config.onTimeout;

    const { state, events } = createGame(config.map, config.players, config.seed, config.rules);
    this.state = state;
    if (config.resume) {
      this.actionLog = config.resume.actions.map((e) => ({ ...e }));
      this.state = config.resume.state ?? replayActions(state, config.resume.actions, config.map);
      return;
    }
    if (this.presentation) {
      void this.presentation.onEvents(events, this.state);
    }
  }

  getState(): GameState {
    return this.state;
  }

  getActionLog(): ReplayActionEntry[] {
    return [...this.actionLog];
  }

  abort(): void {
    this.aborted = true;
  }

  async step(): Promise<DomainEvent[]> {
    if (this.aborted || this.state.phase === 'GAME_OVER') return [];

    const deciderIndex = getActiveDeciderIndex(this.state);
    const port = this.ports[deciderIndex];
    const legalActions = getLegalActions(this.state, this.map);
    if (legalActions.length === 0) return [];

    const view = createPlayerView(this.state, deciderIndex);
    let chosenAction: PlayerAction;

    if (this.turnTimeoutSec > 0 && port.kind !== 'ai') {
      const timeoutMs = this.turnTimeoutSec * 1000;
      let timer: ReturnType<typeof setTimeout> | null = null;
      const timeoutPromise = new Promise<PlayerAction>((resolve) => {
        timer = setTimeout(() => {
          const fallback = getTimeoutDefaultAction(this.state, legalActions, this.map);
          this.onTimeout?.(deciderIndex, fallback);
          resolve(fallback);
        }, timeoutMs);
      });
      try {
        chosenAction = await Promise.race([port.requestAction(view, legalActions), timeoutPromise]);
      } finally {
        if (timer) clearTimeout(timer);
      }
    } else {
      chosenAction = await port.requestAction(view, legalActions);
    }

    if (this.aborted) return [];

    this.actionLog.push({ p: deciderIndex, a: chosenAction });
    const { state: nextState, events } = applyAction(this.state, chosenAction, this.map);
    this.state = nextState;

    if (this.presentation && events.length > 0) {
      await this.presentation.onEvents(events, this.state);
    }
    return events;
  }

  async runToEnd(maxSteps = 5000): Promise<GameState> {
    let steps = 0;
    while (!this.aborted && this.state.phase !== 'GAME_OVER' && steps < maxSteps) {
      await this.step();
      steps += 1;
    }
    return this.state;
  }
}

/** Apply recorded moves to a freshly created game (no presentation, no ports) */
export function replayActions(initial: GameState, actions: ReplayActionEntry[], map: CityMapSpec): GameState {
  let state = initial;
  for (const entry of actions) {
    state = applyAction(state, entry.a, map).state;
  }
  return state;
}

/**
 * Stable fingerprint of a game state (FNV-1a over its JSON). Two clients running the same build on
 * the same moves get the same fingerprint, which lets a new host check the state it rebuilt.
 */
export function stateFingerprint(state: GameState): string {
  const json = JSON.stringify(state);
  let h = 0x811c9dc5;
  for (let i = 0; i < json.length; i++) {
    h ^= json.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0') + ':' + json.length.toString(16);
}
