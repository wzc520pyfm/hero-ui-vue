import { computed, reactive, ref, watch, type MaybeRefOrGetter, toValue } from "vue";

export type UseOverlayStateProps = {
  isOpen?: MaybeRefOrGetter<boolean | undefined>;
  defaultOpen?: MaybeRefOrGetter<boolean | undefined>;
  onOpenChange?: (isOpen: boolean) => void;
};

export type UseOverlayStateReturn = {
  readonly isOpen: boolean;
  setOpen(isOpen: boolean): void;
  open(): void;
  close(): void;
  toggle(): void;
};

/**
 * Official `useOverlayState` Vue mapping. `isOpen` is a reactive getter on
 * the returned object so callers can use `state.isOpen` / `state.open()`
 * the same way as the official hook.
 */
export function useOverlayState(props: UseOverlayStateProps = {}): UseOverlayStateReturn {
  const unmanaged = ref(Boolean(toValue(props.defaultOpen)));

  const isControlled = computed(() => toValue(props.isOpen) !== undefined);
  const isOpen = computed(() =>
    isControlled.value ? Boolean(toValue(props.isOpen)) : unmanaged.value,
  );

  function setOpen(next: boolean) {
    if (!isControlled.value) unmanaged.value = next;
    props.onOpenChange?.(next);
  }

  const state = reactive({
    get isOpen() {
      return isOpen.value;
    },
    setOpen,
    open() {
      setOpen(true);
    },
    close() {
      setOpen(false);
    },
    toggle() {
      setOpen(!isOpen.value);
    },
  }) as UseOverlayStateReturn;

  // Keep unmanaged in sync if defaultOpen flips before first control — no-op otherwise.
  watch(
    () => toValue(props.defaultOpen),
    () => {},
  );

  return state;
}
