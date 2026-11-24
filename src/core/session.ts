import { applyAction, createGame, createPlayerView, getLegalActions } from './engine';
import { getActiveDeciderIndex } from './rules';
import {
  CityMapSpec,
  DomainEvent,
  GameState,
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
}

/**
 * Hexagonal Application Orchestrator.
 * Connects pure GameState/Engine with any combination of PlayerPort adapters
 * (Human UI, Local AI, Remote WebSocket, LLM Agent) and PresentationPort.
 */
export class GameSession {
  readonly map: CityMapSpec;
  readonly ports: PlayerPort[];
  private presentation?: PresentationPort;
  private state: GameState;
  private aborted = false;

  constructor(config: SessionConfig) {
    if (config.players.length !== config.ports.length) {
      throw new Error('players and ports must have the same length');
    }
    this.map = config.map;
    this.ports = config.ports;
    this.presentation = config.presentation;

    const { state, events } = createGame(config.map, config.players, config.seed, config.rules);
    this.state = state;
    if (this.presentation) {
      void this.presentation.onEvents(events, this.state);
    }
  }

  getState(): GameState {
    return this.state;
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
    const chosenAction = await port.requestAction(view, legalActions);
    if (this.aborted) return [];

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
