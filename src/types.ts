/**
 * VeroAI Voice SDK Types
 *
 * Typed interfaces for voice webhook payloads and verb responses.
 * These abstract the underlying Jambonz protocol.
 */

// ============================================================================
// WEBHOOK PAYLOAD TYPES
// ============================================================================

/**
 * Incoming call webhook payload
 */
export interface IncomingCallPayload {
  /** Unique call identifier */
  callId: string;
  /** Caller's phone number (E.164 format) */
  from: string;
  /** Called phone number (E.164 format) */
  to: string;
  /** Caller ID name if available */
  callerName?: string;
  /** Call direction */
  direction: 'inbound' | 'outbound';
  /** Channel ID this call is associated with */
  channelId: string;
  /** Tenant ID */
  tenantId: string;
}

/**
 * Call status update payload
 */
export interface CallStatusPayload {
  callId: string;
  status: 'initiated' | 'ringing' | 'answered' | 'completed' | 'failed' | 'busy' | 'no-answer';
  duration?: number;
  sipStatus?: number;
  sipReason?: string;
  recordingUrl?: string;
}

/**
 * Gather (user input) result payload
 */
export interface GatherResultPayload {
  callId: string;
  /** DTMF digits entered */
  digits?: string;
  /** Speech transcription */
  speech?: {
    text: string;
    confidence: number;
    language?: string;
  };
  /** Why gather ended */
  reason: 'dtmf' | 'speech' | 'timeout' | 'error';
}

/**
 * Transcription event payload
 */
export interface TranscriptionPayload {
  callId: string;
  transcript: string;
  confidence: number;
  isFinal: boolean;
  language?: string;
  channel: 'caller' | 'agent' | 'both';
}

// ============================================================================
// SYNTHESIZER (TTS) TYPES
// ============================================================================

export type TtsVendor = 'google' | 'aws' | 'azure' | 'elevenlabs' | 'deepgram' | 'wellsaid';

export interface Synthesizer {
  /** TTS vendor */
  vendor: TtsVendor;
  /** Voice name/ID */
  voice?: string;
  /** Language code (e.g., 'en-US') */
  language?: string;
}

// ============================================================================
// RECOGNIZER (STT) TYPES
// ============================================================================

export type SttVendor = 'google' | 'aws' | 'azure' | 'deepgram' | 'assembly';

export interface Recognizer {
  /** STT vendor */
  vendor: SttVendor;
  /** Language code (e.g., 'en-US') */
  language?: string;
  /** Hints for better recognition */
  hints?: string[];
  /** Enable profanity filter */
  profanityFilter?: boolean;
}

// ============================================================================
// VERB OPTION TYPES
// ============================================================================

export interface SayOptions {
  /** Text to speak */
  text: string;
  /** TTS configuration */
  synthesizer?: Synthesizer;
  /** Number of times to repeat */
  loop?: number;
}

export interface PlayOptions {
  /** URL of audio file to play */
  url: string;
  /** Number of times to loop */
  loop?: number;
  /** Timeout in seconds */
  timeoutSecs?: number;
  /** Webhook to call when complete */
  actionHook?: string;
}

export interface GatherOptions {
  /** Webhook to call with result */
  actionHook?: string;
  /** Input types to accept */
  input?: ('dtmf' | 'speech')[];
  /** Number of DTMF digits to collect */
  numDigits?: number;
  /** Timeout in seconds */
  timeout?: number;
  /** DTMF key to finish gathering */
  finishOnKey?: string;
  /** Prompt to play while gathering */
  say?: SayOptions;
  /** Audio to play while gathering */
  play?: PlayOptions;
  /** STT configuration */
  recognizer?: Recognizer;
  /** Allow input to interrupt prompt */
  bargein?: boolean;
}

export interface DialTarget {
  type: 'phone' | 'sip' | 'user';
  /** Phone number (E.164) for type: 'phone' */
  number?: string;
  /** SIP URI for type: 'sip' */
  sipUri?: string;
  /** User ID for type: 'user' */
  userId?: string;
}

export interface DialOptions {
  /** Target(s) to dial */
  target: DialTarget[];
  /** Caller ID to display */
  callerId?: string;
  /** Ring timeout in seconds */
  timeout?: number;
  /** Maximum call duration in seconds */
  timeLimit?: number;
  /** Webhook for dial events */
  actionHook?: string;
  /** Answer when bridge connects */
  answerOnBridge?: boolean;
  /** Audio/URL to play while dialing */
  dialMusic?: string | { url: string };
  /** SIP headers to include */
  headers?: Record<string, string>;
}

export interface ConferenceOptions {
  /** Conference room name */
  name: string;
  /** Play beep on join/leave */
  beep?: boolean;
  /** Join muted */
  joinMuted?: boolean;
  /** Start muted */
  startMuted?: boolean;
  /** End conference when this participant leaves */
  endOnExit?: boolean;
  /** Maximum participants */
  maxParticipants?: number;
  /** Webhook for conference events */
  statusHook?: string;
  /** Music to play while waiting */
  waitMusic?: string;
}

export interface RecordOptions {
  /** Recording action */
  action: 'start' | 'stop' | 'pause' | 'resume';
  /** Webhook to receive recording URL */
  recordingStatusHook?: string;
  /** Record in stereo (separate channels) */
  stereo?: boolean;
}

export interface TranscribeOptions {
  /** Enable transcription */
  enable: boolean;
  /** Webhook to receive transcriptions */
  transcriptionHook?: string;
  /** Which channel to transcribe */
  channel?: 'caller' | 'agent' | 'both';
  /** STT configuration */
  recognizer?: Recognizer;
}

export interface PauseOptions {
  /** Duration in seconds */
  length: number;
}

export interface HangupOptions {
  /** SIP headers to include */
  headers?: Record<string, string>;
}

export interface RedirectOptions {
  /** Webhook URL to redirect to */
  actionHook: string;
}

export interface DtmfOptions {
  /** DTMF digits to send */
  dtmf: string;
  /** Duration of each tone in ms */
  duration?: number;
}

// ============================================================================
// INTERNAL VERB TYPES (maps to Jambonz JSON)
// ============================================================================

export interface Verb {
  verb: string;
  [key: string]: unknown;
}
