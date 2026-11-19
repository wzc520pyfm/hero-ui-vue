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
import { toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { sheetVariants } from "@heroui/styles";
import { CloseButton } from "../close-button";
import { surfaceContextKey, type SurfaceContext } from "../surface";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  createOverlayController,
  overlayDialogRefKey,
  provideOverlayContent,
  provideOverlayRoot,
  useExitHold,
  useFocusTrap,
  useOverlayClose,
  useOverlayDialogRef,
  useOverlayRoot,
  lockBodyScroll,
  type UseOverlayStateReturn,
} from "../overlay";
import { provideOverlayForceTrigger, provideOverlayPressClose } from "../overlay/context";
import {
  normalizeSnapPoints,
  requireSheetContext,
  sheetContextKey,
  snapToCss,
  useSheetContext,
  type SheetBackdropVariant,
  type SheetPlacement,
  type SheetSnapPoint,
  type SheetStyleContext,
} from "./context";

let uid = 0;
function nextId(prefix: string) {
  uid += 1;
  return `${prefix}-${uid}`;
}

const overlayEmits = {
  "update:isOpen": (_value: boolean) => true,
  "open-change": (_value: boolean) => true,
  openChange: (_value: boolean) => true,
  close: () => true,
  "animation-end": (_open: boolean) => true,
};

function emitOpen(
  emit: (e: "update:isOpen" | "open-change" | "openChange" | "close", value?: boolean) => void,
  value: boolean,
) {
  emit("update:isOpen", value);
  emit("open-change", value);
  emit("openChange", value);
  if (!value) emit("close");
}

function createSheetContext(options: {
  placement: () => SheetPlacement;
  variant?: () => SheetBackdropVariant;
  isDismissable: () => boolean;
  isDetached: () => boolean;
  isNested: boolean;
  snapPoints: () => SheetSnapPoint[] | undefined;
}): SheetStyleContext {
  const placement = ref(options.placement());
  const variant = ref<SheetBackdropVariant>(options.variant?.() ?? "opaque");
  const isDismissable = ref(options.isDismissable());
  const isDetached = ref(options.isDetached());
  const isNested = ref(options.isNested);
  const hasDescendants = ref(false);
  const snapPoints = ref(normalizeSnapPoints(options.snapPoints()));
  const slots = computed(() =>
    sheetVariants({ placement: placement.value, backdrop: variant.value }),
  );
  let openCount = 0;
  return {
    slots,
    placement,
    variant,
    isDismissable,
    isDetached,
    isNested,
    hasDescendants,
    snapPoints,
    headingId: nextId("hero-sheet-title"),
    registerDescendant: (open) => {
      openCount += open ? 1 : -1;
      hasDescendants.value = openCount > 0;
    },
  };
}

export const SheetRoot = defineComponent({
  name: "HeroSheet",
  inheritAttrs: false,
  props: {
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    state: { type: Object as PropType<UseOverlayStateReturn>, default: undefined },
    isDismissable: { type: Boolean, default: true },
    isDetached: { type: Boolean, default: false },
    placement: { type: String as PropType<SheetPlacement>, default: "bottom" },
    snapPoints: { type: Array as PropType<SheetSnapPoint[]>, default: undefined },
    isNested: { type: Boolean, default: false },
  },
  emits: overlayEmits,
  setup(props, { emit, slots }) {
    const parent = useSheetContext();
    if (props.isNested && !parent) {
      throw new Error("Sheet.NestedRoot must be placed in another Sheet");
    }
    const ctx = createSheetContext({
      placement: () => props.placement,
      isDismissable: () => props.isDismissable,
      isDetached: () => props.isDetached,
      isNested: props.isNested || false,
      snapPoints: () => props.snapPoints,
    });
    provide(sheetContextKey, ctx);
    const controller = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      state: () => props.state,
      onChange: (value) => emitOpen(emit, value),
    });
    provideOverlayRoot(controller);
    if (parent) {
      watch(
        () => controller.isOpen.value,
        (open, prev) => {
          if (prev === undefined && !open) return;
          if (open === prev) return;
          parent.registerDescendant(open);
        },
        { immediate: true },
      );
      onBeforeUnmount(() => {
        if (controller.isOpen.value) parent.registerDescendant(false);
      });
    }
    return () => {
      ctx.placement.value = props.placement;
      ctx.isDismissable.value = props.isDismissable;
      ctx.isDetached.value = props.isDetached;
      ctx.isNested.value = props.isNested;
      ctx.snapPoints.value = normalizeSnapPoints(props.snapPoints);
      return slots.default?.();
    };
  },
});

export const SheetNestedRoot = defineComponent({
  name: "HeroSheetNestedRoot",
  inheritAttrs: false,
  props: {
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    isDismissable: { type: Boolean, default: true },
    isDetached: { type: Boolean, default: false },
    placement: { type: String as PropType<SheetPlacement>, default: undefined },
    snapPoints: { type: Array as PropType<SheetSnapPoint[]>, default: undefined },
  },
  emits: overlayEmits,
  setup(props, { emit, slots, attrs }) {
    requireSheetContext();
    return () =>
      h(
        SheetRoot,
        {
          ...attrs,
          ...props,
          placement: props.placement ?? "bottom",
          isNested: true,
          "onUpdate:isOpen": (value: boolean) => emit("update:isOpen", value),
          "onOpen-change": (value: boolean) => emit("open-change", value),
          onOpenChange: (value: boolean) => emit("openChange", value),
          onClose: () => emit("close"),
        },
        () => slots.default?.(),
      );
  },
});

export const SheetTrigger = defineComponent({
  name: "HeroSheetTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    // Official Trigger does not render a DOM node. A pressable child such as
    // Button becomes the trigger for the nearest Sheet root, including when
    // nested inside a parent sheet body.
    provideOverlayForceTrigger();
    return () => slots.default?.();
  },
});

export const SheetClose = defineComponent({
  name: "HeroSheetClose",
  inheritAttrs: false,
  setup(_props, { slots }) {
    provideOverlayPressClose();
    return () => slots.default?.();
  },
});

export const SheetBackdrop = defineComponent({
  name: "HeroSheetBackdrop",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<SheetBackdropVariant>, default: "opaque" },
    isExiting: { type: Boolean, default: undefined },
    portalContainer: { type: Object as PropType<HTMLElement | string | null>, default: null },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useSheetContext();
    const controller = useOverlayRoot();
    if (!controller) return () => null;
    provideOverlayContent();
    const overlayRef = ref<HTMLElement | null>(null);
    const dialogRef = ref<HTMLElement | null>(null);
    provide(overlayDialogRefKey, dialogRef);
    const { present, phase, bind } = useExitHold(controller.isOpen);
    watch(
      () => overlayRef.value,
      (el) => bind(el),
    );
    let unlock: (() => void) | undefined;
    watch(
      () => controller.isOpen.value && ctx?.isNested.value !== true,
      (shouldLock) => {
        unlock?.();
        unlock = undefined;
        // Lock only while this sheet is the open modal. Exit-animation DOM
        // (`data-closed`) and nested sheets do not take another lock.
        if (shouldLock) unlock = lockBodyScroll();
      },
      { immediate: true },
    );
    onBeforeUnmount(() => unlock?.());
    useFocusTrap(dialogRef, present);

    function onDocumentKeydown(event: KeyboardEvent) {
      if (!controller.isOpen.value) return;
      if (event.key === "Escape" && ctx?.isDismissable.value !== false) {
        event.preventDefault();
        event.stopPropagation();
        controller.close();
      }
    }
    if (typeof document !== "undefined") {
      document.addEventListener("keydown", onDocumentKeydown);
      onBeforeUnmount(() => document.removeEventListener("keydown", onDocumentKeydown));
    }

    return () => {
      if (ctx) ctx.variant.value = props.variant;
      if (!present.value) return null;
      const presence = toHeroDataAttrs({
        entering: phase.value === "entering",
        exiting: phase.value === "exiting",
      });
      const slotsMap = ctx?.slots.value;
      const backdrop = h("div", {
        class: slotsMap?.backdrop(),
        "data-slot": "sheet-backdrop",
        ...presence,
        onClick: (event: MouseEvent) => {
          event.stopPropagation();
          if (ctx?.isDismissable.value !== false && event.target === event.currentTarget) {
            controller.close();
          }
        },
      });
      const content = h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: overlayRef,
          class: slotsMap?.overlay({ class: normalizeClass(attrs.class) }),
          "data-slot": "sheet-overlay",
          "data-closed": controller.isOpen.value ? undefined : "",
          "aria-hidden": controller.isOpen.value ? undefined : "true",
          ...presence,
        },
        [backdrop, slots.default?.()],
      );
      return h(Teleport, { to: props.portalContainer ?? "body" }, content);
    };
  },
});

export const SheetContent = defineComponent({
  name: "HeroSheetContent",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useSheetContext();
    return () => {
      const first = ctx?.snapPoints.value?.[0];
      const style: Record<string, string> = {};
      if (first != null) style.height = snapToCss(first);
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.value.content({ class: normalizeClass(attrs.class) }),
          "data-slot": "sheet-content",
          "data-placement": ctx?.placement.value,
          "data-detached": ctx?.isDetached.value ? "" : undefined,
          "data-snap-points": ctx?.snapPoints.value?.length ? "" : undefined,
          "data-has-descendants": ctx?.hasDescendants.value ? "" : undefined,
          style: { ...style, ...(attrs.style as object | undefined) },
        },
        slots.default?.(),
      );
    };
  },
});

export const SheetDialog = defineComponent({
  name: "HeroSheetDialog",
  inheritAttrs: false,
  props: {
    role: { type: String, default: "dialog" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = useSheetContext();
    const close = useOverlayClose();
    const dialogRef = useOverlayDialogRef();
    const surface = computed<SurfaceContext>(() => ({ variant: "default" }));
    provide(surfaceContextKey, surface);
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: dialogRef,
          class: ctx?.slots.value.dialog({ class: normalizeClass(attrs.class) }),
          "data-slot": "sheet-dialog",
          "data-placement": ctx?.placement.value,
          "data-detached": ctx?.isDetached.value ? "" : undefined,
          role: props.role,
          tabindex: -1,
          "aria-modal": "true",
          "aria-labelledby": (attrs["aria-labelledby"] as string | undefined) ?? ctx?.headingId,
          "aria-label": attrs["aria-label"],
          "aria-describedby": attrs["aria-describedby"],
        },
        slots.default?.({ close: () => close?.() }) ?? slots.default?.(),
      );
  },
});

function stylePart(
  name: string,
  slotName: string,
  slotKey: "header" | "body" | "footer" | "heading",
  tag: string,
  extra?: (ctx: SheetStyleContext) => Record<string, unknown>,
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_props, { slots }) {
      const attrs = useAttrs();
      const ctx = useSheetContext();
      return () =>
        h(
          tag,
          {
            ...omitClass(attrs as Record<string, unknown>),
            class: ctx?.slots.value[slotKey]({ class: normalizeClass(attrs.class) }),
            "data-slot": slotName,
            ...(ctx && extra ? extra(ctx) : {}),
          },
          slots.default?.(),
        );
    },
  });
}

export const SheetHeader = stylePart("HeroSheetHeader", "sheet-header", "header", "div");
export const SheetBody = stylePart("HeroSheetBody", "sheet-body", "body", "div");
export const SheetFooter = stylePart("HeroSheetFooter", "sheet-footer", "footer", "div");
export const SheetHeading = stylePart(
  "HeroSheetHeading",
  "sheet-heading",
  "heading",
  "h2",
  (ctx) => ({ id: ctx.headingId }),
);

export const SheetHandle = defineComponent({
  name: "HeroSheetHandle",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useSheetContext();
    const close = useOverlayClose();
    let start = 0;
    let dragging = false;
    function onPointerDown(event: PointerEvent) {
      if (ctx?.isDismissable.value === false || event.button !== 0) return;
      dragging = true;
      start = event.clientY;
      (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    }
    function onPointerUp(event: PointerEvent) {
      if (!dragging) return;
      dragging = false;
      const delta = event.clientY - start;
      const placement = ctx?.placement.value ?? "bottom";
      const dismiss =
        (placement === "bottom" && delta > 48) || (placement === "top" && delta < -48);
      if (dismiss) close?.();
    }
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.value.handle({ class: normalizeClass(attrs.class) }),
          "data-slot": "sheet-handle",
          "data-sheet-handle": "",
          "aria-hidden": "true",
          onPointerdown: onPointerDown,
          onPointerup: onPointerUp,
        },
        slots.default?.() ??
          h("span", {
            class: ctx?.slots.value.handleBar(),
            "data-slot": "sheet-handle-bar",
          }),
      );
  },
});

export const SheetCloseTrigger = defineComponent({
  name: "HeroSheetCloseTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = useSheetContext();
    const close = useOverlayClose();
    return () =>
      h(
        CloseButton,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.value.closeTrigger({ class: normalizeClass(attrs.class) }),
          "data-slot": "sheet-close-trigger",
          slot: "close",
          onPress: () => close?.(),
        },
        () => slots.default?.(),
      );
  },
});

export const Sheet = Object.assign(SheetRoot, {
  Root: SheetRoot,
  NestedRoot: SheetNestedRoot,
  Trigger: SheetTrigger,
  Close: SheetClose,
  Backdrop: SheetBackdrop,
  Content: SheetContent,
  Dialog: SheetDialog,
  Handle: SheetHandle,
  CloseTrigger: SheetCloseTrigger,
  Header: SheetHeader,
  Heading: SheetHeading,
  Body: SheetBody,
  Footer: SheetFooter,
});
