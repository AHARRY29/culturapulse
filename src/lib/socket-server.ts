import type { Server as SocketServer } from 'socket.io';

declare global {
  // eslint-disable-next-line no-var
  var io: SocketServer | undefined;
}

/**
 * Emits an event to all clients in the social_feed room.
 * No-op when Socket.io is not running (Vercel / next dev).
 */
export function emitToFeed(event: string, data: unknown): void {
  global.io?.to('social_feed').emit(event, data);
}
