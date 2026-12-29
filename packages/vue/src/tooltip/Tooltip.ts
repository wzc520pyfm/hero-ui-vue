import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  ref,
  Teleport,
  useAttrs,
  watch,
  type PropType,
} from "vue";
import { toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { tooltipVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  createOverlayController,
  provideOverlayContent,
  provideOverlayForceTrigger,
  provideOverlayRoot,
  useAnchorPosition,
  useExitHold,
  useOverlayRoot,
  type OverlayPlacement,
  type UseOverlayStateReturn,
} from "../overlay";

const slotsMap = tooltipVariants();

function parseCssTime(value: string, fallback: number) {
  const raw = value.trim();
  if (!raw) return fallback;
  if (raw.endsWith("ms")) return Number.parseFloat(raw) || fallback;
  if (raw.endsWith("s")) return (Number.parseFloat(raw) || 0) * 1000 || fallback;
  const n = Number.parseFloat(raw);
  return Number.isFinite(n) ? n : fallback;
}

function cssDelay(name: string, fallback: number) {
  if (typeof document === "undefined") return fallback;
  return parseCssTime(
    getComputedStyle(document.documentElement).getPropertyValue(name),
    fallback,
  );
}

const overlayEmits = {
  "update:isOpen": (_value: boolean) => true,
  "open-change": (_value: boolean) => true,
  openChange: (_value: boolean) => true,
};

function emitOpen(
  emit: (e: "update:isOpen" | "open-change" | "openChange", value: boolean) => void,
  value: boolean,
) {
  emit("update:isOpen", value);
  emit("open-change", value);
  emit("openChange", value);
}

export const TooltipRoot = defineComponent({
  name: "HeroTooltip",
  inheritAttrs: false,
  props: {
    delay: { type: Number as PropType<number | undefined>, default: undefined },
    closeDelay: { type: Number as PropType<number | undefined>, default: undefined },
    trigger: { type: String as PropType<"hover" | "focus">, default: "hover" },
    isDisabled: { type: Boolean, default: false },
    shouldSkipAnimation: { type: Boolean, default: false },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    state: { type: Object as PropType<UseOverlayStateReturn>, default: undefined },
  },
  emits: overlayEmits,
  setup(props, { emit, slots }) {
    const controller = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      state: () => props.state,
      onChange: (value) => emitOpen(emit, value),
      kind: "tooltip",
    });
    provideOverlayRoot(controller);

    let openTimer: ReturnType<typeof setTimeout> | undefined;
    let closeTimer: ReturnType<typeof setTimeout> | undefined;
    function clearTimers() {
      if (openTimer) clearTimeout(openTimer);
      if (closeTimer) clearTimeout(closeTimer);
      openTimer = undefined;
      closeTimer = undefined;
    }
    function scheduleOpen() {
      if (props.isDisabled) return;
      clearTimers();
      const delay = props.delay ?? cssDelay("--tooltip-delay", 1500);
      if (delay <= 0) {
        controller.open();
        return;
      }
      openTimer = setTimeout(() => controller.open(), delay);
    }
    function scheduleClose() {
      clearTimers();
      const delay = props.closeDelay ?? cssDelay("--tooltip-close-delay", 500);
      if (delay <= 0) {
        controller.close();
        return;
      }
      closeTimer = setTimeout(() => controller.close(), delay);
    }

    let bound: HTMLElement | null = null;
    function bindTrigger(el: HTMLElement | null) {
      if (bound) {
        bound.removeEventListener("mouseenter", scheduleOpen);
        bound.removeEventListener("mouseleave", scheduleClose);
        bound.removeEventListener("focusin", scheduleOpen);
        bound.removeEventListener("focusout", scheduleClose);
      }
      bound = el;
      if (!bound) return;
      if (props.trigger === "hover") {
        bound.addEventListener("mouseenter", scheduleOpen);
        bound.addEventListener("mouseleave", scheduleClose);
        bound.addEventListener("focusin", scheduleOpen);
        bound.addEventListener("focusout", scheduleClose);
      } else {
        bound.addEventListener("focusin", scheduleOpen);
        bound.addEventListener("focusout", scheduleClose);
      }
    }
    watch(
      () => controller.triggerEl.value,
      (el) => bindTrigger(el),
      { immediate: true },
    );
    onBeforeUnmount(() => {
      clearTimers();
      bindTrigger(null);
    });

    return () => slots.default?.();
  },
});

export const TooltipTrigger = defineComponent({
  name: "HeroTooltipTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const root = useOverlayRoot();
    provideOverlayForceTrigger();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: slotsMap.trigger({ class: normalizeClass(attrs.class) }),
          "data-slot": "tooltip-trigger",
          role: "button",
          tabindex: 0,
          ref: (el: unknown) => {
            if (el instanceof HTMLElement && root) root.triggerEl.value = el;
          },
        },
        slots.default?.(),
      );
  },
});

export const TooltipContent = defineComponent({
  name: "HeroTooltipContent",
  inheritAttrs: false,
  props: {
    showArrow: { type: Boolean, default: false },
    offset: { type: Number as PropType<number | undefined>, default: undefined },
    placement: { type: String as PropType<OverlayPlacement>, default: "top" },
    portalContainer: { type: Object as PropType<HTMLElement | string | null>, default: null },
    shouldSkipAnimation: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const controller = useOverlayRoot();
    if (!controller) return () => null;
    provideOverlayContent();
    const floating = ref<HTMLElement | null>(null);
    const { present, phase, bind } = useExitHold(controller.isOpen);
    watch(
      () => floating.value,
      (el) => bind(el),
    );
    const offset = computed(() => props.offset ?? (props.showArrow ? 7 : 3));
    useAnchorPosition({
      trigger: controller.triggerEl,
      floating,
      placement: computed(() => props.placement),
      offset,
      shouldFlip: computed(() => true),
      active: present,
    });
    return () => {
      if (!present.value) return null;
      const presence = props.shouldSkipAnimation
        ? {}
        : toHeroDataAttrs({
            entering: phase.value === "entering",
            exiting: phase.value === "exiting",
          });
      const content = h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: floating,
          class: slotsMap.base({ class: normalizeClass(attrs.class) }),
          "data-slot": "tooltip",
          "data-placement": props.placement,
          role: "tooltip",
          ...presence,
        },
        slots.default?.(),
      );
      return h(Teleport, { to: props.portalContainer ?? "body" }, content);
    };
  },
});

export const TooltipArrow = defineComponent({
  name: "HeroTooltipArrow",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: normalizeClass(attrs.class),
          "data-slot": "tooltip-arrow",
        },
        slots.default?.() ??
          h(
            "svg",
            {
              "data-slot": "overlay-arrow",
              fill: "none",
              height: "12",
              viewBox: "0 0 12 12",
              width: "12",
              xmlns: "http://www.w3.org/2000/svg",
            },
            h("path", { d: "M0 0C5.48483 8 6.5 8 12 0Z" }),
          ),
      );
  },
});

export const Tooltip = Object.assign(TooltipRoot, {
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
  Arrow: TooltipArrow,
});
