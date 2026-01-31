/**
 * VeroAI Voice SDK
 *
 * Build voice applications with webhooks and real-time call control.
 *
 * @example
 * ```typescript
 * import { VoiceResponse, parseIncomingCall } from '@veroai/voice';
 *
 * export async function POST(req: Request) {
 *   const body = await req.json();
 *   const call = parseIncomingCall(body);
 *
 *   const response = new VoiceResponse()
 *     .say({ text: `Hello! You called from ${call.from}` })
 *     .gather({
 *       input: ['dtmf'],
 *       numDigits: 1,
 *       say: { text: 'Press 1 for sales, 2 for support.' },
 *       actionHook: '/api/voice/menu'
 *     })
 *     .say({ text: 'We didn\'t receive any input. Goodbye!' })
 *     .hangup();
 *
 *   return Response.json(response.toJSON());
 * }
 * ```
 *
 * @packageDocumentation
 */

// Response builder
export { VoiceResponse } from './webhook-response.js';

// Webhook parsers
export {
  parseIncomingCall,
  parseCallStatus,
  parseGatherResult,
  parseTranscription,
  verifySignature,
  verifySignatureAsync,
} from './webhook.js';

// Types
export type {
  // Webhook payloads
  IncomingCallPayload,
  CallStatusPayload,
  GatherResultPayload,
  TranscriptionPayload,
  // TTS/STT
  TtsVendor,
  Synthesizer,
  SttVendor,
  Recognizer,
  // Verb options
  SayOptions,
  PlayOptions,
  GatherOptions,
  DialOptions,
  DialTarget,
  ConferenceOptions,
  RecordOptions,
  TranscribeOptions,
  PauseOptions,
  HangupOptions,
  RedirectOptions,
  DtmfOptions,
  // Internal
  Verb,
} from './types.js';

// WebRTC Types
export type {
  // Room types
  WebRTCRoom,
  CreateRoomOptions,
  JoinRoomOptions,
  JoinRoomResponse,
  // Participant types
  ParticipantState,
  WebRTCParticipant,
  // Track types
  TrackSource,
  TrackKind,
  WebRTCTrack,
  // Recording/Egress types
  RecordingStatus,
  RecordingOutputType,
  WebRTCRecording,
  RecordingFile,
  RecordingStream,
  StartRecordingOptions,
  StartParticipantRecordingOptions,
  // Ingress types
  IngressInputType,
  IngressState,
  WebRTCIngress,
  CreateIngressOptions,
  // SIP types
  SIPTransport,
  SIPTrunk,
  SIPDispatchRule,
  SIPParticipant,
  CreateSIPTrunkOptions,
  CreateSIPDispatchRuleOptions,
  CreateSIPCallOptions,
  // Agent dispatch types
  AgentDispatchState,
  AgentDispatch,
  CreateAgentDispatchOptions,
  // Webhook event types
  WebRTCWebhookEventType,
  WebRTCWebhookEvent,
  RoomStartedEvent,
  RoomFinishedEvent,
  ParticipantJoinedEvent,
  ParticipantLeftEvent,
  TrackPublishedEvent,
  EgressStartedEvent,
  EgressEndedEvent,
  SIPDTMFReceivedEvent,
} from './webrtc-types.js';
