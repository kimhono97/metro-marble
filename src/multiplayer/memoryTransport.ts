/**
 * In-memory room bus implementing RoomTransport for tests (P-006). Messages are delivered
 * asynchronously and in order, echoed to the sender like Ably, and a client can be dropped
 * abruptly (its presence `leave` reaches the others after `presenceLeaveDelayMs`).
 */
import type { PresenceData } from './protocol';
import type { PresenceAction, PresenceMember, RoomTransport } from './transport';

type Handler = (data: unknown, from: string | undefined) => void;
type PresenceHandler = (action: PresenceAction, member: PresenceMember) => void;

export class InMemoryRoomBus {
  private readonly transports = new Set<InMemoryTransport>();
  readonly presence = new Map<string, PresenceData>();
  /** Every published message, for assertions */
  readonly log: Array<{ from: string; name: string; data: unknown }> = [];

  constructor(readonly presenceLeaveDelayMs = 5) {}

  createTransport(clientId: string): InMemoryTransport {
    const t = new InMemoryTransport(clientId, this);
    this.transports.add(t);
    return t;
  }

  /** @internal */ attach(t: InMemoryTransport, data: PresenceData): void {
    const existed = this.presence.has(t.clientId);
    this.presence.set(t.clientId, data);
    this.broadcastPresence(existed ? 'update' : 'enter', { clientId: t.clientId, data });
  }

  /** @internal */ publish(from: InMemoryTransport, name: string, data: unknown): void {
    const copy = structuredClone(data);
    this.log.push({ from: from.clientId, name, data: copy });
    for (const t of this.transports) {
      if (t.live) setTimeout(() => t.deliver(name, structuredClone(copy), from.clientId), 0);
    }
  }

  /** @internal */ leave(t: InMemoryTransport, delayMs: number): void {
    if (!this.presence.has(t.clientId)) return;
    const data = this.presence.get(t.clientId);
    const go = () => {
      this.presence.delete(t.clientId);
      this.broadcastPresence('leave', { clientId: t.clientId, data });
    };
    if (delayMs > 0) setTimeout(go, delayMs);
    else go();
  }

  /** @internal */ broadcastPresence(action: PresenceAction, member: PresenceMember): void {
    for (const t of this.transports) {
      if (t.live && t.attached) setTimeout(() => t.deliverPresence(action, member), 0);
    }
  }

  /**
   * Simulate a network partition: the client keeps running but nothing reaches it or leaves it,
   * and the others see its presence leave. `heal` reconnects it (presence re-entered as before).
   */
  isolate(clientId: string): void {
    for (const t of this.transports) {
      if (t.clientId === clientId && t.live) {
        t.isolatedPresence = this.presence.get(clientId);
        t.live = false;
        this.leave(t, this.presenceLeaveDelayMs);
      }
    }
  }

  heal(clientId: string): void {
    for (const t of this.transports) {
      if (t.clientId === clientId && t.isolatedPresence) {
        t.live = true;
        this.attach(t, t.isolatedPresence);
        t.isolatedPresence = undefined;
      }
    }
  }

  /** Simulate a closed tab or lost network: the client stops sending and receiving at once */
  drop(clientId: string): void {
    for (const t of this.transports) {
      if (t.clientId === clientId && t.live) {
        t.live = false;
        this.leave(t, this.presenceLeaveDelayMs);
      }
    }
  }
}

export class InMemoryTransport implements RoomTransport {
  live = true;
  attached = false;
  /** @internal presence to restore when an isolated client heals */
  isolatedPresence: PresenceData | undefined;
  private readonly handlers = new Map<string, Handler[]>();
  private readonly presenceHandlers: PresenceHandler[] = [];

  constructor(
    readonly clientId: string,
    private readonly bus: InMemoryRoomBus
  ) {}

  async connect(presence: PresenceData): Promise<void> {
    this.attached = true;
    // Like Ably, a new member first sees who is already present
    for (const [clientId, data] of this.bus.presence) {
      setTimeout(() => this.deliverPresence('present', { clientId, data }), 0);
    }
    this.bus.attach(this, presence);
  }

  async publish(name: string, data: unknown): Promise<void> {
    if (!this.live) return;
    this.bus.publish(this, name, data);
  }

  subscribe(name: string, handler: Handler): void {
    const list = this.handlers.get(name) ?? [];
    list.push(handler);
    this.handlers.set(name, list);
  }

  onPresence(handler: PresenceHandler): void {
    this.presenceHandlers.push(handler);
  }

  async updatePresence(presence: PresenceData): Promise<void> {
    if (!this.live) return;
    this.bus.attach(this, presence);
  }

  async presenceMembers(): Promise<PresenceMember[]> {
    return [...this.bus.presence].map(([clientId, data]) => ({ clientId, data }));
  }

  onStatus(): void {}

  onReattached(): void {}

  async close(): Promise<void> {
    if (!this.live) return;
    this.live = false;
    this.bus.leave(this, 0);
  }

  /** @internal */ deliver(name: string, data: unknown, from: string): void {
    if (!this.live) return;
    for (const h of this.handlers.get(name) ?? []) h(data, from);
  }

  /** @internal */ deliverPresence(action: PresenceAction, member: PresenceMember): void {
    if (!this.live) return;
    for (const h of this.presenceHandlers) h(action, member);
  }
}
