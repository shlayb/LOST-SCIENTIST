// 100% Procedural Web Audio API Horror & Sci-Fi Synthesizer (Zero external audio files)

const PELOG_FREQS = [277.18, 293.66, 329.63, 415.30, 440.00, 554.37, 587.33];

export class ProceduralAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private ambientStarted = false;
  private gamelanTimer: number | null = null;

  init(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.55;
      this.masterGain.connect(this.ctx.destination);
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
