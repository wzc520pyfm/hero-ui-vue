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
  useSheetContext,
  type SheetBackdropVariant,
  type SheetPlacement,
  type SheetSnapPoint,
  type SheetStyleContext,
} from "./context";
import {
  clampSheetSize,
  prefersReducedSheetMotion,
  settleSheetSnap,
  sheetBackdropFade,
  sheetGrowSign,
  sheetSnapGeometry,
  snapSizeToCss,
} from "./sheet-snap";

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
    snapSize: ref<number | null>(null),
    snapExpanded: ref(false),
    snapDragging: ref(false),
    snapFade: ref(0),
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
    watch(
      () =>
        `${controller.isOpen.value}|${(normalizeSnapPoints(props.snapPoints) ?? []).join("|")}`,
      () => {
        ctx.snapSize.value = null;
        ctx.snapExpanded.value = false;
        ctx.snapDragging.value = false;
        ctx.snapFade.value = 0;
      },
    );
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
      const placement = ctx?.placement.value ?? "bottom";
      const hasSnaps = !!ctx?.snapPoints.value?.length;
      const horizontal = placement === "left" || placement === "right";
      const backdropStyle: Record<string, string> = {};
      const overlayStyle: Record<string, string> = {};
      // Both snap and plain sheets sit in a viewport flex stage. A static overlay
      // grows with the body, so max-height never becomes a scrollport.
      overlayStyle.position = "fixed";
      // Longhands, not `inset`. happy-dom drops `inset` when it serializes style,
      // and a fixed overlay without edges shrinks to its content.
      overlayStyle.top = "0";
      overlayStyle.right = "0";
      overlayStyle.bottom = "0";
      overlayStyle.left = "0";
      overlayStyle.display = "flex";
      overlayStyle.flexDirection = horizontal ? "row" : "column";
      overlayStyle.justifyContent =
        placement === "top" || placement === "left" ? "flex-start" : "flex-end";
      backdropStyle.position = "absolute";
      backdropStyle.inset = "0";
      if (hasSnaps) {
        const fade = ctx?.snapFade.value ?? 0;
        backdropStyle.opacity = String(fade);
        if (props.variant === "opaque") backdropStyle.backgroundColor = "var(--backdrop)";
        else if (props.variant === "blur") {
          backdropStyle.backgroundColor = "color-mix(in oklab, var(--background) 1%, transparent)";
          backdropStyle.backdropFilter = "blur(4px)";
        }
      } else {
        // Center a max-width sheet. Snap sheets keep their previous cross-axis
        // stretch so an explicit detent still fills the snap box.
        overlayStyle.alignItems = "center";
        if (ctx?.isNested.value !== true) {
          if (props.variant === "opaque") backdropStyle.backgroundColor = "var(--backdrop)";
          else if (props.variant === "blur") {
            backdropStyle.backgroundColor = "color-mix(in oklab, var(--background) 1%, transparent)";
            backdropStyle.backdropFilter = "blur(4px)";
          }
        }
      }
      const backdrop = h("div", {
        class: slotsMap?.backdrop(),
        "data-slot": "sheet-backdrop",
        ...presence,
        style: backdropStyle,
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
          style: overlayStyle,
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
      const placement = ctx?.placement.value ?? "bottom";
      const geometry = sheetSnapGeometry(placement, !!ctx?.isDetached.value, ctx?.snapPoints.value);
      const style: Record<string, string> = {};
      const hasDetents = geometry.detents.length > 0;
      if (hasDetents) {
        const size = ctx?.snapSize.value ?? geometry.detents[0];
        const property = geometry.axis === "x" ? "width" : "height";
        style[property] = snapSizeToCss(size);
        style.flexShrink = "0";
        style.display = "flex";
        style.flexDirection = geometry.axis === "x" ? "row" : "column";
        style.minHeight = "0";
        style.minWidth = "0";
        if (geometry.axis === "x") style.height = "100%";
        if (!ctx?.snapDragging.value && !prefersReducedSheetMotion()) {
          style.transition = `${property} 500ms cubic-bezier(0.32, 0.72, 0, 1)`;
        }
      } else {
        // A plain sheet is a column (or row) flex item capped by max-height.
        // The dialog then fills that cap instead of growing with the body.
        style.display = "flex";
        style.flexDirection = geometry.axis === "x" ? "row" : "column";
        style.minHeight = "0";
        style.minWidth = "0";
        if (geometry.axis === "x") style.height = "100%";
      }
      // React Aria sets data-expanded once the whole sheet is revealed. A sheet
      // without snap points opens at that detent. A snap sheet reaches it only
      // at the implicit full size, which is when the body is allowed to scroll.
      const expanded = hasDetents ? ctx?.snapExpanded.value === true : true;
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.value.content({ class: normalizeClass(attrs.class) }),
          "data-slot": "sheet-content",
          "data-placement": ctx?.placement.value,
          "data-detached": ctx?.isDetached.value ? "" : undefined,
          "data-snap-points": ctx?.snapPoints.value?.length ? "" : undefined,
          "data-expanded": expanded ? "true" : undefined,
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
    return () => {
      const placement = ctx?.placement.value ?? "bottom";
      const geometry = sheetSnapGeometry(placement, !!ctx?.isDetached.value, ctx?.snapPoints.value);
      // React Aria's sheet dialog is always height/width 100% of the content box.
      // Overscroll padding sits outside that box. Snap sheets also flex-fill the
      // detent so the opaque surface has no gap under the snap height.
      const fill: Record<string, string> =
        geometry.detents.length > 0
          ? { height: "100%", width: "100%", flex: "1 1 auto", minHeight: "0", minWidth: "0" }
          : { height: "100%", width: "100%", maxHeight: "100%", flex: "1 1 auto", minHeight: "0", minWidth: "0" };
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: dialogRef,
          class: ctx?.slots.value.dialog({ class: normalizeClass(attrs.class) }),
          style: { ...fill, ...(attrs.style as object | undefined) },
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
    };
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
    let drag: {
      pointerId: number;
      startY: number;
      originPoint: number;
      originSize: number;
      lastPoint: number;
      lastTime: number;
      growVelocity: number;
      hasSnaps: boolean;
      placement: SheetPlacement;
    } | null = null;

    function geometry() {
      const placement = ctx?.placement.value ?? "bottom";
      return sheetSnapGeometry(placement, !!ctx?.isDetached.value, ctx?.snapPoints.value);
    }

    function clearDrag(event: PointerEvent) {
      const handle = event.currentTarget as HTMLElement | null;
      if (handle?.hasPointerCapture?.(event.pointerId)) handle.releasePointerCapture(event.pointerId);
      drag = null;
      if (ctx) ctx.snapDragging.value = false;
    }

    function onPointerDown(event: PointerEvent) {
      if (event.button !== 0 || drag) return;
      const current = geometry();
      const hasSnaps = current.detents.length > 0;
      if (!hasSnaps && ctx?.isDismissable.value === false) return;
      const point = current.axis === "x" ? event.clientX : event.clientY;
      drag = {
        pointerId: event.pointerId,
        startY: event.clientY,
        originPoint: point,
        originSize: ctx?.snapSize.value ?? current.detents[0] ?? 0,
        lastPoint: point,
        lastTime: event.timeStamp,
        growVelocity: 0,
        hasSnaps,
        placement: current.placement,
      };
      if (ctx) ctx.snapDragging.value = true;
      (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
      if (hasSnaps) event.preventDefault();
    }

    function onPointerMove(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.pointerId || !drag.hasSnaps || !ctx) return;
      const current = geometry();
      const point = current.axis === "x" ? event.clientX : event.clientY;
      const elapsed = event.timeStamp - drag.lastTime;
      const sign = sheetGrowSign(drag.placement);
      if (elapsed > 0) drag.growVelocity = (sign * (point - drag.lastPoint)) / elapsed;
      drag.lastPoint = point;
      drag.lastTime = event.timeStamp;
      const size = clampSheetSize(drag.originSize + sign * (point - drag.originPoint), current.viewport);
      ctx.snapSize.value = size;
      ctx.snapExpanded.value = current.viewport > 0 && size >= current.viewport - 0.5;
      ctx.snapFade.value = sheetBackdropFade(size, current.detents, current.viewport);
    }

    function finishDrag(event: PointerEvent, cancelled: boolean) {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const state = drag;
      clearDrag(event);
      if (!state.hasSnaps) {
        if (cancelled || ctx?.isDismissable.value === false) return;
        const delta = event.clientY - state.startY;
        const dismiss =
          (state.placement === "bottom" && delta > 48) || (state.placement === "top" && delta < -48);
        if (dismiss) close?.();
        return;
      }
      if (!ctx) return;
      const current = geometry();
      if (cancelled) {
        ctx.snapSize.value = state.originSize;
        ctx.snapExpanded.value = current.viewport > 0 && state.originSize >= current.viewport - 0.5;
        ctx.snapFade.value = sheetBackdropFade(state.originSize, current.detents, current.viewport);
        return;
      }
      const settled = settleSheetSnap({
        detents: current.detents,
        current: ctx.snapSize.value ?? state.originSize,
        growVelocity: state.growVelocity,
        viewport: current.viewport,
        isDismissable: ctx.isDismissable.value !== false,
      });
      if (settled.dismiss) {
        close?.();
        return;
      }
      ctx.snapSize.value = settled.size;
      ctx.snapExpanded.value = settled.expanded;
      ctx.snapFade.value = settled.fade;
    }

    onBeforeUnmount(() => {
      drag = null;
      if (ctx) ctx.snapDragging.value = false;
    });

    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.value.handle({ class: normalizeClass(attrs.class) }),
          "data-slot": "sheet-handle",
          "data-sheet-handle": "",
          "data-dragging": ctx?.snapDragging.value ? "" : undefined,
          "aria-hidden": "true",
          onPointerdown: onPointerDown,
          onPointermove: onPointerMove,
          onPointerup: (event: PointerEvent) => finishDrag(event, false),
          onPointercancel: (event: PointerEvent) => finishDrag(event, true),
          onLostpointercapture: (event: PointerEvent) => finishDrag(event, true),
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
