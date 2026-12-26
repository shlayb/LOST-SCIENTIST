export class InputManager {
  readonly keys = new Set<string>();
  private justPressed = new Set<string>();
  yaw = 0;
  pitch = 0;
  uiBlocking = false;
  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;

    window.addEventListener('keydown', (e) => {
      if (this.uiBlocking) {
        if (e.code === 'Escape') {
          this.justPressed.add('Escape');
        }
        return;
      }
      if (!this.keys.has(e.code)) {
        this.justPressed.add(e.code);
      }
      this.keys.add(e.code);
      if (e.code === 'Tab') {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('mousemove', (e) => {
      if (this.uiBlocking || document.pointerLockElement !== this.canvas) return;
      const sens = 0.0022;
      this.yaw -= e.movementX * sens;
      this.pitch = Math.max(-1.38, Math.min(1.38, this.pitch - e.movementY * sens));
    });

    window.addEventListener('mousedown', (e) => {
      if (this.uiBlocking) return;
      if (document.pointerLockElement !== this.canvas) {
        this.requestPointerLock();
      } else if (e.button === 1) {
        e.preventDefault();
        this.justPressed.add('KeyV');
      }
    });
  }

  requestPointerLock(): void {
    if (!this.uiBlocking && document.pointerLockElement !== this.canvas) {
      this.canvas.requestPointerLock?.();
    }
  }

  releasePointerLock(): void {
    if (document.pointerLockElement === this.canvas) {
      document.exitPointerLock?.();
    }
    this.keys.clear();
  }

  isDown(code: string): boolean {
    return !this.uiBlocking && this.keys.has(code);
  }

  consumePress(code: string): boolean {
    if (this.justPressed.has(code)) {
      this.justPressed.delete(code);
      return true;
    }
    return false;
  }

  clearJustPressed(): void {
    this.justPressed.clear();
  }
}
