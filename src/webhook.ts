/**
 * Webhook Utilities
 *
 * Helpers for parsing and validating incoming voice webhooks.
 */

import type {
  IncomingCallPayload,
  CallStatusPayload,
  GatherResultPayload,
  TranscriptionPayload,
} from './types.js';

/**
 * Parse an incoming call webhook payload
 */
export function parseIncomingCall(body: Record<string, unknown>): IncomingCallPayload {
  return {
    callId: (body.call_sid as string) || (body.callId as string) || '',
    from: (body.from as string) || '',
    to: (body.to as string) || '',
    callerName: body.caller_name as string | undefined,
    direction: (body.direction as 'inbound' | 'outbound') || 'inbound',
    channelId: (body.channel_id as string) || (body.channelId as string) || '',
    tenantId: (body.tenant_id as string) || (body.tenantId as string) || '',
  };
}

/**
 * Parse a call status webhook payload
 */
export function parseCallStatus(body: Record<string, unknown>): CallStatusPayload {
  return {
    callId: (body.call_sid as string) || (body.callId as string) || '',
    status: body.call_status as CallStatusPayload['status'],
    duration: body.duration as number | undefined,
    sipStatus: body.sip_status as number | undefined,
    sipReason: body.sip_reason as string | undefined,
    recordingUrl: body.recording_url as string | undefined,
  };
}

/**
 * Parse a gather result webhook payload
 */
export function parseGatherResult(body: Record<string, unknown>): GatherResultPayload {
  const speech = body.speech as Record<string, unknown> | undefined;

  return {
    callId: (body.call_sid as string) || (body.callId as string) || '',
    digits: body.digits as string | undefined,
    speech: speech
      ? {
          text: speech.text as string,
          confidence: (speech.confidence as number) || 0,
          language: speech.language as string | undefined,
        }
      : undefined,
    reason: (body.reason as GatherResultPayload['reason']) || 'timeout',
  };
}

/**
 * Parse a transcription webhook payload
 */
export function parseTranscription(body: Record<string, unknown>): TranscriptionPayload {
  return {
    callId: (body.call_sid as string) || (body.callId as string) || '',
    transcript: (body.transcript as string) || '',
    confidence: (body.confidence as number) || 0,
    isFinal: (body.is_final as boolean) || false,
    language: body.language as string | undefined,
    channel: (body.channel as TranscriptionPayload['channel']) || 'caller',
  };
}

/**
 * Webhook signature verification (HMAC-SHA256)
 */
export function verifySignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  // Note: In production, use crypto.timingSafeEqual to prevent timing attacks
  const crypto = globalThis.crypto || require('crypto');

  if ('subtle' in crypto) {
    // Web Crypto API (browser/edge runtime)
    // This is async, so we provide a sync alternative below
    console.warn('verifySignature: Use verifySignatureAsync for Web Crypto API');
    return false;
  }

  // Node.js crypto
  const hmac = (crypto as typeof import('crypto')).createHmac('sha256', secret);
  hmac.update(payload);
  const expected = hmac.digest('hex');

  return expected === signature;
}

/**
 * Async webhook signature verification (for edge runtimes)
 */
export async function verifySignatureAsync(
  payload: string,
  signature: string,
  secret: string
): Promise<boolean> {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(secret);
  const data = encoder.encode(payload);

  const key = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const sig = await crypto.subtle.sign('HMAC', key, data);
  const expected = Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  return expected === signature;
}
