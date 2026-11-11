import type { VNode } from "vue";
import {
  DEFAULT_EXIT_DURATION,
  DEFAULT_MAX_VISIBLE_TOAST,
  DEFAULT_TOAST_TIMEOUT,
} from "./constants";

export type ToastVariant = "default" | "accent" | "success" | "warning" | "danger";

export type ToastContentValue = {
  title?: unknown;
  description?: unknown;
  variant?: ToastVariant;
  indicator?: unknown;
  actionProps?: Record<string, unknown>;
  isLoading?: boolean;
};

export type ToastQueueOptions = {
  exitDuration?: number;
  maxVisibleToasts?: number;
  wrapUpdate?: (fn: () => void) => void;
};

export type QueuedToast<T extends object = ToastContentValue> = {
  key: string;
  content: T;
  timeout: number;
  onClose?: () => void;
  isExiting: boolean;
};

type Timer = {
  pause(): void;
  resume(): void;
  reset(delay: number): void;
};

const now = () =>
  typeof performance !== "undefined" && typeof performance.now === "function"
    ? performance.now()
    : Date.now();

class ManagedTimer implements Timer {
  private timerId: ReturnType<typeof setTimeout> | null = null;
  private startTime: number | null = null;
  private remaining: number;
  private readonly callback: () => void;

  constructor(callback: () => void, delay: number) {
    this.remaining = delay;
    this.callback = callback;
  }

  reset(delay: number) {
    this.pause();
    this.remaining = delay;
    this.resume();
  }

  pause() {
    if (this.timerId == null) return;
    clearTimeout(this.timerId);
    this.timerId = null;
    this.remaining -= now() - (this.startTime ?? now());
  }

  resume() {
    if (this.remaining <= 0 || this.timerId != null) return;
    this.startTime = now();
    this.timerId = setTimeout(() => {
      this.timerId = null;
      this.remaining = 0;
      this.callback();
    }, this.remaining);
  }
}

export class ToastQueue<T extends object = ToastContentValue> {
  readonly maxVisibleToasts: number;
  private readonly exitDuration: number;
  private readonly wrapUpdate: (fn: () => void) => void;
  private items: QueuedToast<T>[] = [];
  private timers = new Map<string, ManagedTimer>();
  private exitTimers = new Map<string, ReturnType<typeof setTimeout>>();
  private listeners = new Set<() => void>();
  private paused = 0;
  private keySeed = 0;

  constructor(options: ToastQueueOptions = {}) {
    this.exitDuration = options.exitDuration ?? DEFAULT_EXIT_DURATION;
    this.maxVisibleToasts = options.maxVisibleToasts ?? DEFAULT_MAX_VISIBLE_TOAST;
    this.wrapUpdate = options.wrapUpdate ?? ((fn) => fn());
  }

  private notify() {
    this.wrapUpdate(() => {
      for (const fn of this.listeners) fn();
    });
  }

  add(content: T, options?: { timeout?: number; onClose?: () => void }): string {
    const key = `toast-${++this.keySeed}-${Date.now()}`;
    const timeout = options?.timeout ?? DEFAULT_TOAST_TIMEOUT;
    const item: QueuedToast<T> = {
      key,
      content,
      timeout,
      onClose: options?.onClose,
      isExiting: false,
    };
    this.items.unshift(item);
    if (timeout > 0) {
      const timer = new ManagedTimer(() => this.close(key), timeout);
      this.timers.set(key, timer);
      if (this.paused === 0) timer.resume();
    }
    this.notify();
    return key;
  }

  update(key: string, content: T, options?: { timeout?: number; onClose?: () => void }): boolean {
    const item = this.items.find((t) => t.key === key);
    if (!item || item.isExiting) return false;
    item.content = content;
    if (options && "onClose" in options) item.onClose = options.onClose;
    if (options && "timeout" in options) {
      this.timers.get(key)?.pause();
      this.timers.delete(key);
      item.timeout = options.timeout ?? 0;
      if ((options.timeout ?? 0) > 0) {
        const timer = new ManagedTimer(() => this.close(key), options.timeout as number);
        this.timers.set(key, timer);
        if (this.paused === 0) timer.resume();
      }
    }
    this.notify();
    return true;
  }

  close(key: string) {
    const item = this.items.find((t) => t.key === key);
    if (!item || item.isExiting) return;
    this.timers.get(key)?.pause();
    this.timers.delete(key);
    item.isExiting = true;
    item.onClose?.();
    if (this.exitDuration <= 0) {
      this.items = this.items.filter((t) => t.key !== key);
      this.notify();
      return;
    }
    this.notify();
    const timer = setTimeout(() => {
      this.exitTimers.delete(key);
      this.items = this.items.filter((t) => t.key !== key);
      this.notify();
    }, this.exitDuration);
    this.exitTimers.set(key, timer);
  }

  pauseAll() {
    this.paused += 1;
    if (this.paused === 1) {
      for (const timer of this.timers.values()) timer.pause();
    }
  }

  resumeAll() {
    this.paused = Math.max(0, this.paused - 1);
    if (this.paused === 0) {
      for (const timer of this.timers.values()) timer.resume();
    }
  }

  clear() {
    for (const item of [...this.items]) this.close(item.key);
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  get visibleToasts(): QueuedToast<T>[] {
    return this.items.slice();
  }

  destroy() {
    for (const timer of this.timers.values()) timer.pause();
    this.timers.clear();
    for (const id of this.exitTimers.values()) clearTimeout(id);
    this.exitTimers.clear();
    this.items = [];
    this.listeners.clear();
  }
}

export type HeroUIToastOptions = {
  description?: unknown;
  indicator?: unknown;
  variant?: ToastVariant;
  actionProps?: Record<string, unknown>;
  isLoading?: boolean;
  timeout?: number;
  onClose?: () => void;
};

export type ToastPromiseOptions<T = unknown> = {
  loading: unknown;
  success: ((data: T) => unknown) | unknown;
  error: ((error: Error) => unknown) | unknown;
};

function createToastFunction(queue: ToastQueue<ToastContentValue>) {
  const createContent = (message: unknown, options?: HeroUIToastOptions): ToastContentValue => ({
    title: message,
    description: options?.description,
    indicator: options?.indicator,
    variant: options?.variant || "default",
    actionProps: options?.actionProps,
    isLoading: options?.isLoading,
  });

  const createAddOptions = (options?: HeroUIToastOptions) => ({
    timeout: options?.timeout ?? DEFAULT_TOAST_TIMEOUT,
    onClose: options?.onClose,
  });

  const createUpdateOptions = (options?: HeroUIToastOptions) => ({
    ...(options && "timeout" in options ? { timeout: options.timeout } : null),
    ...(options && "onClose" in options ? { onClose: options.onClose } : null),
  });

  const toastFn = (message: unknown, options?: HeroUIToastOptions): string => {
    return queue.add(createContent(message, options), createAddOptions(options));
  };

  toastFn.success = (message: unknown, options?: Omit<HeroUIToastOptions, "variant">) =>
    toastFn(message, { ...options, variant: "success" });
  toastFn.danger = (message: unknown, options?: Omit<HeroUIToastOptions, "variant">) =>
    toastFn(message, { ...options, variant: "danger" });
  toastFn.info = (message: unknown, options?: Omit<HeroUIToastOptions, "variant">) =>
    toastFn(message, { ...options, variant: "accent" });
  toastFn.warning = (message: unknown, options?: Omit<HeroUIToastOptions, "variant">) =>
    toastFn(message, { ...options, variant: "warning" });

  toastFn.update = (id: string, message: unknown, options?: HeroUIToastOptions): string => {
    const content = createContent(message, options);
    if (queue.update(id, content, createUpdateOptions(options))) return id;
    return queue.add(content, createAddOptions(options));
  };

  toastFn.promise = <T>(
    promise: Promise<T> | (() => Promise<T>),
    options: ToastPromiseOptions<T>,
  ): string => {
    const promiseFn = typeof promise === "function" ? promise() : promise;
    const loadingId = queue.add(createContent(options.loading, { isLoading: true }), {
      timeout: 0,
    });
    promiseFn
      .then((data) => {
        const message =
          typeof options.success === "function" ? options.success(data) : options.success;
        toastFn.update(loadingId, message, {
          isLoading: false,
          timeout: DEFAULT_TOAST_TIMEOUT,
          variant: "success",
        });
      })
      .catch((error: Error) => {
        const message = typeof options.error === "function" ? options.error(error) : options.error;
        toastFn.update(loadingId, message, {
          isLoading: false,
          timeout: DEFAULT_TOAST_TIMEOUT,
          variant: "danger",
        });
      });
    return loadingId;
  };

  toastFn.close = (key: string) => queue.close(key);
  toastFn.pauseAll = () => queue.pauseAll();
  toastFn.resumeAll = () => queue.resumeAll();
  toastFn.clear = () => queue.clear();
  toastFn.getQueue = () => queue;

  return toastFn;
}

export const toastQueue = new ToastQueue<ToastContentValue>();
export const toast = createToastFunction(toastQueue);

// Keep a type alias used by demos.
export type { VNode };
