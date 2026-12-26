export class InputManager {
  readonly keys = new Set<string>();
  private justPressed = new Set<string>();
  yaw = 0;
  pitch = 0;
  uiBlocking = false;
  /** Multiplier on the base mouse speed. */
  sensitivity = 1;
  wheelSteps = 0;
  /** The player pressed Esc: browsers swallow the key while the cursor is captured, so losing the lock is the signal. */
  onLockLost: (() => void) | null = null;
  private canvas: HTMLCanvasElement;
  private releasing = false;
  private retryTimer = 0;
  private lockedAt = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') {
        if (!e.repeat) this.justPressed.add('Escape');
        return;
      }
      if (this.uiBlocking) return;
      if (!this.keys.has(e.code)) this.justPressed.add(e.code);
      this.keys.add(e.code);
      if (e.code === 'Tab' || e.code === 'Space') e.preventDefault();
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => this.keys.clear());

    window.addEventListener('mousemove', (e) => {
      if (this.uiBlocking || !this.locked) return;
      // Some browsers report one huge jump right after the lock is taken
      if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return;
      const sens = 0.0022 * this.sensitivity;
      this.yaw -= e.movementX * sens;
      this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - e.movementY * sens));
    });

    window.addEventListener('mousedown', (e) => {
      if (this.uiBlocking) return;
      if (!this.locked) {
        this.requestPointerLock();
      } else if (e.button === 0) {
        this.justPressed.add('Mouse0');
      } else if (e.button === 1) {
        e.preventDefault();
        this.justPressed.add('KeyV');
      }
    });

    window.addEventListener(
      'wheel',
      (e) => {
        if (!this.uiBlocking && this.locked) this.wheelSteps += Math.sign(e.deltaY);
      },
      { passive: true }
    );

    document.addEventListener('pointerlockchange', () => {
      if (this.locked) {
        this.lockedAt = performance.now();
        return;
      }
      this.keys.clear();
      const byGame = this.releasing;
      this.releasing = false;
      if (byGame) return;
      // A lock that is dropped the instant it was granted is the browser's doing, not the player's
      if (performance.now() - this.lockedAt < 250) this.requestPointerLock(3);
      else this.onLockLost?.();
    });
  }

  get locked(): boolean {
    return document.pointerLockElement === this.canvas;
  }

  /** Browsers refuse a new lock for about a second after Esc, so keep trying briefly. */
  requestPointerLock(tries = 7): void {
    window.clearTimeout(this.retryTimer);
    if (this.uiBlocking || this.locked) return;
    const again = () => {
      if (tries > 0) this.retryTimer = window.setTimeout(() => this.requestPointerLock(tries - 1), 260);
    };
    try {
      const r = this.canvas.requestPointerLock?.() as unknown as Promise<void> | undefined;
      r?.catch?.(again);
    } catch {
      again();
    }
  }

  releasePointerLock(): void {
    window.clearTimeout(this.retryTimer);
    if (this.locked) {
      this.releasing = true;
      document.exitPointerLock?.();
    }
    this.keys.clear();
  }

  isDown(code: string): boolean {
    return !this.uiBlocking && this.keys.has(code);
  }

  consumePress(code: string): boolean {
    return this.justPressed.delete(code);
  }

  consumeWheel(): number {
    const w = this.wheelSteps;
    this.wheelSteps = 0;
    return w;
  }

  clearJustPressed(): void {
    this.justPressed.clear();
    this.wheelSteps = 0;
  }
}
