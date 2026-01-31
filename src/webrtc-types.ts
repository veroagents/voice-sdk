/**
 * VeroAI Voice SDK - WebRTC Types
 *
 * Types for WebRTC room management, recording, and real-time communication.
 * These types are used when working with VeroAI's WebRTC endpoints.
 */

// ============================================================================
// ROOM TYPES
// ============================================================================

/**
 * WebRTC room information
 */
export interface WebRTCRoom {
  /** Unique room identifier */
  id: string;
  /** Room name (unique within tenant) */
  name: string;
  /** Display name for the room */
  displayName?: string;
  /** Associated voice channel ID */
  channelId?: string;
  /** WebSocket URL for connecting */
  wsUrl: string;
  /** Access token for joining */
  token?: string;
  /** Number of current participants */
  numParticipants: number;
  /** Maximum allowed participants */
  maxParticipants: number;
  /** Seconds before empty room is deleted */
  emptyTimeout: number;
  /** Whether recording is active */
  activeRecording: boolean;
  /** Room metadata (JSON) */
  metadata?: Record<string, unknown>;
  /** Creation timestamp */
  createdAt: string;
}

/**
 * Options for creating a WebRTC room
 */
export interface CreateRoomOptions {
  /** Room name (must be unique within tenant) */
  name: string;
  /** Associated voice channel ID */
  channelId?: string;
  /** Seconds before empty room is deleted (60-3600, default: 300) */
  emptyTimeout?: number;
  /** Maximum participants (2-100, default: 10) */
  maxParticipants?: number;
  /** Custom metadata */
  metadata?: Record<string, unknown>;
}

/**
 * Options for joining a WebRTC room
 */
export interface JoinRoomOptions {
  /** Display name for the participant */
  participantName: string;
  /** Can publish audio/video (default: true) */
  canPublish?: boolean;
  /** Can subscribe to others (default: true) */
  canSubscribe?: boolean;
  /** Custom participant metadata */
  metadata?: Record<string, unknown>;
}

/**
 * Response when joining a room
 */
export interface JoinRoomResponse {
  /** Room name */
  roomName: string;
  /** WebSocket URL for connecting */
  wsUrl: string;
  /** Access token for authentication */
  token: string;
  /** Participant information */
  participant: {
    identity: string;
    name: string;
    canPublish: boolean;
    canSubscribe: boolean;
  };
}

// ============================================================================
// PARTICIPANT TYPES
// ============================================================================

/**
 * Participant connection state
 */
export type ParticipantState = 'joining' | 'joined' | 'active' | 'disconnected';

/**
 * WebRTC participant information
 */
export interface WebRTCParticipant {
  /** Unique participant session ID */
  sid: string;
  /** Participant identity (unique in room) */
  identity: string;
  /** Display name */
  name: string;
  /** Connection state */
  state: ParticipantState;
  /** Custom metadata (JSON) */
  metadata?: Record<string, unknown>;
  /** When participant joined */
  joinedAt: string;
  /** Whether participant is publishing tracks */
  isPublisher: boolean;
  /** Participant permissions */
  permissions?: {
    canPublish: boolean;
    canSubscribe: boolean;
    canPublishData: boolean;
  };
}

// ============================================================================
// TRACK TYPES
// ============================================================================

/**
 * Track source type
 */
export type TrackSource =
  | 'camera'
  | 'microphone'
  | 'screen_share'
  | 'screen_share_audio';

/**
 * Track kind
 */
export type TrackKind = 'audio' | 'video';

/**
 * Published track information
 */
export interface WebRTCTrack {
  /** Unique track session ID */
  sid: string;
  /** Track name */
  name: string;
  /** Track kind (audio/video) */
  kind: TrackKind;
  /** Track source */
  source: TrackSource;
  /** Whether track is muted */
  muted: boolean;
  /** Video dimensions (if video track) */
  dimensions?: {
    width: number;
    height: number;
  };
  /** Whether simulcast is enabled */
  simulcast: boolean;
}

// ============================================================================
// RECORDING/EGRESS TYPES
// ============================================================================

/**
 * Recording status
 */
export type RecordingStatus =
  | 'starting'
  | 'active'
  | 'ending'
  | 'complete'
  | 'failed'
  | 'aborted';

/**
 * Recording output type
 */
export type RecordingOutputType = 'file' | 'stream' | 'segments';

/**
 * Recording/egress information
 */
export interface WebRTCRecording {
  /** Unique recording ID */
  egressId: string;
  /** Room being recorded */
  roomName: string;
  /** Recording status */
  status: RecordingStatus;
  /** When recording started */
  startedAt: string;
  /** When recording ended */
  endedAt?: string;
  /** Error message (if failed) */
  error?: string;
  /** Output files */
  files?: RecordingFile[];
  /** Output streams */
  streams?: RecordingStream[];
}

/**
 * Recording output file
 */
export interface RecordingFile {
  /** File name */
  filename: string;
  /** File size in bytes */
  size: number;
  /** Duration in seconds */
  duration: number;
  /** Download URL or storage location */
  location: string;
}

/**
 * Recording output stream
 */
export interface RecordingStream {
  /** Stream URL */
  url: string;
  /** Stream status */
  status: 'active' | 'finished' | 'failed';
  /** Duration in seconds */
  duration: number;
  /** Error message (if failed) */
  error?: string;
}

/**
 * Options for starting a room recording
 */
export interface StartRecordingOptions {
  /** Layout template (grid, speaker, single-speaker) */
  layout?: 'grid' | 'speaker' | 'single-speaker';
  /** Audio only (no video) */
  audioOnly?: boolean;
  /** Video only (no audio) */
  videoOnly?: boolean;
  /** Output to file */
  file?: {
    /** File path template (supports {room_name}, {time}) */
    filepath: string;
  };
  /** Output to stream (RTMP) */
  stream?: {
    /** Stream URLs */
    urls: string[];
  };
  /** Encoding preset */
  preset?: '720p_30' | '720p_60' | '1080p_30' | '1080p_60';
}

/**
 * Options for starting a participant recording
 */
export interface StartParticipantRecordingOptions {
  /** Participant identity to record */
  participantIdentity: string;
  /** Output to file */
  file?: {
    filepath: string;
  };
}

// ============================================================================
// INGRESS TYPES (Streaming Input)
// ============================================================================

/**
 * Ingress input type
 */
export type IngressInputType = 'rtmp' | 'whip' | 'url';

/**
 * Ingress state
 */
export type IngressState =
  | 'inactive'
  | 'buffering'
  | 'publishing'
  | 'error'
  | 'complete';

/**
 * Ingress endpoint information
 */
export interface WebRTCIngress {
  /** Unique ingress ID */
  ingressId: string;
  /** Ingress name */
  name: string;
  /** Stream key for authentication */
  streamKey: string;
  /** Ingress URL to connect to */
  url: string;
  /** Input type */
  inputType: IngressInputType;
  /** Target room */
  roomName: string;
  /** Participant identity in room */
  participantIdentity: string;
  /** Participant display name */
  participantName: string;
  /** Current state */
  state: IngressState;
}

/**
 * Options for creating an ingress endpoint
 */
export interface CreateIngressOptions {
  /** Input type */
  inputType: IngressInputType;
  /** Target room name */
  roomName: string;
  /** Participant identity in room */
  participantIdentity: string;
  /** Participant display name */
  participantName?: string;
  /** Ingress name */
  name?: string;
  /** URL for url input type */
  url?: string;
}

// ============================================================================
// SIP TYPES
// ============================================================================

/**
 * SIP transport protocol
 */
export type SIPTransport = 'auto' | 'udp' | 'tcp' | 'tls';

/**
 * SIP trunk information
 */
export interface SIPTrunk {
  /** Unique trunk ID */
  sipTrunkId: string;
  /** Trunk name */
  name: string;
  /** SIP server address */
  address?: string;
  /** Inbound phone numbers (E.164) */
  numbers: string[];
  /** Outbound caller ID */
  outboundNumber?: string;
  /** Transport protocol */
  transport: SIPTransport;
  /** Custom metadata */
  metadata?: string;
}

/**
 * SIP dispatch rule for routing inbound calls
 */
export interface SIPDispatchRule {
  /** Unique rule ID */
  sipDispatchRuleId: string;
  /** Rule name */
  name: string;
  /** Associated trunk IDs */
  trunkIds: string[];
  /** Phone numbers this rule matches */
  inboundNumbers: string[];
  /** Hide caller phone number from room */
  hidePhoneNumber: boolean;
  /** Custom metadata */
  metadata?: string;
}

/**
 * SIP call participant
 */
export interface SIPParticipant {
  /** Participant ID */
  participantId: string;
  /** Participant identity in room */
  participantIdentity: string;
  /** Room name */
  roomName: string;
  /** SIP call ID */
  sipCallId?: string;
}

/**
 * Options for creating a SIP trunk
 */
export interface CreateSIPTrunkOptions {
  /** Trunk name */
  name?: string;
  /** SIP server address (host:port) */
  address?: string;
  /** Inbound phone numbers (E.164) */
  numbers?: string[];
  /** Outbound caller ID */
  outboundNumber?: string;
  /** Transport protocol */
  transport?: SIPTransport;
  /** Authentication username */
  authUsername?: string;
  /** Authentication password */
  authPassword?: string;
  /** Custom metadata */
  metadata?: string;
}

/**
 * Options for creating a SIP dispatch rule
 */
export interface CreateSIPDispatchRuleOptions {
  /** Rule name */
  name?: string;
  /** Associated trunk IDs */
  trunkIds?: string[];
  /** Phone numbers to match */
  inboundNumbers?: string[];
  /** Hide caller phone number */
  hidePhoneNumber?: boolean;
  /** Custom metadata */
  metadata?: string;
  /** Direct dispatch to specific room */
  directRoom?: {
    roomName: string;
    pin?: string;
  };
  /** Individual dispatch (create room per call) */
  individualRoom?: {
    roomPrefix: string;
    pin?: string;
  };
}

/**
 * Options for making an outbound SIP call
 */
export interface CreateSIPCallOptions {
  /** Trunk ID to use */
  sipTrunkId: string;
  /** Number to dial (E.164) */
  sipCallTo: string;
  /** Room to connect call to */
  roomName: string;
  /** Participant identity in room */
  participantIdentity?: string;
  /** Participant display name */
  participantName?: string;
  /** DTMF to play after connect */
  dtmf?: string;
  /** Play dial tone */
  playDialtone?: boolean;
  /** Ringing timeout in seconds */
  ringingTimeout?: number;
  /** Max call duration in seconds */
  maxCallDuration?: number;
}

// ============================================================================
// AGENT DISPATCH TYPES
// ============================================================================

/**
 * Agent dispatch state
 */
export type AgentDispatchState = 'pending' | 'running' | 'complete' | 'failed';

/**
 * Agent dispatch information
 */
export interface AgentDispatch {
  /** Unique dispatch ID */
  dispatchId: string;
  /** Target room */
  roomName: string;
  /** Agent name */
  agentName: string;
  /** Custom metadata */
  metadata?: string;
  /** Dispatch state */
  state: AgentDispatchState;
}

/**
 * Options for dispatching an agent
 */
export interface CreateAgentDispatchOptions {
  /** Agent name to dispatch */
  agentName: string;
  /** Target room */
  roomName: string;
  /** Custom metadata */
  metadata?: string;
}

// ============================================================================
// WEBHOOK EVENT TYPES
// ============================================================================

/**
 * WebRTC webhook event types
 */
export type WebRTCWebhookEventType =
  | 'room_started'
  | 'room_finished'
  | 'participant_joined'
  | 'participant_left'
  | 'track_published'
  | 'track_unpublished'
  | 'egress_started'
  | 'egress_updated'
  | 'egress_ended'
  | 'ingress_started'
  | 'ingress_ended'
  | 'sip_dtmf_received'
  | 'sip_participant_joined'
  | 'sip_participant_left';

/**
 * Base webhook event
 */
export interface WebRTCWebhookEvent {
  /** Event type */
  event: WebRTCWebhookEventType;
  /** Timestamp */
  createdAt: number;
  /** Room information (if applicable) */
  room?: WebRTCRoom;
  /** Participant information (if applicable) */
  participant?: WebRTCParticipant;
  /** Track information (if applicable) */
  track?: WebRTCTrack;
  /** Egress information (if applicable) */
  egressInfo?: WebRTCRecording;
  /** Ingress information (if applicable) */
  ingressInfo?: WebRTCIngress;
}

/**
 * Room started webhook event
 */
export interface RoomStartedEvent extends WebRTCWebhookEvent {
  event: 'room_started';
  room: WebRTCRoom;
}

/**
 * Room finished webhook event
 */
export interface RoomFinishedEvent extends WebRTCWebhookEvent {
  event: 'room_finished';
  room: WebRTCRoom;
}

/**
 * Participant joined webhook event
 */
export interface ParticipantJoinedEvent extends WebRTCWebhookEvent {
  event: 'participant_joined';
  room: WebRTCRoom;
  participant: WebRTCParticipant;
}

/**
 * Participant left webhook event
 */
export interface ParticipantLeftEvent extends WebRTCWebhookEvent {
  event: 'participant_left';
  room: WebRTCRoom;
  participant: WebRTCParticipant;
}

/**
 * Track published webhook event
 */
export interface TrackPublishedEvent extends WebRTCWebhookEvent {
  event: 'track_published';
  room: WebRTCRoom;
  participant: WebRTCParticipant;
  track: WebRTCTrack;
}

/**
 * Egress started webhook event
 */
export interface EgressStartedEvent extends WebRTCWebhookEvent {
  event: 'egress_started';
  egressInfo: WebRTCRecording;
}

/**
 * Egress ended webhook event
 */
export interface EgressEndedEvent extends WebRTCWebhookEvent {
  event: 'egress_ended';
  egressInfo: WebRTCRecording;
}

/**
 * SIP DTMF received webhook event
 */
export interface SIPDTMFReceivedEvent extends WebRTCWebhookEvent {
  event: 'sip_dtmf_received';
  room: WebRTCRoom;
  participant: WebRTCParticipant;
  /** DTMF digit received */
  digit: string;
}