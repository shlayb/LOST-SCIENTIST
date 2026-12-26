// Procedural Web Audio synthesizer for every effect; only the cutscene voices are recordings

const PELOG_FREQS = [277.18, 293.66, 329.63, 415.30, 440.00, 554.37, 587.33];

export class ProceduralAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private ambientStarted = false;
  private gamelanTimer: number | null = null;
  private volume = 1;
  private voiceGain: GainNode | null = null;
  private voice: AudioBufferSourceNode | null = null;

  setVolume(v: number): void {
    this.volume = v;
    this.mix(0.05);
  }

  /** Effects drop back while somebody is speaking. */
  private mix(ease: number): void {
    if (!this.ctx || !this.masterGain || !this.voiceGain) return;
    const t = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime((this.voice ? 0.24 : 0.55) * this.volume, t, ease);
    this.voiceGain.gain.setTargetAtTime(this.volume, t, 0.03);
  }

  decode(data: ArrayBuffer): Promise<AudioBuffer | null> {
    // decodeAudioData takes the buffer away, so hand it a copy
    return this.ctx ? this.ctx.decodeAudioData(data.slice(0)).catch(() => null) : Promise.resolve(null);
  }

  playLine(buffer: AudioBuffer): void {
    this.stopLine();
    if (!this.ctx || !this.voiceGain) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(this.voiceGain);
    src.onended = () => {
      if (this.voice !== src) return;
      this.voice = null;
      this.mix(0.4);
    };
    this.voice = src;
    this.mix(0.08);
    src.start();
  }

  stopLine(): void {
    const src = this.voice;
    if (!src) return;
    this.voice = null;
    src.stop();
    this.mix(0.3);
  }

  /** Pitched sweep with a fast attack. */
  private tone(from: number, to: number, dur: number, gain: number, type: OscillatorType = 'sine', delay = 0): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.masterGain);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  /** Filtered noise burst. */
  private hiss(freq: number, dur: number, gain: number, type: BiquadFilterType = 'bandpass', delay = 0): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime + delay;
    const s = this.ctx.createBufferSource();
    s.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f);
    f.connect(g);
    g.connect(this.masterGain);
    s.start(t, Math.random());
    s.stop(t + dur);
  }

  playJump(): void {
    this.hiss(700, 0.14, 0.22);
  }
  playLand(hard: boolean): void {
    this.tone(hard ? 95 : 120, 45, 0.16, hard ? 0.5 : 0.28);
    this.hiss(420, 0.12, hard ? 0.5 : 0.26, 'lowpass');
  }
  playPickup(): void {
    this.tone(520, 540, 0.09, 0.16, 'triangle');
    this.tone(780, 800, 0.14, 0.16, 'triangle', 0.07);
  }
  playSwap(): void {
    this.hiss(1900, 0.07, 0.12);
  }
  playThrow(): void {
    this.hiss(1100, 0.2, 0.3);
  }
  playDrink(): void {
    for (let i = 0; i < 3; i++) this.tone(190 + i * 12, 330, 0.09, 0.22, 'sine', 0.22 + i * 0.19);
  }
  playApply(): void {
    this.hiss(2400, 0.16, 0.16, 'bandpass', 0.15);
    this.hiss(1700, 0.18, 0.16, 'bandpass', 0.42);
  }
  playHit(): void {
    this.tone(240, 60, 0.2, 0.5, 'square');
    this.hiss(900, 0.14, 0.5);
  }
  playBang(): void {
    for (let i = 0; i < 9; i++) {
      this.hiss(1600 + Math.random() * 900, 0.09, 0.75, 'highpass', i * 0.075 + Math.random() * 0.04);
      this.tone(150, 50, 0.08, 0.4, 'square', i * 0.075);
    }
  }
  playIgnite(): void {
    this.hiss(3200, 1.3, 0.3, 'highpass');
  }
  playBlink(): void {
    this.tone(260, 1500, 0.17, 0.24, 'sawtooth');
    this.hiss(2600, 0.22, 0.25);
  }
  playRewind(): void {
    for (let i = 0; i < 6; i++) this.tone(900 - i * 110, 1300 - i * 110, 0.08, 0.17, 'triangle', i * 0.06);
  }
  playShield(): void {
    this.tone(130, 330, 0.5, 0.3, 'triangle');
    this.tone(196, 495, 0.5, 0.2, 'triangle', 0.05);
  }
  playCloak(): void {
    this.tone(700, 160, 0.6, 0.18);
    this.hiss(800, 0.7, 0.22);
  }
  /** Each tracking skill has its own short signature. */
  playTrack(id: string): void {
    const seq: Record<string, [number[], OscillatorType]> = {
      track_quantum: [[330, 495, 660, 990], 'sine'],
      track_circuit: [[220, 220, 440, 880], 'square'],
      track_scent: [[660, 587, 784, 698], 'triangle'],
      track_archive: [[415, 554, 440, 587], 'triangle'],
      track_tactical: [[1200, 1200, 1600], 'square']
    };
    const [notes, type] = seq[id] ?? seq.track_quantum;
    notes.forEach((f, i) => this.tone(f, f * 1.01, 0.22, type === 'square' ? 0.07 : 0.18, type, i * 0.09));
  }
  playVoice(pitch: number, hollow: boolean): void {
    const f = pitch * (0.9 + Math.random() * 0.25);
    this.tone(f, f * 0.94, 0.07, 0.075, hollow ? 'square' : 'triangle');
    this.tone(f * 2.02, f * 1.9, 0.05, 0.022, 'sine');
  }
  playRumble(): void {
    this.tone(62, 28, 2.2, 0.6);
    this.hiss(120, 2.4, 0.9, 'lowpass');
  }
  playExplosion(): void {
    this.tone(120, 24, 1.3, 0.8, 'triangle');
    this.hiss(500, 1.5, 0.9, 'lowpass');
    this.hiss(1800, 0.4, 0.4);
  }
  playAlarm(): void {
    for (let i = 0; i < 4; i++) {
      this.tone(620, 600, 0.32, 0.16, 'square', i * 0.8);
      this.tone(470, 460, 0.32, 0.16, 'square', i * 0.8 + 0.38);
    }
  }
  playSurge(): void {
    this.tone(70, 420, 2.6, 0.32, 'sawtooth');
    this.tone(105, 640, 2.6, 0.18, 'triangle');
    this.hiss(900, 2.4, 0.3);
  }
  /** One bar of the gamelan puzzle: a struck bronze key. */
  playGong(note: number): void {
    const f = [277.18, 293.66, 329.63, 415.3, 440][note % 5];
    this.tone(f, f * 0.995, 1.5, 0.34);
    this.tone(f * 2.76, f * 2.74, 0.7, 0.1);
    this.tone(f * 5.4, f * 5.36, 0.3, 0.05);
  }
  playZap(): void {
    this.tone(1900, 180, 0.11, 0.2, 'sawtooth');
    this.hiss(3000, 0.1, 0.3, 'highpass');
  }

  init(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.55 * this.volume;
      this.masterGain.connect(this.ctx.destination);
      this.voiceGain = this.ctx.createGain();
      this.voiceGain.gain.value = this.volume;
      this.voiceGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(2.0);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.ambientStarted && this.ctx && this.masterGain) {
      this.startAmbientSoundscape();
    }
  }

  private createNoiseBuffer(seconds: number): AudioBuffer {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 0.5528;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.22;
    }
    return buf;
  }

  private startAmbientSoundscape(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    this.ambientStarted = true;

    // Continuous volcanic ash wind low rumble
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.noiseBuffer;
    windSrc.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 185;
    filter.Q.value = 1.8;

    const windGain = this.ctx.createGain();
    windGain.gain.value = 0.18;

    windSrc.connect(filter);
    filter.connect(windGain);
    windGain.connect(this.masterGain);
    windSrc.start();

    // Periodic eerie distorted Javanese Pelog Gamelan echoes through fog
    const scheduleNextGamelan = () => {
      const delayMs = 6500 + Math.random() * 8500;
      this.gamelanTimer = window.setTimeout(() => {
        this.playEerieGamelanPhrase();
        scheduleNextGamelan();
      }, delayMs);
    };
    scheduleNextGamelan();
  }

  playEerieGamelanPhrase(): void {
    if (!this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const noteCount = 2 + Math.floor(Math.random() * 3);

    // Feedback delay echo
    const delay = this.ctx.createDelay(1.0);
    delay.delayTime.value = 0.42;
    const fb = this.ctx.createGain();
    fb.gain.value = 0.36;
    const outGain = this.ctx.createGain();
    outGain.gain.value = 0.11;

    delay.connect(fb);
    fb.connect(delay);
    delay.connect(outGain);
    outGain.connect(this.masterGain);

    for (let i = 0; i < noteCount; i++) {
      const t = now + i * (0.55 + Math.random() * 0.4);
      const baseFreq = PELOG_FREQS[Math.floor(Math.random() * PELOG_FREQS.length)] * (Math.random() < 0.3 ? 0.5 : 1.0);
      // Slight quantum detune
      const detuned = baseFreq * (1 + (Math.random() - 0.5) * 0.018);

      const carrier = this.ctx.createOscillator();
      const mod = this.ctx.createOscillator();
      const modGain = this.ctx.createGain();
      const env = this.ctx.createGain();

      carrier.type = 'sine';
      carrier.frequency.setValueAtTime(detuned, t);
      carrier.frequency.linearRampToValueAtTime(detuned * 0.991, t + 2.4);

      // Metallic bronze overtone ratio (bonang/kenong)
      mod.type = 'triangle';
      mod.frequency.setValueAtTime(detuned * 2.41, t);
      modGain.gain.setValueAtTime(detuned * 1.3, t);
      modGain.gain.exponentialRampToValueAtTime(1.0, t + 0.45);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.55, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0008, t + 2.5);

      mod.connect(modGain);
      modGain.connect(carrier.frequency);
      carrier.connect(env);
      env.connect(outGain);
      env.connect(delay);

      carrier.start(t);
      mod.start(t);
      carrier.stop(t + 2.55);
      mod.stop(t + 2.55);
    }
  }

  playFootstep(surface: 'concrete' | 'dirt' | 'metal' = 'concrete', loud = false): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = surface === 'metal' ? 1350 : surface === 'dirt' ? 380 : 720;
    filter.Q.value = surface === 'metal' ? 4.2 : 1.6;

    const env = this.ctx.createGain();
    const peak = loud ? 0.28 : 0.12;
    env.gain.setValueAtTime(peak, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    src.start(now, Math.random() * 1.2, 0.09);
  }

  playFlashlight(on: boolean): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(on ? 1500 : 1900, now);
    osc.frequency.setValueAtTime(on ? 2100 : 1100, now + 0.018);
    env.gain.setValueAtTime(0.12, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  playScannerPulse(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1650, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.65);
    env.gain.setValueAtTime(0.24, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.7);
  }

  playEmpBlast(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.55);
    env.gain.setValueAtTime(0.38, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  playBioSpray(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1800;
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.22, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    src.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    src.start(now, 0, 0.52);
  }

  playWelderSpark(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(880, now + 0.18);
    env.gain.setValueAtTime(0.18, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  playStalkerFreezeThud(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(85, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.28);
    env.gain.setValueAtTime(0.45, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  playSirenShriek(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const o1 = this.ctx.createOscillator();
    const o2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    o1.type = 'sawtooth';
    o2.type = 'sawtooth';
    o1.frequency.setValueAtTime(540, now);
    o1.frequency.linearRampToValueAtTime(1180, now + 0.35);
    o1.frequency.linearRampToValueAtTime(430, now + 1.0);

    o2.frequency.setValueAtTime(559, now);
    o2.frequency.linearRampToValueAtTime(1215, now + 0.35);
    o2.frequency.linearRampToValueAtTime(412, now + 1.0);

    filter.type = 'bandpass';
    filter.frequency.value = 950;
    filter.Q.value = 5.0;

    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.32, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

    o1.connect(filter);
    o2.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    o1.start(now);
    o2.start(now);
    o1.stop(now + 1.08);
    o2.stop(now + 1.08);
  }

  playChronoStormHorn(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.linearRampToValueAtTime(165, now + 2.2);
    osc.frequency.linearRampToValueAtTime(80, now + 3.6);
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.34, now + 0.5);
    env.gain.exponentialRampToValueAtTime(0.001, now + 3.7);
    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 3.75);
  }

  playDamageHit(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.35);
    env.gain.setValueAtTime(0.45, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  playPuzzleSuccess(): void {
    if (!this.ctx || !this.masterGain) return;
    const notes = [440, 554.37, 659.25, 880];
    const now = this.ctx.currentTime;
    notes.forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      const env = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      env.gain.setValueAtTime(0.18, now + idx * 0.08);
      env.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
      osc.connect(env);
      env.connect(this.masterGain!);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.26);
    });
  }

  playPingBeep(isWarning = false): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isWarning ? 520 : 1180, now);
    osc.frequency.setValueAtTime(isWarning ? 390 : 1480, now + 0.07);
    env.gain.setValueAtTime(0.16, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }
}
