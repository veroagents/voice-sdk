/**
 * VeroAI Voice React Components
 *
 * Re-exports LiveKit React components for WebRTC video/audio functionality.
 * This abstraction allows VeroAI to maintain a consistent API while using
 * LiveKit's battle-tested React components under the hood.
 *
 * @example
 * ```tsx
 * import {
 *   LiveKitRoom,
 *   VideoTrack,
 *   AudioTrack,
 *   useParticipants,
 *   useLocalParticipant,
 * } from '@veroai/voice/react';
 *
 * function VideoCall({ token, wsUrl }: { token: string; wsUrl: string }) {
 *   return (
 *     <LiveKitRoom token={token} serverUrl={wsUrl} connect={true}>
 *       <MyVideoUI />
 *     </LiveKitRoom>
 *   );
 * }
 * ```
 *
 * @packageDocumentation
 */

// Re-export all components from @livekit/components-react
export * from '@livekit/components-react';
