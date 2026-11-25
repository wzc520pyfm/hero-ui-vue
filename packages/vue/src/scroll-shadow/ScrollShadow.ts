import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  useAttrs,
  watch,
  type PropType,
} from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { scrollShadowVariants, type ScrollShadowVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export type ScrollShadowOrientation = NonNullable<ScrollShadowVariants["orientation"]>;
export type ScrollShadowVariant = NonNullable<ScrollShadowVariants["variant"]>;
export type ScrollShadowVisibility = "auto" | "both" | "top" | "bottom" | "left" | "right" | "none";

function clearScrollAttrs(el: HTMLElement) {
  delete el.dataset.topScroll;
  delete el.dataset.bottomScroll;
  delete el.dataset.topBottomScroll;
  delete el.dataset.leftScroll;
  delete el.dataset.rightScroll;
  delete el.dataset.leftRightScroll;
}

function applyControlledVisibility(
  el: HTMLElement,
  visibility: ScrollShadowVisibility,
  orientation: ScrollShadowOrientation,
) {
  clearScrollAttrs(el);
  if (visibility === "auto" || visibility === "none") return;
  if (visibility === "both") {
    if (orientation === "vertical") el.dataset.topBottomScroll = "true";
    else el.dataset.leftRightScroll = "true";
    return;
  }
  el.dataset[`${visibility}Scroll`] = "true";
}

export const ScrollShadow = defineComponent({
  name: "HeroScrollShadow",
  inheritAttrs: false,
  props: {
    orientation: {
      type: String as PropType<ScrollShadowOrientation>,
      default: "vertical",
    },
    variant: {
      type: String as PropType<ScrollShadowVariant>,
      default: "fade",
    },
    size: {
      type: Number,
      default: 40,
    },
    offset: {
      type: Number,
      default: 0,
    },
    hideScrollBar: {
      type: Boolean,
      default: false,
    },
    isEnabled: {
      type: Boolean,
      default: true,
    },
    visibility: {
      type: String as PropType<ScrollShadowVisibility>,
      default: "auto",
    },
  },
  emits: {
    "visibility-change": (_visibility: ScrollShadowVisibility) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const host = ref<HTMLElement | null>(null);
    let rafId: number | null = null;
    let prev: { before: boolean; after: boolean } | null = null;

    const className = computed(() =>
      scrollShadowVariants({
        hideScrollBar: props.hideScrollBar,
        orientation: props.orientation,
        variant: props.variant,
      }).base({ class: normalizeClass(attrs.class) }),
    );

    const mode = computed(() =>
      props.isEnabled && props.visibility === "auto" ? "auto" : "manual",
    );

    function notify(next: ScrollShadowVisibility) {
      emit("visibility-change", next);
    }

    function checkOverflow() {
      const el = host.value;
      if (!el) return;
      const isVertical = props.orientation === "vertical";
      const scrollStart = isVertical ? el.scrollTop : Math.abs(el.scrollLeft);
      const scrollSize = isVertical ? el.scrollHeight : el.scrollWidth;
      const clientSize = isVertical ? el.clientHeight : el.clientWidth;
      const hasBefore = scrollStart > props.offset;
      const hasAfter = scrollStart + clientSize + props.offset < scrollSize - 1;

      if (prev && prev.before === hasBefore && prev.after === hasAfter) return;
      prev = { before: hasBefore, after: hasAfter };

      if (rafId != null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        // Keep an explicit "false" on each inactive edge. @heroui/styles@3.2.8
        // cancels a stale scroll-driven fade only when both edge attributes are
        // the string "false" (content that overflowed, then shrank to fit).
        if (isVertical) {
          if (hasBefore && hasAfter) {
            el.dataset.topBottomScroll = "true";
            delete el.dataset.topScroll;
            delete el.dataset.bottomScroll;
            notify("both");
          } else {
            el.dataset.topScroll = String(hasBefore);
            el.dataset.bottomScroll = String(hasAfter);
            delete el.dataset.topBottomScroll;
            notify(hasBefore ? "top" : hasAfter ? "bottom" : "none");
          }
        } else if (hasBefore && hasAfter) {
          el.dataset.leftRightScroll = "true";
          delete el.dataset.leftScroll;
          delete el.dataset.rightScroll;
          notify("both");
        } else {
          el.dataset.leftScroll = String(hasBefore);
          el.dataset.rightScroll = String(hasAfter);
          delete el.dataset.leftRightScroll;
          notify(hasBefore ? "left" : hasAfter ? "right" : "none");
        }
      });
    }

    let stopListeners: (() => void) | null = null;

    function bindAuto() {
      const el = host.value;
      if (!el || !props.isEnabled || props.visibility !== "auto") return;
      prev = null;
      checkOverflow();
      el.addEventListener("scroll", checkOverflow, { passive: true });
      const resizeObserver = new ResizeObserver(checkOverflow);
      resizeObserver.observe(el);
      const mutationObserver = new MutationObserver(checkOverflow);
      mutationObserver.observe(el, {
        attributeFilter: ["class", "style"],
        attributes: true,
        characterData: true,
        childList: true,
        subtree: true,
      });
      stopListeners = () => {
        el.removeEventListener("scroll", checkOverflow);
        resizeObserver.disconnect();
        mutationObserver.disconnect();
        if (rafId != null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        prev = null;
      };
    }

    function syncMode() {
      stopListeners?.();
      stopListeners = null;
      const el = host.value;
      if (!el) return;
      if (props.visibility === "auto" && props.isEnabled) {
        bindAuto();
        return;
      }
      applyControlledVisibility(el, props.isEnabled ? props.visibility : "auto", props.orientation);
    }

    onMounted(() => {
      syncMode();
    });
    onBeforeUnmount(() => {
      stopListeners?.();
    });
    watch(
      () => [props.visibility, props.isEnabled, props.orientation, props.offset] as const,
      () => syncMode(),
    );

    const controlledAttrs = computed(() => {
      if (mode.value === "auto") return {};
      const visibility = props.isEnabled ? props.visibility : "none";
      if (visibility === "auto" || visibility === "none") return {};
      if (visibility === "both") {
        return props.orientation === "vertical"
          ? { "data-top-bottom-scroll": "true" as const }
          : { "data-left-right-scroll": "true" as const };
      }
      return { [`data-${visibility}-scroll`]: "true" as const };
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          class: className.value,
          "data-slot": "scroll-shadow",
          "data-orientation": props.orientation,
          "data-scroll-shadow-mode": mode.value,
          "data-scroll-shadow-size": String(props.size),
          ...controlledAttrs.value,
          style: {
            "--scroll-shadow-size": `${props.size}px`,
            "--scroll-shadow-offset": `${props.offset}px`,
            ...(typeof attrs.style === "object" && attrs.style ? (attrs.style as object) : {}),
          },
          ref: (inst: unknown) => {
            const raw = inst as { $el?: HTMLElement } | HTMLElement | null;
            host.value = raw && "$el" in raw ? (raw.$el ?? null) : ((raw as HTMLElement | null) ?? null);
          },
        },
        () => slots.default?.(),
      );
  },
});
