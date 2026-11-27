import { PlayerAction, PlayerPort, PlayerView } from '../core';
import { RemotePlayerAdapter } from './remotePlayerAdapter';

/**
 * A remote seat that a stand-in AI plays while its player is away (P-006).
 *
 * - Player already disconnected when their decision comes up → the stand-in decides at once.
 * - Player drops while a decision is waiting → after `graceMs` without a reconnect the stand-in
 *   decides; a late answer to the abandoned request is ignored.
 * - Player reconnects while a decision is waiting → the request is sent to them again.
 * The core session never knows: this is just another PlayerPort.
 */
export class DelegatingPort implements PlayerPort {
  readonly id: string;
  readonly name: string;
  readonly kind = 'remote' as const;
  private delegated = false;
  private pending: {
    view: PlayerView;
    legalActions: PlayerAction[];
    settle: (action: PlayerAction | Error) => void;
    timer: ReturnType<typeof setTimeout> | null;
  } | null = null;

  constructor(
    readonly remote: RemotePlayerAdapter,
    private readonly opts: {
      standIn: () => PlayerPort;
      isConnected: () => boolean;
      graceMs: number;
      onDelegationChange: (delegated: boolean) => void;
    }
  ) {
    this.id = remote.id;
    this.name = remote.name;
  }

  get isDelegated(): boolean {
    return this.delegated;
  }

  requestAction(view: PlayerView, legalActions: PlayerAction[]): Promise<PlayerAction> {
    if (!this.opts.isConnected()) {
      this.setDelegated(true);
      return this.opts.standIn().requestAction(view, legalActions);
    }
    this.setDelegated(false);
    return new Promise<PlayerAction>((resolve, reject) => {
      let done = false;
      const settle = (result: PlayerAction | Error) => {
        if (done) return;
        done = true;
        if (this.pending?.timer) clearTimeout(this.pending.timer);
        this.pending = null;
        if (result instanceof Error) reject(result);
        else resolve(result);
      };
      this.pending = { view, legalActions, settle, timer: null };
      this.remote.requestAction(view, legalActions).then(settle, (err) =>
        settle(err instanceof Error ? err : new Error(String(err)))
      );
    });
  }

  /** The seat's player went away: start the grace period for a waiting decision */
  notifyDisconnected(): void {
    const p = this.pending;
    if (!p || p.timer) return;
    p.timer = setTimeout(() => {
      if (this.pending !== p || this.opts.isConnected()) return;
      this.remote.abandon();
      this.setDelegated(true);
      this.opts
        .standIn()
        .requestAction(p.view, p.legalActions)
        .then(p.settle, (err) => p.settle(err instanceof Error ? err : new Error(String(err))));
    }, this.opts.graceMs);
  }

  /** The seat's player is back: hand them the waiting decision, or the next one */
  notifyReconnected(): void {
    const p = this.pending;
    if (p?.timer) {
      clearTimeout(p.timer);
      p.timer = null;
    }
    if (p && this.remote.isPending) this.remote.resend();
    if (!p) this.setDelegated(false);
  }

  /** Re-send a waiting request (the player asked for a resync) */
  resend(): void {
    if (this.remote.isPending) this.remote.resend();
  }

  cancel(): void {
    if (this.pending?.timer) clearTimeout(this.pending.timer);
    this.pending = null;
    this.remote.cancel();
  }

  private setDelegated(on: boolean): void {
    if (this.delegated === on) return;
    this.delegated = on;
    this.opts.onDelegationChange(on);
  }
}
