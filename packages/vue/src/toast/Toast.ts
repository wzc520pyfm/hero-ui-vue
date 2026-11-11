import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useAttrs,
  type InjectionKey,
  type PropType,
} from "vue";
import { toastVariants, type ToastVariants } from "@heroui/styles";
import { Button } from "../button";
import { CloseButton } from "../close-button";
import { DangerIcon, InfoIcon, SuccessIcon, WarningIcon } from "../icons";
import { Spinner } from "../spinner";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  DEFAULT_GAP,
  DEFAULT_HOTKEY,
  DEFAULT_MAX_VISIBLE_TOAST,
  DEFAULT_SCALE_FACTOR,
  DEFAULT_TOAST_WIDTH,
} from "./constants";
import {
  toast,
  toastQueue as defaultQueue,
  ToastQueue,
  type QueuedToast,
  type ToastContentValue,
  type ToastVariant,
} from "./toast-queue";

export type ToastPlacement = NonNullable<ToastVariants["placement"]>;

type ToastStyleContext = {
  slots: ReturnType<typeof toastVariants>;
  placement: ToastPlacement;
  closeToast: () => void;
};

const toastContextKey = Symbol("hero-ui-vue-toast") as InjectionKey<ToastStyleContext>;

function useToastContext() {
  return inject(toastContextKey, null);
}

function defaultIcon(variant?: ToastVariant) {
  const props = { "data-slot": "toast-default-icon" };
  switch (variant) {
    case "success":
      return SuccessIcon(props);
    case "warning":
      return WarningIcon(props);
    case "danger":
      return DangerIcon(props);
    default:
      return InfoIcon(props);
  }
}

export const ToastRoot = defineComponent({
  name: "HeroToast",
  inheritAttrs: false,
  props: {
    toast: { type: Object as PropType<QueuedToast<ToastContentValue>>, required: true },
    variant: { type: String as PropType<ToastVariant>, default: undefined },
    placement: { type: String as PropType<ToastPlacement>, default: undefined },
    scaleFactor: { type: Number, default: undefined },
    index: { type: Number, default: 0 },
    isFrontmost: { type: Boolean, default: false },
    isExpanded: { type: Boolean, default: false },
    isHidden: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const parentClose = inject<(key: string) => void>("hero-ui-vue-toast-close", () => {});
    const variant = computed(
      () => props.variant ?? props.toast.content.variant ?? "default",
    );
    const placement = computed(() => props.placement ?? "bottom");
    const slotsMap = computed(() =>
      toastVariants({ variant: variant.value, placement: placement.value }),
    );
    const ctx: ToastStyleContext = {
      get slots() {
        return slotsMap.value;
      },
      get placement() {
        return placement.value;
      },
      closeToast: () => parentClose(props.toast.key),
    };
    provide(toastContextKey, ctx);
    const entering = ref(true);
    onMounted(() => {
      requestAnimationFrame(() => {
        entering.value = false;
      });
    });
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: slotsMap.value.toast({ class: normalizeClass(attrs.class) }),
          "data-slot": "toast",
          "data-index": String(props.index),
          "data-frontmost": props.isFrontmost ? "true" : undefined,
          "data-placement": placement.value,
          "data-entering": entering.value ? "true" : undefined,
          "data-exiting": props.toast.isExiting ? "true" : undefined,
          "data-expanded": props.isExpanded ? "true" : undefined,
          "data-hidden": props.isHidden ? "true" : undefined,
          role: "alertdialog",
          style: {
            "--scale-factor": props.scaleFactor,
            ...(attrs.style as object | undefined),
          },
        },
        slots.default?.(),
      );
  },
});

export const ToastContent = defineComponent({
  name: "HeroToastContent",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useToastContext();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.content({ class: normalizeClass(attrs.class) }),
          "data-slot": "toast-content",
        },
        slots.default?.(),
      );
  },
});

export const ToastIndicator = defineComponent({
  name: "HeroToastIndicator",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<ToastVariant>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useToastContext();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.indicator({ class: normalizeClass(attrs.class) }),
          "data-slot": "toast-indicator",
        },
        slots.default?.() ?? defaultIcon(props.variant),
      );
  },
});

export const ToastTitle = defineComponent({
  name: "HeroToastTitle",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useToastContext();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.title({ class: normalizeClass(attrs.class) }),
          "data-slot": "toast-title",
        },
        slots.default?.(),
      );
  },
});

export const ToastDescription = defineComponent({
  name: "HeroToastDescription",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useToastContext();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.description({ class: normalizeClass(attrs.class) }),
          "data-slot": "toast-description",
        },
        slots.default?.(),
      );
  },
});

export const ToastActionButton = defineComponent({
  name: "HeroToastActionButton",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useToastContext();
    return () =>
      h(
        Button,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.action({ class: normalizeClass(attrs.class) }),
          "data-slot": "toast-action",
        },
        () => slots.default?.(),
      );
  },
});

export const ToastCloseButton = defineComponent({
  name: "HeroToastCloseButton",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useToastContext();
    return () =>
      h(
        CloseButton,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.close({ class: normalizeClass(attrs.class) }),
          "data-slot": "toast-close-button",
          onPress: () => ctx?.closeToast(),
        },
        () => slots.default?.(),
      );
  },
});

function matchesHotkey(event: KeyboardEvent, hotkey: string[]) {
  if (hotkey.length === 0) return false;
  const modifiers = new Set(["altKey", "ctrlKey", "shiftKey", "metaKey"]);
  const neededMods = hotkey.filter((k) => modifiers.has(k));
  const neededCode = hotkey.find((k) => !modifiers.has(k));
  for (const mod of modifiers) {
    const expected = neededMods.includes(mod);
    if (Boolean((event as unknown as Record<string, unknown>)[mod]) !== expected) return false;
  }
  return !neededCode || event.code === neededCode;
}

export const ToastProvider = defineComponent({
  name: "HeroToastProvider",
  inheritAttrs: false,
  props: {
    placement: { type: String as PropType<ToastPlacement>, default: "bottom" },
    gap: { type: Number, default: DEFAULT_GAP },
    isExpanded: { type: Boolean, default: false },
    maxVisibleToasts: { type: Number, default: undefined },
    hotkey: { type: Array as PropType<string[]>, default: () => DEFAULT_HOTKEY },
    scaleFactor: { type: Number, default: DEFAULT_SCALE_FACTOR },
    width: { type: [Number, String] as PropType<number | string>, default: DEFAULT_TOAST_WIDTH },
    queue: { type: Object as PropType<ToastQueue<ToastContentValue>>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const queue = computed(() => props.queue ?? defaultQueue);
    const tick = ref(0);
    let unsubscribe: (() => void) | undefined;
    onMounted(() => {
      unsubscribe = queue.value.subscribe(() => {
        tick.value += 1;
      });
    });
    onBeforeUnmount(() => unsubscribe?.());

    const regionRef = ref<HTMLElement | null>(null);
    const pointerWithin = ref(false);

    function onHotkey(event: KeyboardEvent) {
      if (!matchesHotkey(event, props.hotkey)) return;
      event.preventDefault();
      regionRef.value?.focus();
    }
    if (typeof document !== "undefined") {
      document.addEventListener("keydown", onHotkey);
      onBeforeUnmount(() => document.removeEventListener("keydown", onHotkey));
    }

    provide("hero-ui-vue-toast-close", (key: string) => queue.value.close(key));

    return () => {
      tick.value;
      const items = queue.value.visibleToasts;
      const maxVisible = props.maxVisibleToasts ?? queue.value.maxVisibleToasts ?? DEFAULT_MAX_VISIBLE_TOAST;
      const activeCount = items.filter((t) => !t.isExiting).length;
      const expanded = (props.isExpanded || pointerWithin.value) && activeCount > 1;
      const slotsMap = toastVariants({ placement: props.placement });
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: regionRef,
          class: slotsMap.region({ class: normalizeClass(attrs.class) }),
          "data-slot": "toast-region",
          "data-expanded": expanded ? "true" : undefined,
          "data-placement": props.placement,
          tabindex: -1,
          "aria-label": (attrs["aria-label"] as string | undefined) ?? "Notifications",
          role: "region",
          style: {
            "--gap": `${props.gap}px`,
            "--placement": props.placement,
            "--scale-factor": props.scaleFactor,
            "--toast-width":
              typeof props.width === "number" ? `${props.width}px` : props.width,
            ...(attrs.style as object | undefined),
          },
          onMouseenter: () => {
            pointerWithin.value = true;
            queue.value.pauseAll();
          },
          onMouseleave: () => {
            pointerWithin.value = false;
            queue.value.resumeAll();
          },
          onFocusin: () => queue.value.pauseAll(),
          onFocusout: () => queue.value.resumeAll(),
        },
        items.map((item, index) => {
          const hidden = index >= maxVisible;
          const rendered =
            slots.default?.({ toast: item, isLoading: item.content.isLoading ?? false }) ??
            h(
              ToastRoot,
              {
                toast: item,
                variant: item.content.variant,
                placement: props.placement,
                scaleFactor: props.scaleFactor,
                index,
                isFrontmost: index === 0,
                isExpanded: expanded,
                isHidden: hidden,
              },
              () => {
                const { actionProps, description, indicator, isLoading, title, variant } =
                  item.content;
                return [
                  indicator === null
                    ? null
                    : isLoading
                      ? h(ToastIndicator, { variant }, () =>
                          h(Spinner, { color: "current", size: "sm" }),
                        )
                      : indicator
                        ? h(ToastIndicator, { variant }, () => indicator as never)
                        : h(ToastIndicator, { variant }),
                  h(ToastContent, () => [
                    title ? h(ToastTitle, () => title as never) : null,
                    description ? h(ToastDescription, () => description as never) : null,
                  ]),
                  actionProps?.children
                    ? h(ToastActionButton, actionProps, () => actionProps.children as never)
                    : null,
                  h(ToastCloseButton),
                ];
              },
            );
          return rendered;
        }),
      );
    };
  },
});

export const Toast = Object.assign(ToastRoot, {
  Provider: ToastProvider,
  Content: ToastContent,
  Indicator: ToastIndicator,
  Title: ToastTitle,
  Description: ToastDescription,
  ActionButton: ToastActionButton,
  CloseButton: ToastCloseButton,
  Queue: ToastQueue,
  toast,
});
