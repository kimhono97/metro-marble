import { PlayerAction, PlayerPort, PlayerView } from '../../core';

export interface PendingHumanDecision {
  view: PlayerView;
  legalActions: PlayerAction[];
  submit: (action: PlayerAction) => void;
}

/**
 * Hexagonal Inbound Adapter for a local human player in the browser UI.
 * Bridges async GameSession.requestAction() to React UI state.
 */
export class HumanUiAdapter implements PlayerPort {
  readonly id: string;
  readonly name: string;
  readonly kind = 'human' as const;
  private onDecision: (decision: PendingHumanDecision | null) => void;
  private pendingReject: (() => void) | null = null;

  constructor(
    id: string,
    name: string,
    onDecision: (decision: PendingHumanDecision | null) => void
  ) {
    this.id = id;
    this.name = name;
    this.onDecision = onDecision;
  }

  requestAction(view: PlayerView, legalActions: PlayerAction[]): Promise<PlayerAction> {
    return new Promise<PlayerAction>((resolve, reject) => {
      this.pendingReject = () => reject(new Error('Session cancelled'));
      this.onDecision({
        view,
        legalActions,
        submit: (action: PlayerAction) => {
          this.pendingReject = null;
          this.onDecision(null);
          resolve(action);
        },
      });
    });
  }

  cancel(): void {
    this.onDecision(null);
    if (this.pendingReject) {
      this.pendingReject();
      this.pendingReject = null;
    }
  }
}
