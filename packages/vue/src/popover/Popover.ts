import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  provide,
  ref,
  Teleport,
  useAttrs,
  watch,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { popoverVariants } from "@heroui/styles";
import { surfaceContextKey, type SurfaceContext } from "../surface";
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

const slotsMap = popoverVariants();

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

export const PopoverRoot = defineComponent({
  name: "HeroPopover",
  inheritAttrs: false,
  props: {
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
    });
    provideOverlayRoot(controller);
    return () => slots.default?.();
  },
});

export const PopoverTrigger = defineComponent({
  name: "HeroPopoverTrigger",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const root = useOverlayRoot();
    provideOverlayForceTrigger();
    const isDisabled = computed(() => false);
    const { isPressed, pressProps } = usePress({ isDisabled, onPress: () => root?.toggle() });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: props.as,
          role: "button",
          tabindex: 0,
          class: slotsMap.trigger({ class: normalizeClass(attrs.class) }),
          ...toHeroDataAttrs({
            slot: "popover-trigger",
            pressed: isPressed.value,
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
          }),
          ref: (el: unknown) => {
            const node = el as { $el?: HTMLElement } | HTMLElement | null;
            const dom =
              node && typeof node === "object" && "$el" in node
                ? node.$el
                : (node as HTMLElement | null);
            if (dom instanceof HTMLElement && root) root.triggerEl.value = dom;
          },
        },
        () => slots.default?.(),
      );
  },
});

export const PopoverContent = defineComponent({
  name: "HeroPopoverContent",
  inheritAttrs: false,
  props: {
    placement: { type: String as PropType<OverlayPlacement>, default: "bottom" },
    offset: { type: Number, default: 8 },
    shouldFlip: { type: Boolean, default: true },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    portalContainer: { type: Object as PropType<HTMLElement | string | null>, default: null },
  },
  emits: overlayEmits,
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const parent = useOverlayRoot();
    const local = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      onChange: (value) => emitOpen(emit, value),
    });
    const controller =
      props.isOpen !== undefined || props.defaultOpen !== undefined || !parent ? local : parent;
    provideOverlayContent();
    const floating = ref<HTMLElement | null>(null);
    const { present, phase, bind } = useExitHold(controller.isOpen);
    watch(
      () => floating.value,
      (el) => bind(el),
    );
    useAnchorPosition({
      trigger: controller.triggerEl,
      floating,
      placement: computed(() => props.placement),
      offset: computed(() => props.offset),
      shouldFlip: computed(() => props.shouldFlip),
      active: present,
    });

    function onDocumentPointer(event: MouseEvent) {
      if (!controller.isOpen.value) return;
      const target = event.target as Node | null;
      if (!target) return;
      if (floating.value?.contains(target)) return;
      if (controller.triggerEl.value?.contains(target)) return;
      controller.close();
    }
    function onKeydown(event: KeyboardEvent) {
      if (!controller.isOpen.value) return;
      if (event.key === "Escape") {
        event.preventDefault();
        controller.close();
      }
    }
    if (typeof document !== "undefined") {
      document.addEventListener("mousedown", onDocumentPointer, true);
      document.addEventListener("keydown", onKeydown);
      onBeforeUnmount(() => {
        document.removeEventListener("mousedown", onDocumentPointer, true);
        document.removeEventListener("keydown", onKeydown);
      });
    }

    const surface = computed<SurfaceContext>(() => ({ variant: "default" }));
    provide(surfaceContextKey, surface);

    return () => {
      if (!present.value) return null;
      const presence = toHeroDataAttrs({
        entering: phase.value === "entering",
        exiting: phase.value === "exiting",
      });
      const content = h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: floating,
          class: slotsMap.base({ class: normalizeClass(attrs.class) }),
          "data-slot": "popover",
          "data-placement": props.placement,
          ...presence,
        },
        slots.default?.(),
      );
      return h(Teleport, { to: props.portalContainer ?? "body" }, content);
    };
  },
});

export const PopoverDialog = defineComponent({
  name: "HeroPopoverDialog",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: slotsMap.dialog({ class: normalizeClass(attrs.class) }),
          "data-slot": "popover-dialog",
          role: "dialog",
        },
        slots.default?.(),
      );
  },
});

export const PopoverHeading = defineComponent({
  name: "HeroPopoverHeading",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    return () =>
      h(
        "h2",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: slotsMap.heading({ class: normalizeClass(attrs.class) }),
          "data-slot": "popover-heading",
        },
        slots.default?.(),
      );
  },
});

function defaultArrow(slot: string) {
  return h(
    "svg",
    {
      "data-slot": slot,
      fill: "none",
      height: "12",
      viewBox: "0 0 12 12",
      width: "12",
      xmlns: "http://www.w3.org/2000/svg",
    },
    h("path", { d: "M0 0C5.48483 8 6.5 8 12 0Z" }),
  );
}

export const PopoverArrow = defineComponent({
  name: "HeroPopoverArrow",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: normalizeClass(attrs.class),
          "data-slot": "popover-overlay-arrow-group",
        },
        slots.default?.() ?? defaultArrow("popover-overlay-arrow"),
      );
  },
});

export const Popover = Object.assign(PopoverRoot, {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Dialog: PopoverDialog,
  Heading: PopoverHeading,
  Arrow: PopoverArrow,
});
