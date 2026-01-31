/**
 * VeroAI Voice Webhook Response Builder
 *
 * Fluent API for building voice call responses.
 * Abstracts Jambonz verbs into a clean, typed interface.
 *
 * @example
 * ```typescript
 * import { VoiceResponse } from '@veroai/voice';
 *
 * export function handleCall(payload: IncomingCallPayload) {
 *   return new VoiceResponse()
 *     .say({ text: 'Welcome to Acme Corp!' })
 *     .gather({
 *       input: ['dtmf', 'speech'],
 *       numDigits: 1,
 *       timeout: 5,
 *       say: { text: 'Press 1 for sales, or 2 for support.' },
 *       actionHook: '/api/voice/menu'
 *     })
 *     .toJSON();
 * }
 * ```
 */

import type {
  Verb,
  SayOptions,
  PlayOptions,
  GatherOptions,
  DialOptions,
  ConferenceOptions,
  RecordOptions,
  TranscribeOptions,
  PauseOptions,
  HangupOptions,
  RedirectOptions,
  DtmfOptions,
  Synthesizer,
  Recognizer,
} from './types.js';

/**
 * Builder for voice webhook responses
 */
export class VoiceResponse {
  private verbs: Verb[] = [];

  /**
   * Speak text using text-to-speech
   */
  say(options: SayOptions | string): this {
    const opts = typeof options === 'string' ? { text: options } : options;

    const verb: Verb = {
      verb: 'say',
      text: opts.text,
    };

    if (opts.synthesizer) {
      verb.synthesizer = this.buildSynthesizer(opts.synthesizer);
    }
    if (opts.loop !== undefined) {
      verb.loop = opts.loop;
    }

    this.verbs.push(verb);
    return this;
  }

  /**
   * Play an audio file
   */
  play(options: PlayOptions | string): this {
    const opts = typeof options === 'string' ? { url: options } : options;

    const verb: Verb = {
      verb: 'play',
      url: opts.url,
    };

    if (opts.loop !== undefined) verb.loop = opts.loop;
    if (opts.timeoutSecs !== undefined) verb.timeoutSecs = opts.timeoutSecs;
    if (opts.actionHook) verb.actionHook = opts.actionHook;

    this.verbs.push(verb);
    return this;
  }

  /**
   * Gather user input (DTMF digits or speech)
   */
  gather(options: GatherOptions): this {
    const verb: Verb = {
      verb: 'gather',
    };

    if (options.actionHook) verb.actionHook = options.actionHook;
    if (options.input) verb.input = options.input;
    if (options.numDigits !== undefined) verb.numDigits = options.numDigits;
    if (options.timeout !== undefined) verb.timeout = options.timeout;
    if (options.finishOnKey) verb.finishOnKey = options.finishOnKey;
    if (options.bargein !== undefined) verb.bargein = options.bargein;

    if (options.say) {
      verb.say = {
        text: options.say.text,
        ...(options.say.synthesizer && {
          synthesizer: this.buildSynthesizer(options.say.synthesizer),
        }),
      };
    }

    if (options.play) {
      verb.play = { url: options.play.url };
    }

    if (options.recognizer) {
      verb.recognizer = this.buildRecognizer(options.recognizer);
    }

    this.verbs.push(verb);
    return this;
  }

  /**
   * Dial one or more targets (phone numbers, SIP URIs, or users)
   */
  dial(options: DialOptions): this {
    const verb: Verb = {
      verb: 'dial',
      target: options.target.map((t) => {
        if (t.type === 'phone') {
          return { type: 'phone', number: t.number };
        } else if (t.type === 'sip') {
          return { type: 'sip', sipUri: t.sipUri };
        } else {
          return { type: 'user', name: t.userId };
        }
      }),
    };

    if (options.callerId) verb.callerId = options.callerId;
    if (options.timeout !== undefined) verb.timeout = options.timeout;
    if (options.timeLimit !== undefined) verb.timeLimit = options.timeLimit;
    if (options.actionHook) verb.actionHook = options.actionHook;
    if (options.answerOnBridge !== undefined) verb.answerOnBridge = options.answerOnBridge;
    if (options.headers) verb.headers = options.headers;

    if (options.dialMusic) {
      verb.dialMusic =
        typeof options.dialMusic === 'string' ? options.dialMusic : options.dialMusic.url;
    }

    this.verbs.push(verb);
    return this;
  }

  /**
   * Connect to a conference room
   */
  conference(options: ConferenceOptions): this {
    const verb: Verb = {
      verb: 'conference',
      name: options.name,
    };

    if (options.beep !== undefined) verb.beep = options.beep;
    if (options.joinMuted !== undefined) verb.joinMuted = options.joinMuted;
    if (options.startMuted !== undefined) verb.startMuted = options.startMuted;
    if (options.endOnExit !== undefined) verb.endOnExit = options.endOnExit;
    if (options.maxParticipants !== undefined) verb.maxParticipants = options.maxParticipants;
    if (options.statusHook) verb.statusHook = options.statusHook;
    if (options.waitMusic) verb.waitHook = options.waitMusic;

    this.verbs.push(verb);
    return this;
  }

  /**
   * Control call recording
   */
  record(options: RecordOptions): this {
    const actionMap: Record<string, string> = {
      start: 'startCallRecording',
      stop: 'stopCallRecording',
      pause: 'pauseCallRecording',
      resume: 'resumeCallRecording',
    };

    const verb: Verb = {
      verb: 'record',
      action: actionMap[options.action],
    };

    if (options.recordingStatusHook) verb.recordingStatusHook = options.recordingStatusHook;
    if (options.stereo !== undefined) verb.stereo = options.stereo;

    this.verbs.push(verb);
    return this;
  }

  /**
   * Enable or disable real-time transcription
   */
  transcribe(options: TranscribeOptions): this {
    const verb: Verb = {
      verb: 'transcribe',
      transcribe: options.enable,
    };

    if (options.transcriptionHook) verb.transcriptionHook = options.transcriptionHook;

    if (options.recognizer) {
      verb.recognizer = this.buildRecognizer(options.recognizer);
    }

    this.verbs.push(verb);
    return this;
  }

  /**
   * Pause execution for a duration
   */
  pause(options: PauseOptions | number): this {
    const length = typeof options === 'number' ? options : options.length;

    this.verbs.push({
      verb: 'pause',
      length,
    });

    return this;
  }

  /**
   * Send DTMF tones
   */
  dtmf(options: DtmfOptions | string): this {
    const opts = typeof options === 'string' ? { dtmf: options } : options;

    const verb: Verb = {
      verb: 'dtmf',
      dtmf: opts.dtmf,
    };

    if (opts.duration !== undefined) verb.duration = opts.duration;

    this.verbs.push(verb);
    return this;
  }

  /**
   * Redirect to another webhook
   */
  redirect(options: RedirectOptions | string): this {
    const actionHook = typeof options === 'string' ? options : options.actionHook;

    this.verbs.push({
      verb: 'redirect',
      actionHook,
    });

    return this;
  }

  /**
   * End the call
   */
  hangup(options?: HangupOptions): this {
    const verb: Verb = { verb: 'hangup' };

    if (options?.headers) {
      verb.headers = options.headers;
    }

    this.verbs.push(verb);
    return this;
  }

  /**
   * Get the number of verbs in the response
   */
  get length(): number {
    return this.verbs.length;
  }

  /**
   * Convert to JSON array (for HTTP response)
   */
  toJSON(): Verb[] {
    return this.verbs;
  }

  /**
   * Convert to JSON string
   */
  toString(): string {
    return JSON.stringify(this.verbs);
  }

  // ============================================================================
  // PRIVATE HELPERS
  // ============================================================================

  private buildSynthesizer(synth: Synthesizer): Record<string, unknown> {
    return {
      vendor: synth.vendor,
      ...(synth.voice && { voice: synth.voice }),
      ...(synth.language && { language: synth.language }),
    };
  }

  private buildRecognizer(rec: Recognizer): Record<string, unknown> {
    return {
      vendor: rec.vendor,
      ...(rec.language && { language: rec.language }),
      ...(rec.hints && { hints: rec.hints }),
      ...(rec.profanityFilter !== undefined && { profanityFilter: rec.profanityFilter }),
    };
  }
}
