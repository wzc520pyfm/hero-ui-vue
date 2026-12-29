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
import { drawerVariants } from "@heroui/styles";
import { CloseButton } from "../close-button";
import { surfaceContextKey, type SurfaceContext } from "../surface";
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
  drawerContextKey,
  useDrawerContext,
  type DrawerBackdropVariant,
  type DrawerPlacement,
  type DrawerStyleContext,
} from "./context";
import { useDrawerDrag } from "./use-drawer-drag";

let uid = 0;
function nextId(prefix: string) {
  uid += 1;
  return `${prefix}-${uid}`;
}

function useOrCreateDrawerContext(): DrawerStyleContext {
  const existing = useDrawerContext();
  if (existing) return existing;
  const variant = ref<DrawerBackdropVariant>("opaque");
  const placement = ref<DrawerPlacement>("bottom");
  const isDismissable = ref(true);
  const slots = computed(() =>
    drawerVariants({ variant: variant.value, placement: placement.value }),
  );
  const ctx: DrawerStyleContext = {
    slots,
    variant,
    placement,
    isDismissable,
    headingId: nextId("hero-drawer-title"),
  };
  provide(drawerContextKey, ctx);
  return ctx;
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

export const DrawerRoot = defineComponent({
  name: "HeroDrawer",
  inheritAttrs: false,
  props: {
    state: { type: Object as PropType<UseOverlayStateReturn>, default: undefined },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
  },
  emits: overlayEmits,
  setup(props, { emit, slots }) {
    useOrCreateDrawerContext();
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

export const DrawerTrigger = defineComponent({
  name: "HeroDrawerTrigger",
  inheritAttrs: false,
  props: {
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useDrawerContext();
    const root = useOverlayRoot();
    const isDisabled = computed(() => false);
    const { isPressed, pressProps } = usePress({ isDisabled, onPress: () => root?.open() });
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
            slot: "drawer-trigger",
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

export const DrawerBackdrop = defineComponent({
  name: "HeroDrawerBackdrop",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<DrawerBackdropVariant>, default: "opaque" },
    isDismissable: { type: Boolean, default: true },
    isKeyboardDismissDisabled: { type: Boolean, default: false },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    state: { type: Object as PropType<UseOverlayStateReturn>, default: undefined },
    portalContainer: { type: Object as PropType<HTMLElement | string | null>, default: null },
  },
  emits: overlayEmits,
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateDrawerContext();
    const controller = useBackdropController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      state: () => props.state,
      onChange: (value) => emitOpen(emit, value),
    });
    return () => {
      ctx.variant.value = props.variant;
      ctx.isDismissable.value = props.isDismissable;
      return h(
        OverlayFrame,
        {
          controller,
          isDismissable: props.isDismissable,
          isKeyboardDismissDisabled: props.isKeyboardDismissDisabled,
          portalContainer: props.portalContainer,
          backdropClass: ctx.slots.value.backdrop({ class: normalizeClass(attrs.class) }),
          backdropSlot: "drawer-backdrop",
        },
        () => slots.default?.(),
      );
    };
  },
});

export const DrawerContent = defineComponent({
  name: "HeroDrawerContent",
  inheritAttrs: false,
  props: {
    placement: { type: String as PropType<DrawerPlacement>, default: "bottom" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateDrawerContext();
    return () => {
      ctx.placement.value = props.placement;
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx.slots.value.content({ class: normalizeClass(attrs.class) }),
          "data-slot": "drawer-content",
          "data-placement": props.placement,
        },
        slots.default?.(),
      );
    };
  },
});

export const DrawerDialog = defineComponent({
  name: "HeroDrawerDialog",
  inheritAttrs: false,
  props: {
    role: { type: String, default: "dialog" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateDrawerContext();
    const close = useOverlayClose();
    const dialogRef = useOverlayDialogRef() ?? ref<HTMLElement | null>(null);
    const localRef = ref<HTMLElement | null>(null);
    const { dragHandlers } = useDrawerDrag(
      computed({
        get: () => localRef.value ?? dialogRef.value,
        set: (el) => {
          localRef.value = el;
          if (dialogRef && "value" in dialogRef) dialogRef.value = el;
        },
      }) as never,
      ctx.placement,
      ctx.isDismissable,
      () => close?.(),
    );
    const surface = computed<SurfaceContext>(() => ({ variant: "default" }));
    provide(surfaceContextKey, surface);
    return () => {
      const slotProps = { close: () => close?.() };
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: (el: unknown) => {
            const node = el as HTMLElement | null;
            localRef.value = node;
            if (dialogRef) dialogRef.value = node;
          },
          class: ctx.slots.value.dialog({ class: normalizeClass(attrs.class) }),
          "data-slot": "drawer-dialog",
          "data-placement": ctx.placement.value,
          role: props.role,
          tabindex: -1,
          "aria-modal": "true",
          "aria-labelledby": (attrs["aria-labelledby"] as string | undefined) ?? ctx.headingId,
          "aria-label": attrs["aria-label"],
          "aria-describedby": attrs["aria-describedby"],
          style: ctx.isDismissable.value
            ? { touchAction: "none", ...(attrs.style as object | undefined) }
            : attrs.style,
          ...dragHandlers(),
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
  extra?: (ctx: DrawerStyleContext) => Record<string, unknown>,
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_props, { slots }) {
      const attrs = useAttrs();
      const ctx = useOrCreateDrawerContext();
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

export const DrawerHeader = stylePart("HeroDrawerHeader", "drawer-header", "header", "div");
export const DrawerFooter = stylePart("HeroDrawerFooter", "drawer-footer", "footer", "div");
export const DrawerHeading = stylePart(
  "HeroDrawerHeading",
  "drawer-heading",
  "heading",
  "h2",
  (ctx) => ({ id: ctx.headingId }),
);

export const DrawerBody = defineComponent({
  name: "HeroDrawerBody",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateDrawerContext();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx.slots.value.body({ class: normalizeClass(attrs.class) }),
          "data-slot": "drawer-body",
          style: { touchAction: "pan-y", ...(attrs.style as object | undefined) },
        },
        slots.default?.(),
      );
  },
});

export const DrawerHandle = defineComponent({
  name: "HeroDrawerHandle",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateDrawerContext();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx.slots.value.handle({ class: normalizeClass(attrs.class) }),
          "data-slot": "drawer-handle",
          "aria-hidden": "true",
        },
        slots.default?.() ?? h("div", { "data-slot": "drawer-handle-bar" }),
      );
  },
});

export const DrawerCloseTrigger = defineComponent({
  name: "HeroDrawerCloseTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useOrCreateDrawerContext();
    const close = useOverlayClose();
    return () =>
      h(
        CloseButton,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx.slots.value.closeTrigger({ class: normalizeClass(attrs.class) }),
          "data-slot": "drawer-close-trigger",
          slot: "close",
          onPress: () => close?.(),
        },
        () => slots.default?.(),
      );
  },
});

export const Drawer = Object.assign(DrawerRoot, {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Backdrop: DrawerBackdrop,
  Content: DrawerContent,
  Dialog: DrawerDialog,
  Handle: DrawerHandle,
  CloseTrigger: DrawerCloseTrigger,
  Header: DrawerHeader,
  Heading: DrawerHeading,
  Body: DrawerBody,
  Footer: DrawerFooter,
});
