export interface SocketLike {
  send(data: string): void;
  readyState: number;
}

const OPEN_READY_STATE = 1;

export class RealtimeHub {
  private readonly channels = new Map<string, Set<SocketLike>>();

  subscribe(channelId: string, socket: SocketLike): () => void {
    let clients = this.channels.get(channelId);
    if (!clients) {
      clients = new Set();
      this.channels.set(channelId, clients);
    }
    clients.add(socket);

    return () => {
      const current = this.channels.get(channelId);
      if (!current) {
        return;
      }
      current.delete(socket);
      if (current.size === 0) {
        this.channels.delete(channelId);
      }
    };
  }

  broadcast(channelId: string, payload: unknown): number {
    const clients = this.channels.get(channelId);
    if (!clients || clients.size === 0) {
      return 0;
    }
    const serialized = JSON.stringify(payload);
    let delivered = 0;
    for (const client of clients) {
      if (client.readyState === OPEN_READY_STATE) {
        client.send(serialized);
        delivered += 1;
      }
    }
    return delivered;
  }
}
