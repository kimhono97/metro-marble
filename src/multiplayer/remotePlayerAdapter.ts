import { PlayerAction, PlayerPort, PlayerView } from '../core';
import { DecisionRequestMsg, PlayerActionMsg } from './protocol';

/**
 * Hexagonal Inbound Adapter for a remote player (another browser or external LLM agent)
 * connected over Ably Realtime. The core GameSession is completely unaware this is remote.
 */
export class RemotePlayerAdapter implements PlayerPort {
  readonly id: string;
  readonly name: string;
  readonly kind = 'remote' as const;
  private readonly seatIndex: number;
  private readonly targetClientId: string;
  private readonly sendDecisionRequest: (msg: DecisionRequestMsg) => Promise<void>;

  private pendingReqId: string | null = null;
  /** The request still waiting for an answer, kept so it can be sent again after a reconnect */
  private pendingMsg: DecisionRequestMsg | null = null;
  private pendingResolve: ((action: PlayerAction) => void) | null = null;
  private pendingReject: ((err: Error) => void) | null = null;

  constructor(params: {
    id: string;
    name: string;
    seatIndex: number;
    targetClientId: string;
    sendDecisionRequest: (msg: DecisionRequestMsg) => Promise<void>;
  }) {
    this.id = params.id;
    this.name = params.name;
    this.seatIndex = params.seatIndex;
    this.targetClientId = params.targetClientId;
    this.sendDecisionRequest = params.sendDecisionRequest;
  }

  requestAction(view: PlayerView, legalActions: PlayerAction[]): Promise<PlayerAction> {
    const reqId = `req-${this.seatIndex}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    this.pendingReqId = reqId;
    const msg: DecisionRequestMsg = {
      reqId,
      seatIndex: this.seatIndex,
      targetClientId: this.targetClientId,
      view,
      legalActions,
    };
    this.pendingMsg = msg;

    return new Promise<PlayerAction>((resolve, reject) => {
      this.pendingResolve = resolve;
      this.pendingReject = reject;

      void this.sendDecisionRequest(msg).catch((err) => {
        this.clearPending();
        reject(err instanceof Error ? err : new Error(String(err)));
      });
    });
  }

  handleIncomingAction(msg: PlayerActionMsg): boolean {
    if (!this.pendingResolve || !this.pendingReqId) return false;
    if (msg.reqId !== this.pendingReqId) return false;
    if (msg.seatIndex !== this.seatIndex) return false;
    if (msg.clientId !== this.targetClientId) return false;

    const resolve = this.pendingResolve;
    this.clearPending();
    resolve(msg.action);
    return true;
  }

  /** Whether a decision request is waiting for this seat's answer */
  get isPending(): boolean {
    return this.pendingMsg !== null;
  }

  /** Send the waiting request again with the same reqId (after the player reconnects) */
  resend(): void {
    if (this.pendingMsg) void this.sendDecisionRequest(this.pendingMsg).catch(() => {});
  }

  /** Stop waiting without rejecting: a late answer to the old reqId is then ignored */
  abandon(): void {
    this.clearPending();
  }

  cancel(): void {
    const reject = this.pendingReject;
    this.clearPending();
    if (reject) reject(new Error('Remote session cancelled'));
  }

  private clearPending(): void {
    this.pendingReqId = null;
    this.pendingMsg = null;
    this.pendingResolve = null;
    this.pendingReject = null;
  }
}
