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
import { alertDialogVariants } from "@heroui/styles";
import { CloseButton } from "../close-button";
import { DangerIcon, InfoIcon, SuccessIcon, WarningIcon } from "../icons";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  OverlayFrame,
  createOverlayController,
  provideOverlayRoot,
  useBackdropController,
  useOverlayClose,
  useOverlayDialogRef,
  useOverlayRoot,
  type UseOverlayStateReturn,
} from "../overlay";
import {
  alertDialogContextKey,
  useAlertDialogContext,
  type AlertDialogBackdropVariant,
  type AlertDialogPlacement,
  type AlertDialogSize,
  type AlertDialogStatus,
  type AlertDialogStyleContext,
} from "./context";

let uid = 0;
function nextId(prefix: string) {
  uid += 1;
  return `${prefix}-${uid}`;
}

function defaultStatusIcon(status: AlertDialogStatus) {
  switch (status) {
    case "success":
      return SuccessIcon({ "data-slot": "alert-dialog-default-icon" });
    case "warning":
      return WarningIcon({ "data-slot": "alert-dialog-default-icon" });
    case "danger":
      return DangerIcon({ "data-slot": "alert-dialog-default-icon" });
    default:
      return InfoIcon({ "data-slot": "alert-dialog-default-icon" });
  }
}

function useOrCreateAlertDialogContext(): AlertDialogStyleContext {
  const existing = useAlertDialogContext();
  if (existing) return existing;
  const variant = ref<AlertDialogBackdropVariant>("opaque");
  const size = ref<AlertDialogSize>("md");
  const placement = ref<AlertDialogPlacement>("auto");
  const slots = computed(() =>
    alertDialogVariants({
      variant: variant.value,
      size: size.value,
    }),
  );
  const ctx: AlertDialogStyleContext = {
    slots,
    variant,
    size,
    placement,
    headingId: nextId("hero-alert-dialog-title"),
  };
  provide(alertDialogContextKey, ctx);
  return ctx;
}

export const AlertDialogRoot = defineComponent({
  name: "HeroAlertDialog",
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
    useOrCreateAlertDialogContext();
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

export const AlertDialogTrigger = defineComponent({
  name: "HeroAlertDialogTrigger",
  inheritAttrs: false,
  props: {
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "div",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useAlertDialogContext();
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
            slot: "alert-dialog-trigger",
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

export const AlertDialogBackdrop = defineComponent({
  name: "HeroAlertDialogBackdrop",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<AlertDialogBackdropVariant>,
      default: "opaque",
    },
    isDismissable: {
      type: Boolean,
      default: false,
    },
    isKeyboardDismissDisabled: {
      type: Boolean,
      default: true,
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
    const ctx = useOrCreateAlertDialogContext();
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
          backdropSlot: "alert-dialog-backdrop",
        },
        () => slots.default?.(),
      );
    };
  },
});

export const AlertDialogContainer = defineComponent({
  name: "HeroAlertDialogContainer",
  inheritAttrs: false,
  props: {
    placement: {
      type: String as PropType<AlertDialogPlacement>,
      default: "auto",
    },
    size: {
      type: String as PropType<AlertDialogSize>,
      default: "md",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateAlertDialogContext();
    return () => {
      ctx.placement.value = props.placement;
      ctx.size.value = props.size;
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx.slots.value.container({ class: normalizeClass(attrs.class) }),
          "data-slot": "alert-dialog-container",
          "data-placement": props.placement,
        },
        slots.default?.(),
      );
    };
  },
});

export const AlertDialogDialog = defineComponent({
  name: "HeroAlertDialogDialog",
  inheritAttrs: false,
  props: {
    role: {
      type: String,
      default: "alertdialog",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateAlertDialogContext();
    const close = useOverlayClose();
    const dialogRef = useOverlayDialogRef();
    return () => {
      const slotProps = { close: () => close?.() };
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: dialogRef,
          class: ctx.slots.value.dialog({ class: normalizeClass(attrs.class) }),
          "data-slot": "alert-dialog-dialog",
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
  slotKey: "header" | "body" | "footer" | "heading",
  tag: string,
  extra?: (ctx: AlertDialogStyleContext) => Record<string, unknown>,
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_props, { slots }) {
      const attrs = useAttrs();
      const ctx = useOrCreateAlertDialogContext();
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

export const AlertDialogHeader = stylePart(
  "HeroAlertDialogHeader",
  "alert-dialog-header",
  "header",
  "div",
);
export const AlertDialogBody = stylePart(
  "HeroAlertDialogBody",
  "alert-dialog-body",
  "body",
  "div",
);
export const AlertDialogFooter = stylePart(
  "HeroAlertDialogFooter",
  "alert-dialog-footer",
  "footer",
  "div",
);
export const AlertDialogHeading = stylePart(
  "HeroAlertDialogHeading",
  "alert-dialog-heading",
  "heading",
  "h2",
  (ctx) => ({ id: ctx.headingId }),
);

export const AlertDialogIcon = defineComponent({
  name: "HeroAlertDialogIcon",
  inheritAttrs: false,
  props: {
    status: {
      type: String as PropType<AlertDialogStatus>,
      default: "danger",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slotsFromStatus = computed(() => alertDialogVariants({ status: props.status }));
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: slotsFromStatus.value.icon({ class: normalizeClass(attrs.class) }),
          "data-slot": "alert-dialog-icon",
        },
        slots.default?.() ?? defaultStatusIcon(props.status),
      );
  },
});

export const AlertDialogCloseTrigger = defineComponent({
  name: "HeroAlertDialogCloseTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateAlertDialogContext();
    const close = useOverlayClose();
    return () =>
      h(
        CloseButton,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx.slots.value.closeTrigger({ class: normalizeClass(attrs.class) }),
          "data-slot": "alert-dialog-close-trigger",
          slot: "close",
          onPress: () => close?.(),
        },
        () => slots.default?.(),
      );
  },
});

export const AlertDialog = Object.assign(AlertDialogRoot, {
  Root: AlertDialogRoot,
  Trigger: AlertDialogTrigger,
  Backdrop: AlertDialogBackdrop,
  Container: AlertDialogContainer,
  Dialog: AlertDialogDialog,
  Header: AlertDialogHeader,
  Icon: AlertDialogIcon,
  Heading: AlertDialogHeading,
  Body: AlertDialogBody,
  Footer: AlertDialogFooter,
  CloseTrigger: AlertDialogCloseTrigger,
});
