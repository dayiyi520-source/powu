/**
 * PlatformAdapter.ts
 * 平台接口隔离层（Adapter 模式）与微信小游戏环境兼容适配层。
 * 封装画布获取、触摸事件分发、本地存档、音效播放以及主循环驱动。
 * 支持微信小游戏原生环境与现代 Web 运行时的零障碍跨平台迁移。
 */

export interface TouchEventData {
  x: number;
  y: number;
  identifier?: number;
}

export type TouchCallback = (e: TouchEventData) => void;

export interface ModalOptions {
  title?: string;
  content?: string;
  editable?: boolean;
  placeholderText?: string;
  success?: (res: { confirm: boolean; cancel?: boolean; content?: string }) => void;
}

export class PlatformAdapter {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private audioCtx: AudioContext | null = null;

  private touchStartListeners: Array<(e: { touches: Array<{ clientX: number; clientY: number }> }) => void> = [];
  private touchMoveListeners: Array<(e: { touches: Array<{ clientX: number; clientY: number }> }) => void> = [];
  private touchEndListeners: Array<(e: { changedTouches: Array<{ clientX: number; clientY: number }> }) => void> = [];

  private isMuted: boolean = false;
  private currentModal: ModalOptions | null = null;
  private modalListeners: Array<(modal: ModalOptions | null) => void> = [];

  public logicalWidth: number = 375;
  public logicalHeight: number = 667;
  public pixelRatio: number = 1;

  constructor() {
    this.pixelRatio = Math.min(2, (typeof window !== 'undefined' ? window.devicePixelRatio : 1) || 1);
  }

  /**
   * 初始化主画布并配置微信小游戏兼容层 wx
   */
  public init(canvasElement: HTMLCanvasElement) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');
    this.pixelRatio = Math.min(2, window.devicePixelRatio || 1);

    // 给主画布补充微信小游戏特有的 createImage 方法
    if (!(canvasElement as any).createImage) {
      (canvasElement as any).createImage = () => new Image();
    }

    this.updateViewportSize();
    this.setupEventListeners();
    this.setupWeChatPolyfill();
  }

  /**
   * 动态计算视口宽高与高清屏适配，防止机型留白
   */
  public updateViewportSize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    const width = Math.max(320, Math.floor(rect.width));
    const height = Math.max(480, Math.floor(rect.height));

    this.logicalWidth = width;
    this.logicalHeight = height;

    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;

    this.canvas.width = Math.round(width * this.pixelRatio);
    this.canvas.height = Math.round(height * this.pixelRatio);

    if (this.ctx) {
      this.ctx.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    }
  }

  private setupEventListeners() {
    if (!this.canvas) return;

    const toLogical = (clientX: number, clientY: number) => {
      const rect = this.canvas!.getBoundingClientRect();
      const scaleX = this.logicalWidth / rect.width;
      const scaleY = this.logicalHeight / rect.height;
      return {
        clientX: (clientX - rect.left) * scaleX,
        clientY: (clientY - rect.top) * scaleY,
      };
    };

    const handleTouchStart = (e: TouchEvent | MouseEvent) => {
      this.initAudioContext();
      const clientX = 'touches' in e ? e.touches[0]?.clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0]?.clientY : (e as MouseEvent).clientY;
      if (clientX == null || clientY == null) return;

      const p = toLogical(clientX, clientY);
      const ev = { touches: [p] };
      this.touchStartListeners.forEach(cb => cb(ev));
    };

    const handleTouchMove = (e: TouchEvent | MouseEvent) => {
      const clientX = 'touches' in e ? e.touches[0]?.clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0]?.clientY : (e as MouseEvent).clientY;
      if (clientX == null || clientY == null) return;

      const p = toLogical(clientX, clientY);
      const ev = { touches: [p] };
      this.touchMoveListeners.forEach(cb => cb(ev));
    };

    const handleTouchEnd = (e: TouchEvent | MouseEvent) => {
      const clientX = 'changedTouches' in e ? e.changedTouches[0]?.clientX : (e as MouseEvent).clientX;
      const clientY = 'changedTouches' in e ? e.changedTouches[0]?.clientY : (e as MouseEvent).clientY;
      if (clientX == null || clientY == null) return;

      const p = toLogical(clientX, clientY);
      const ev = { changedTouches: [p] };
      this.touchEndListeners.forEach(cb => cb(ev));
    };

    this.canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    this.canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    this.canvas.addEventListener('touchend', handleTouchEnd, { passive: false });

    let isMouseDown = false;
    this.canvas.addEventListener('mousedown', (e) => {
      isMouseDown = true;
      handleTouchStart(e);
    });
    window.addEventListener('mousemove', (e) => {
      if (isMouseDown) handleTouchMove(e);
    });
    window.addEventListener('mouseup', (e) => {
      if (isMouseDown) {
        isMouseDown = false;
        handleTouchEnd(e);
      }
    });

    window.addEventListener('resize', () => {
      this.updateViewportSize();
    });
  }

  /**
   * 注入微信小游戏全局环境适配 (wx.*)
   */
  private setupWeChatPolyfill() {
    let hasCreatedMainCanvas = false;

    const wxMock = {
      createCanvas: () => {
        if (!hasCreatedMainCanvas && this.canvas) {
          hasCreatedMainCanvas = true;
          return this.canvas;
        }
        const off = document.createElement('canvas');
        (off as any).createImage = () => new Image();
        return off;
      },
      getWindowInfo: () => ({
        windowWidth: this.logicalWidth,
        windowHeight: this.logicalHeight,
        pixelRatio: this.pixelRatio,
        safeArea: {
          top: 16,
          left: 0,
          right: this.logicalWidth,
          bottom: this.logicalHeight - 8,
          width: this.logicalWidth,
          height: this.logicalHeight - 24,
        },
      }),
      getSystemInfoSync: () => wxMock.getWindowInfo(),
      getMenuButtonBoundingClientRect: () => ({
        top: 14,
        bottom: 46,
        left: this.logicalWidth - 92,
        right: this.logicalWidth - 12,
        width: 80,
        height: 32,
      }),
      onTouchStart: (cb: any) => this.touchStartListeners.push(cb),
      onTouchMove: (cb: any) => this.touchMoveListeners.push(cb),
      onTouchEnd: (cb: any) => this.touchEndListeners.push(cb),
      getStorageSync: (k: string) => this.loadData(k, null),
      setStorageSync: (k: string, v: any) => this.saveData(k, v),
      removeStorageSync: (k: string) => {
        try { localStorage.removeItem(`powu_${k}`); } catch (e) {}
      },
      vibrateShort: () => {
        try { navigator.vibrate?.(15); } catch (e) {}
      },
      showModal: (opts: ModalOptions) => {
        this.openModal(opts);
      },
    };

    (window as any).wx = wxMock;
  }

  public getCanvas(): HTMLCanvasElement | null {
    return this.canvas;
  }

  public onTouchStart(cb: TouchCallback) {
    this.touchStartListeners.push((e) => {
      const t = e.touches[0];
      if (t) cb({ x: t.clientX, y: t.clientY });
    });
  }

  public onTouchMove(cb: TouchCallback) {
    this.touchMoveListeners.push((e) => {
      const t = e.touches[0];
      if (t) cb({ x: t.clientX, y: t.clientY });
    });
  }

  public onTouchEnd(cb: TouchCallback) {
    this.touchEndListeners.push((e) => {
      const t = e.changedTouches[0];
      if (t) cb({ x: t.clientX, y: t.clientY });
    });
  }

  public saveData(key: string, value: any): void {
    try {
      localStorage.setItem(`powu_${key}`, typeof value === 'string' ? value : JSON.stringify(value));
    } catch (e) {}
  }

  public loadData<T>(key: string, defaultValue: T): T {
    try {
      const v = localStorage.getItem(`powu_${key}`);
      if (v == null) return defaultValue;
      return JSON.parse(v);
    } catch (e) {
      return (localStorage.getItem(`powu_${key}`) as any) ?? defaultValue;
    }
  }

  public playSound(name: 'merge' | 'coin' | 'click' | 'story') {
    if (this.isMuted) return;
    this.initAudioContext();
    if (!this.audioCtx) return;

    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      if (name === 'merge') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (name === 'coin') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(659, now);
        osc.frequency.setValueAtTime(987, now + 0.08);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (name === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (name === 'story') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523, now);
        osc.frequency.exponentialRampToValueAtTime(783, now + 0.3);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch (e) {}
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public requestFrame(callback: FrameRequestCallback): number {
    return requestAnimationFrame(callback);
  }

  private initAudioContext() {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // --- Modal Prompt Support ---
  public onModalChange(listener: (modal: ModalOptions | null) => void) {
    this.modalListeners.push(listener);
    listener(this.currentModal);
  }

  public openModal(opts: ModalOptions) {
    this.currentModal = opts;
    this.modalListeners.forEach(cb => cb(this.currentModal));
  }

  public closeModal(confirm: boolean, content?: string) {
    if (this.currentModal) {
      const cb = this.currentModal.success;
      this.currentModal = null;
      this.modalListeners.forEach(fn => fn(null));
      if (cb) {
        cb({ confirm, cancel: !confirm, content });
      }
    }
  }
}

export const platform = new PlatformAdapter();
