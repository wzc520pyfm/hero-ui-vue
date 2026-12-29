import {
  computed,
  inject,
  provide,
  ref,
  type ComputedRef,
  type InjectionKey,
  type MaybeRefOrGetter,
  type Ref,
  toValue,
} from "vue";
import { useControllableValue } from "../field/use-controllable";
import type { UseOverlayStateReturn } from "./use-overlay-state";

export type OverlayKind = "overlay" | "tooltip";

export type OverlayController = {
  isOpen: ComputedRef<boolean>;
  setOpen: (isOpen: boolean) => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  triggerEl: Ref<HTMLElement | null>;
  kind?: OverlayKind;
};

export const overlayRootContextKey = Symbol("hero-ui-vue-overlay-root") as InjectionKey<OverlayController>;

/** Provided by backdrop / content so descendant Buttons are not implicit triggers. */
export const overlayContentContextKey = Symbol(
  "hero-ui-vue-overlay-content",
) as InjectionKey<true>;

export const overlayCloseContextKey = Symbol(
  "hero-ui-vue-overlay-close",
) as InjectionKey<() => void>;

export function useOverlayRoot(): OverlayController | null {
  return inject(overlayRootContextKey, null);
}

export function useOverlayContent(): boolean {
  return inject(overlayContentContextKey, false);
}

export function useOverlayClose(): (() => void) | null {
  return inject(overlayCloseContextKey, null);
}

export function provideOverlayRoot(controller: OverlayController) {
  provide(overlayRootContextKey, controller);
  provide(overlayCloseContextKey, () => controller.close());
}

export function provideOverlayContent() {
  provide(overlayContentContextKey, true);
}

export function createOverlayController(options: {
  isOpen?: MaybeRefOrGetter<boolean | undefined>;
  defaultOpen?: MaybeRefOrGetter<boolean | undefined>;
  state?: MaybeRefOrGetter<UseOverlayStateReturn | undefined>;
  onChange: (isOpen: boolean) => void;
  /** Marks which overlay family owns this controller (Tooltip omits aria-expanded on Buttons). */
  kind?: OverlayKind;
  /**
   * Optional gate before the overlay may open. Returns false to keep the overlay
   * closed (e.g. an Autocomplete / ComboBox with an empty filtered collection).
   * Defaults to always allowing the open.
   */
  canOpen?: MaybeRefOrGetter<boolean | undefined>;
}): OverlayController {
  const fallback = useControllableValue<boolean>({
    modelValue: () => {
      const state = toValue(options.state);
      if (state) return state.isOpen;
      return toValue(options.isOpen);
    },
    value: () => undefined,
    defaultValue: () => toValue(options.defaultOpen),
    fallback: false,
    onChange: (next) => {
      const state = toValue(options.state);
      if (state) state.setOpen(next);
      options.onChange(next);
    },
  });

  const canOpen = computed(() => toValue(options.canOpen ?? (() => true)));

  const triggerEl = ref<HTMLElement | null>(null);

  function setOpen(next: boolean) {
    const state = toValue(options.state);
    if (state) {
      state.setOpen(next);
      options.onChange(next);
      return;
    }
    fallback.set(next);
  }

  const isOpen = computed(() => {
    const state = toValue(options.state);
    if (state) return state.isOpen;
    return fallback.current.value;
  });

  return {
    isOpen,
    setOpen,
    open: () => {
      if (canOpen.value) setOpen(true);
    },
    close: () => setOpen(false),
    toggle: () => {
      // Mirrors official overlay triggers: an overlay that cannot open yet stays closed.
      if (!isOpen.value && !canOpen.value) return;
      setOpen(!isOpen.value);
    },
    triggerEl,
    kind: options.kind ?? "overlay",
  };
}

/**
 * Backdrop may be used standalone (controlled) or inside a Root.
 * Explicit `isOpen` / `defaultOpen` / `state` on the Backdrop win;
 * otherwise the parent Root controller is reused.
 */
export function useBackdropController(options: {
  isOpen?: MaybeRefOrGetter<boolean | undefined>;
  defaultOpen?: MaybeRefOrGetter<boolean | undefined>;
  state?: MaybeRefOrGetter<UseOverlayStateReturn | undefined>;
  onChange: (isOpen: boolean) => void;
}): OverlayController {
  const parent = useOverlayRoot();
  const hasOwn =
    computed(() => {
      return (
        toValue(options.isOpen) !== undefined ||
        toValue(options.defaultOpen) !== undefined ||
        toValue(options.state) !== undefined
      );
    });

  const local = createOverlayController(options);

  if (!parent) return local;

  return {
    isOpen: computed(() => (hasOwn.value ? local.isOpen.value : parent.isOpen.value)),
    setOpen: (next) => {
      if (hasOwn.value) local.setOpen(next);
      else parent.setOpen(next);
    },
    open: () => {
      if (hasOwn.value) local.open();
      else parent.open();
    },
    close: () => {
      if (hasOwn.value) local.close();
      else parent.close();
    },
    toggle: () => {
      if (hasOwn.value) local.toggle();
      else parent.toggle();
    },
    triggerEl: parent.triggerEl,
    kind: hasOwn.value ? local.kind : parent.kind,
  };
}

export const overlayDialogRefKey = Symbol("hero-ui-vue-overlay-dialog-ref") as InjectionKey<
  Ref<HTMLElement | null>
>;

export function useOverlayDialogRef(): Ref<HTMLElement | null> | null {
  return inject(overlayDialogRefKey, null);
}

export const overlayPressCloseContextKey = Symbol(
  "hero-ui-vue-overlay-press-close",
) as InjectionKey<true>;

export function useOverlayPressClose(): boolean {
  return inject(overlayPressCloseContextKey, false);
}

export function provideOverlayPressClose() {
  provide(overlayPressCloseContextKey, true);
}

export const overlayForceTriggerContextKey = Symbol(
  "hero-ui-vue-overlay-force-trigger",
) as InjectionKey<true>;

export function useOverlayForceTrigger(): boolean {
  return inject(overlayForceTriggerContextKey, false);
}

export function provideOverlayForceTrigger() {
  provide(overlayForceTriggerContextKey, true);
}

/**
 * Set by an explicit trigger host (Dropdown.Trigger, and the same pattern)
 * that already toggles the overlay. A Button rendered inside that host must
 * not also call `open()`, or the bubbled press toggles the menu shut.
 */
export const overlayExplicitTriggerContextKey = Symbol(
  "hero-ui-vue-overlay-explicit-trigger",
) as InjectionKey<true>;

export function useOverlayExplicitTrigger(): boolean {
  return inject(overlayExplicitTriggerContextKey, false);
}

export function provideOverlayExplicitTrigger() {
  provide(overlayExplicitTriggerContextKey, true);
}
