/**
 * VeroAI Voice Client
 *
 * Re-exports LiveKit client types and utilities for WebRTC functionality.
 * Use this for programmatic room control and low-level track management.
 *
 * @example
 * ```typescript
 * import { Room, Track, RoomEvent } from '@veroai/voice/client';
 *
 * const room = new Room();
 * room.on(RoomEvent.TrackSubscribed, (track) => {
 *   if (track.kind === Track.Kind.Video) {
 *     // Handle video track
 *   }
 * });
 * await room.connect(wsUrl, token);
 * ```
 *
 * @packageDocumentation
 */

// Re-export all from livekit-client
export * from 'livekit-client';
