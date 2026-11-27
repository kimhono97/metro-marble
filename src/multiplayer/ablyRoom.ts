/**
 * Ably adapter for the room transport port (P-006). Reached only through a dynamic `import()`
 * (`loadAblyRoomModule()` in App.tsx) so the Ably SDK stays out of the first load.
 */
import Ably from 'ably';
import type { PresenceData } from './protocol';
import { roomChannelName } from './protocol';
import type { PresenceAction, PresenceMember, RoomTransport } from './transport';

export { OnlineRoom } from './onlineRoom';

export function createAblyRealtime(clientId: string): Ably.Realtime {
  return new Ably.Realtime({
    authUrl: `/api/ably-token?clientId=${encodeURIComponent(clientId)}`,
    clientId,
  });
}

export class AblyTransport implements RoomTransport {
  readonly clientId: string;
  private readonly ably: Ably.Realtime;
  private readonly channel: Ably.RealtimeChannel;
  private closed = false;

  constructor(roomId: string, clientId: string) {
    this.clientId = clientId;
    this.ably = createAblyRealtime(clientId);
    this.channel = this.ably.channels.get(roomChannelName(roomId));
  }

  async connect(presence: PresenceData): Promise<void> {
    await this.channel.attach();
    await this.channel.presence.enter(presence);
  }

  async publish(name: string, data: unknown): Promise<void> {
    if (this.closed) return;
    await this.channel.publish(name, data);
  }

  subscribe(name: string, handler: (data: unknown, fromClientId: string | undefined) => void): void {
    void this.channel.subscribe(name, (message) => handler(message.data, message.clientId));
  }

  onPresence(handler: (action: PresenceAction, member: PresenceMember) => void): void {
    void this.channel.presence.subscribe((member) => {
      const action = member.action as string;
      if (action === 'enter' || action === 'present' || action === 'update' || action === 'leave') {
        handler(action, { clientId: member.clientId, data: member.data as PresenceData | undefined });
      }
    });
  }

  async updatePresence(presence: PresenceData): Promise<void> {
    if (this.closed) return;
    await this.channel.presence.update(presence);
  }

  async presenceMembers(): Promise<PresenceMember[]> {
    const members = await this.channel.presence.get();
    return members.map((m) => ({ clientId: m.clientId, data: m.data as PresenceData | undefined }));
  }

  onStatus(handler: (status: string) => void): void {
    this.ably.connection.on((change) => handler(change.current));
  }

  onReattached(handler: (resumed: boolean) => void): void {
    let attachedOnce = false;
    this.channel.on('attached', (change) => {
      if (attachedOnce) handler(change.resumed);
      attachedOnce = true;
    });
  }

  async close(): Promise<void> {
    if (this.closed) return;
    this.closed = true;
    try {
      await this.channel.presence.leave();
      this.channel.unsubscribe();
      this.ably.close();
    } catch {
      // ignore teardown errors
    }
  }
}
