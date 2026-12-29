import {
  computed,
  defineComponent,
  h,
  provide,
  ref,
  useAttrs,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { modalVariants } from "@heroui/styles";
import { CloseButton } from "../close-button";
import { surfaceContextKey, type SurfaceContext } from "../surface";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  OverlayFrame,
  createOverlayController,
  provideOverlayRoot,
  useBackdropController,
  useOverlayRoot,
  useOverlayClose,
  useOverlayDialogRef,
  type UseOverlayStateReturn,
} from "../overlay";
import {
  modalContextKey,
  useModalContext,
  type ModalBackdropVariant,
  type ModalPlacement,
  type ModalScroll,
  type ModalSize,
  type ModalStyleContext,
} from "./context";

let uid = 0;
function nextId(prefix: string) {
  uid += 1;
  return `${prefix}-${uid}`;
}

function useOrCreateModalContext(): ModalStyleContext {
  const existing = useModalContext();
  if (existing) return existing;
  const variant = ref<ModalBackdropVariant>("opaque");
  const scroll = ref<ModalScroll>("inside");
  const size = ref<ModalSize>("md");
  const placement = ref<ModalPlacement>("auto");
  const slots = computed(() =>
    modalVariants({
      variant: variant.value,
      scroll: scroll.value,
      size: size.value,
    }),
  );
  const ctx: ModalStyleContext = {
    slots,
    variant,
    scroll,
    size,
    placement,
    headingId: nextId("hero-modal-title"),
  };
  provide(modalContextKey, ctx);
  return ctx;
}

/* -------------------------------------------------------------------------------------------------
 * Root
 * -----------------------------------------------------------------------------------------------*/
export const ModalRoot = defineComponent({
  name: "HeroModal",
  inheritAttrs: false,
  props: {
    state: {
      type: Object as PropType<UseOverlayStateReturn>,
      default: undefined,
    },
    isOpen: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    defaultOpen: {
      type: Boolean,
      default: false,
    },
  },
  emits: {
    "update:isOpen": (_value: boolean) => true,
    "open-change": (_value: boolean) => true,
    openChange: (_value: boolean) => true,
  },
  setup(props, { emit, slots }) {
    useOrCreateModalContext();
    const controller = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      state: () => props.state,
      onChange: (value) => {
        emit("update:isOpen", value);
        emit("open-change", value);
        emit("openChange", value);
      },
    });
    provideOverlayRoot(controller);
    return () => slots.default?.();
  },
});

/* -------------------------------------------------------------------------------------------------
 * Trigger
 * -----------------------------------------------------------------------------------------------*/
export const ModalTrigger = defineComponent({
  name: "HeroModalTrigger",
  inheritAttrs: false,
  props: {
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "div",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useModalContext();
    const root = useOverlayRoot();
    const isDisabled = computed(() => false);
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => root?.open(),
    });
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
          class: ctx?.slots.value.trigger({ class: normalizeClass(attrs.class) }),
          "aria-expanded": root?.isOpen.value ? "true" : "false",
          ...toHeroDataAttrs({
            slot: "modal-trigger",
            pressed: isPressed.value,
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
          }),
        },
        () => slots.default?.(),
      );
  },
});

/* -------------------------------------------------------------------------------------------------
 * Backdrop
 * -----------------------------------------------------------------------------------------------*/
export const ModalBackdrop = defineComponent({
  name: "HeroModalBackdrop",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<ModalBackdropVariant>,
      default: "opaque",
    },
    isDismissable: {
      type: Boolean,
      default: true,
    },
    isKeyboardDismissDisabled: {
      type: Boolean,
      default: false,
    },
    isOpen: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    defaultOpen: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    state: {
      type: Object as PropType<UseOverlayStateReturn>,
      default: undefined,
    },
    portalContainer: {
      type: Object as PropType<HTMLElement | string | null>,
      default: null,
    },
  },
  emits: {
    "update:isOpen": (_value: boolean) => true,
    "open-change": (_value: boolean) => true,
    openChange: (_value: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateModalContext();
    ctx.variant.value = props.variant;
    const controller = useBackdropController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      state: () => props.state,
      onChange: (value) => {
        emit("update:isOpen", value);
        emit("open-change", value);
        emit("openChange", value);
      },
    });

    return () => {
      ctx.variant.value = props.variant;
      return h(
        OverlayFrame,
        {
          controller,
          isDismissable: props.isDismissable,
          isKeyboardDismissDisabled: props.isKeyboardDismissDisabled,
          portalContainer: props.portalContainer,
          backdropClass: ctx.slots.value.backdrop({ class: normalizeClass(attrs.class) }),
          backdropSlot: "modal-backdrop",
        },
        () => slots.default?.(),
      );
    };
  },
});

/* -------------------------------------------------------------------------------------------------
 * Container
 * -----------------------------------------------------------------------------------------------*/
export const ModalContainer = defineComponent({
  name: "HeroModalContainer",
  inheritAttrs: false,
  props: {
    placement: {
      type: String as PropType<ModalPlacement>,
      default: "auto",
    },
    scroll: {
      type: String as PropType<ModalScroll>,
      default: "inside",
    },
    size: {
      type: String as PropType<ModalSize>,
      default: "md",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateModalContext();

    return () => {
      ctx.placement.value = props.placement;
      ctx.scroll.value = props.scroll;
      ctx.size.value = props.size;
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx.slots.value.container({ class: normalizeClass(attrs.class) }),
          "data-slot": "modal-container",
          "data-placement": props.placement,
        },
        slots.default?.(),
      );
    };
  },
});

/* -------------------------------------------------------------------------------------------------
 * Dialog
 * -----------------------------------------------------------------------------------------------*/
export const ModalDialog = defineComponent({
  name: "HeroModalDialog",
  inheritAttrs: false,
  props: {
    role: {
      type: String,
      default: "dialog",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateModalContext();
    const close = useOverlayClose();
    const dialogRef = useOverlayDialogRef();
    const surface = computed<SurfaceContext>(() => ({ variant: "default" }));
    provide(surfaceContextKey, surface);

    return () => {
      const slotProps = { close: () => close?.() };
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: dialogRef,
          class: ctx.slots.value.dialog({ class: normalizeClass(attrs.class) }),
          "data-slot": "modal-dialog",
          "data-placement": ctx.placement.value,
          role: props.role,
          tabindex: -1,
          "aria-modal": "true",
          "aria-labelledby":
            (attrs["aria-labelledby"] as string | undefined) ?? ctx.headingId,
          "aria-label": attrs["aria-label"],
          "aria-describedby": attrs["aria-describedby"],
        },
        slots.default?.(slotProps) ?? slots.default?.(),
      );
    };
  },
});

function stylePart(
  name: string,
  slotName: string,
  slotKey: "header" | "body" | "footer" | "icon" | "heading",
  tag: string,
  extra?: (ctx: ModalStyleContext) => Record<string, unknown>,
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_props, { slots }) {
      const attrs = useAttrs();
      const ctx = useOrCreateModalContext();
      return () =>
        h(
          tag,
          {
            ...omitClass(attrs as Record<string, unknown>),
            class: ctx.slots.value[slotKey]({ class: normalizeClass(attrs.class) }),
            "data-slot": slotName,
            ...(extra?.(ctx) ?? {}),
          },
          slots.default?.(),
        );
    },
  });
}

export const ModalHeader = stylePart("HeroModalHeader", "modal-header", "header", "div");
export const ModalBody = stylePart("HeroModalBody", "modal-body", "body", "div");
export const ModalFooter = stylePart("HeroModalFooter", "modal-footer", "footer", "div");
export const ModalIcon = stylePart("HeroModalIcon", "modal-icon", "icon", "div");
export const ModalHeading = stylePart(
  "HeroModalHeading",
  "modal-heading",
  "heading",
  "h2",
  (ctx) => ({ id: ctx.headingId }),
);

export const ModalCloseTrigger = defineComponent({
  name: "HeroModalCloseTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateModalContext();
    const close = useOverlayClose();
    return () =>
      h(
        CloseButton,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx.slots.value.closeTrigger({ class: normalizeClass(attrs.class) }),
          "data-slot": "modal-close-trigger",
          slot: "close",
          onPress: () => close?.(),
        },
        () => slots.default?.(),
      );
  },
});

export const Modal = Object.assign(ModalRoot, {
  Root: ModalRoot,
  Trigger: ModalTrigger,
  Backdrop: ModalBackdrop,
  Container: ModalContainer,
  Dialog: ModalDialog,
  Header: ModalHeader,
  Icon: ModalIcon,
  Heading: ModalHeading,
  Body: ModalBody,
  Footer: ModalFooter,
  CloseTrigger: ModalCloseTrigger,
});
