import {
  computed,
  defineComponent,
  h,
  inject,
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
  useOverlayViewportStyle,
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
  SHEET_PANEL_DRAG_SLOP,
  sheetBackdropFade,
  sheetBodyConsumesSwipe,
  sheetGrowSign,
  sheetSnapGeometry,
  snapSizeToCss,
} from "./sheet-snap";
import { sheetStackIndexKey, useSheetStackIndex } from "./sheet-stack";

let uid = 0;
function nextId(prefix: string) {
  uid += 1;
  return `${prefix}-${uid}`;
}

function stackAttr(index: number | null): string | undefined {
  return index == null ? undefined : String(index);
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
    const viewportStyle = useOverlayViewportStyle({ sheet: true });
    const { present, phase, bind } = useExitHold(controller.isOpen);
    // React Aria registers the overlay while its DOM is mounted, including the
    // exit hold, and numbers that list from the bottom. @heroui/styles 3.2.8
    // paints opaque/blur only at data-stack-index="0". z-index stays on
    // .sheet__overlay (z-index: var(--z-index-overlay)), shared with Modal.
    // `isExiting` keeps the closed sheet mounted after this hold, but that
    // retained sheet is no longer in the stack.
    const stackIndex = useSheetStackIndex(present);
    const hasOpened = ref(controller.isOpen.value);
    watch(
      () => controller.isOpen.value,
      (open) => {
        if (open) hasOpened.value = true;
      },
    );
    provide(sheetStackIndexKey, stackIndex);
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
      const closed = !controller.isOpen.value;
      // Official Backdrop `isExiting` retains the closed tree after the exit.
      // RAC keeps that node and scrolls it out of the scrollport, which detaches
      // the stack ref. This port has no scrollport, so the same node stays
      // mounted and is hidden until the flag is cleared. The overlay stays
      // position: fixed; retention does not need the scrollport wrapper.
      const retained = props.isExiting === true && hasOpened.value && closed && !present.value;
      if (!present.value && !retained) return null;
      const presence = toHeroDataAttrs({
        entering: phase.value === "entering",
        exiting: phase.value === "exiting",
      });
      const slotsMap = ctx?.slots.value;
      const placement = ctx?.placement.value ?? "bottom";
      const hasSnaps = !!ctx?.snapPoints.value?.length;
      const horizontal = placement === "left" || placement === "right";
      const backdropStyle: Record<string, string> = {};
      const overlayStyle: Record<string, string> = { ...viewportStyle.value };
      // Both snap and plain sheets sit in a viewport flex stage. A static overlay
      // grows with the body, so max-height never becomes a scrollport.
      overlayStyle.position = "fixed";
      // Longhands, not `inset`. happy-dom drops `inset` when it serializes style,
      // and a fixed overlay without edges shrinks to its content.
      overlayStyle.top = "0";
      overlayStyle.right = "0";
      overlayStyle.bottom = "0";
      overlayStyle.left = "0";
      // Inline display beats the `hidden` attribute, so a retained sheet must
      // not keep the flex stage.
      overlayStyle.display = retained ? "none" : "flex";
      overlayStyle.flexDirection = horizontal ? "row" : "column";
      overlayStyle.justifyContent =
        placement === "top" || placement === "left" ? "flex-start" : "flex-end";
      backdropStyle.position = "absolute";
      backdropStyle.inset = "0";
      if (hasSnaps) {
        // Opacity stands in for React Aria's view-timeline backdrop fade.
        // Color and blur come from the stylesheet, and only for stack index 0.
        backdropStyle.opacity = String(ctx?.snapFade.value ?? 0);
      } else {
        // Center a max-width sheet. Snap sheets keep their previous cross-axis
        // stretch so an explicit detent still fills the snap box.
        overlayStyle.alignItems = "center";
      }
      const stack = stackAttr(stackIndex.value);
      const backdrop = h("div", {
        class: slotsMap?.backdrop(),
        "data-slot": "sheet-backdrop",
        "data-position": placement,
        "data-stack-index": stack,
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
          "data-position": placement,
          "data-stack-index": stack,
          "data-closed": closed ? "" : undefined,
          "aria-hidden": closed ? "true" : undefined,
          hidden: retained ? "" : undefined,
          inert: closed ? "" : undefined,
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
    const stackIndex = inject(sheetStackIndexKey, null);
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
          "data-position": ctx?.placement.value,
          "data-detached": ctx?.isDetached.value ? "" : undefined,
          "data-snap-points": ctx?.snapPoints.value?.length ? "" : undefined,
          "data-expanded": expanded ? "true" : undefined,
          "data-has-descendants": ctx?.hasDescendants.value ? "" : undefined,
          "data-stack-index": stackIndex ? stackAttr(stackIndex.value) : "0",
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

    // Official body swipes scroll React Aria's snap scrollport. This port has no
    // scrollport, so a panel drag follows the same detent settle as the handle.
    let panel: {
      pointerId: number;
      originPoint: number;
      originSize: number;
      lastPoint: number;
      lastTime: number;
      growVelocity: number;
      placement: SheetPlacement;
      active: boolean;
      source: EventTarget | null;
    } | null = null;

    function geometry() {
      const placement = ctx?.placement.value ?? "bottom";
      return sheetSnapGeometry(placement, !!ctx?.isDetached.value, ctx?.snapPoints.value);
    }

    function detachPanelListeners() {
      if (typeof window === "undefined") return;
      window.removeEventListener("pointermove", onPanelMove);
      window.removeEventListener("pointerup", onPanelUp);
      window.removeEventListener("pointercancel", onPanelCancel);
    }

    function endPanel(event: PointerEvent, cancelled: boolean) {
      if (!panel || event.pointerId !== panel.pointerId) return;
      const state = panel;
      panel = null;
      detachPanelListeners();
      if (!state.active || !ctx) {
        if (ctx) ctx.snapDragging.value = false;
        return;
      }
      const current = geometry();
      ctx.snapDragging.value = false;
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

    function onPanelMove(event: PointerEvent) {
      if (!panel || event.pointerId !== panel.pointerId || !ctx) return;
      const current = geometry();
      const point = current.axis === "x" ? event.clientX : event.clientY;
      const delta = point - panel.originPoint;
      if (!panel.active) {
        if (Math.abs(delta) < SHEET_PANEL_DRAG_SLOP) return;
        const grows = sheetGrowSign(panel.placement) * delta > 0;
        const dialog = (event.target as Element | null)?.closest?.("[data-slot='sheet-dialog']");
        const body = dialog?.querySelector("[data-slot='sheet-body']") as HTMLElement | null;
        if (
          body &&
          sheetBodyConsumesSwipe({
            axis: current.axis,
            expanded: ctx.snapExpanded.value === true,
            grows,
            scrollTop: body.scrollTop,
            scrollHeight: body.scrollHeight,
            clientSize: current.axis === "x" ? body.clientWidth : body.clientHeight,
          })
        ) {
          panel = null;
          detachPanelListeners();
          return;
        }
        panel.active = true;
        ctx.snapDragging.value = true;
        // A drag that began on a button must not also fire its press.
        // The event target may be a text node inside that control.
        const source =
          panel.source instanceof HTMLElement
            ? panel.source
            : panel.source instanceof Node
              ? panel.source.parentElement
              : null;
        if (source instanceof HTMLElement) {
          if (source.hasPointerCapture?.(panel.pointerId)) {
            try {
              source.releasePointerCapture(panel.pointerId);
            } catch {
              // Capture may already be gone.
            }
          }
          source.dispatchEvent(
            new PointerEvent("pointercancel", {
              bubbles: false,
              cancelable: true,
              pointerId: panel.pointerId,
            }),
          );
        }
      }
      if (event.cancelable) event.preventDefault();
      const elapsed = event.timeStamp - panel.lastTime;
      const sign = sheetGrowSign(panel.placement);
      if (elapsed > 0) panel.growVelocity = (sign * (point - panel.lastPoint)) / elapsed;
      panel.lastPoint = point;
      panel.lastTime = event.timeStamp;
      const size = clampSheetSize(panel.originSize + sign * (point - panel.originPoint), current.viewport);
      ctx.snapSize.value = size;
      ctx.snapExpanded.value = current.viewport > 0 && size >= current.viewport - 0.5;
      ctx.snapFade.value = sheetBackdropFade(size, current.detents, current.viewport);
    }

    function onPanelUp(event: PointerEvent) {
      endPanel(event, false);
    }

    function onPanelCancel(event: PointerEvent) {
      endPanel(event, true);
    }

    function onPanelDown(event: PointerEvent) {
      // Official body movement is the scrollport's touch gesture. A mouse drag
      // on the body selects text; only the handle drags with a mouse.
      if (event.pointerType === "mouse") return;
      if (event.button !== 0 || panel || typeof window === "undefined") return;
      const target = event.target as Element | null;
      if (!target || typeof target.closest !== "function") return;
      const dialog = event.currentTarget as HTMLElement;
      if (target.closest("[data-slot='sheet-dialog']") !== dialog) return;
      if (target.closest("[data-sheet-handle]")) return;
      const current = geometry();
      if (current.detents.length === 0) return;
      const point = current.axis === "x" ? event.clientX : event.clientY;
      panel = {
        pointerId: event.pointerId,
        originPoint: point,
        originSize: ctx?.snapSize.value ?? current.detents[0] ?? 0,
        lastPoint: point,
        lastTime: event.timeStamp,
        growVelocity: 0,
        placement: current.placement,
        active: false,
        source: event.target,
      };
      window.addEventListener("pointermove", onPanelMove);
      window.addEventListener("pointerup", onPanelUp);
      window.addEventListener("pointercancel", onPanelCancel);
    }

    let wheelTimer: ReturnType<typeof setTimeout> | null = null;

    function wheelPixels(event: WheelEvent, viewport: number) {
      if (event.deltaMode === 1) return event.deltaY * 16;
      if (event.deltaMode === 2) return event.deltaY * viewport;
      return event.deltaY;
    }

    function finishWheel() {
      wheelTimer = null;
      if (!ctx) return;
      const current = geometry();
      ctx.snapDragging.value = false;
      if (current.detents.length === 0) return;
      const settled = settleSheetSnap({
        detents: current.detents,
        current: ctx.snapSize.value ?? current.detents[0],
        growVelocity: 0,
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

    function onPanelWheel(event: WheelEvent) {
      if (panel?.active || !ctx) return;
      const current = geometry();
      if (current.axis !== "y" || current.detents.length === 0) return;
      const dialog = dialogRef.value;
      const target = event.target as Element | null;
      if (!dialog || !target || typeof target.closest !== "function") return;
      if (target.closest("[data-slot='sheet-dialog']") !== dialog) return;
      const pixels = wheelPixels(event, current.viewport);
      if (!pixels) return;
      const grows = (current.placement === "bottom" ? pixels : -pixels) > 0;
      const body = dialog.querySelector("[data-slot='sheet-body']") as HTMLElement | null;
      if (
        body &&
        sheetBodyConsumesSwipe({
          axis: "y",
          expanded: ctx.snapExpanded.value === true,
          grows,
          scrollTop: body.scrollTop,
          scrollHeight: body.scrollHeight,
          clientSize: body.clientHeight,
        })
      ) {
        return;
      }
      if (event.cancelable) event.preventDefault();
      const signed = current.placement === "bottom" ? pixels : -pixels;
      const origin = ctx.snapSize.value ?? current.detents[0];
      const size = clampSheetSize(origin + signed, current.viewport);
      ctx.snapDragging.value = true;
      ctx.snapSize.value = size;
      ctx.snapExpanded.value = current.viewport > 0 && size >= current.viewport - 0.5;
      ctx.snapFade.value = sheetBackdropFade(size, current.detents, current.viewport);
      if (wheelTimer) clearTimeout(wheelTimer);
      wheelTimer = setTimeout(finishWheel, 120);
    }

    watch(
      dialogRef,
      (el, prev) => {
        prev?.removeEventListener("wheel", onPanelWheel);
        el?.addEventListener("wheel", onPanelWheel, { passive: false });
      },
      { immediate: true },
    );

    onBeforeUnmount(() => {
      const active = panel?.active === true;
      panel = null;
      detachPanelListeners();
      if (wheelTimer) clearTimeout(wheelTimer);
      wheelTimer = null;
      dialogRef.value?.removeEventListener("wheel", onPanelWheel);
      if (active && ctx) ctx.snapDragging.value = false;
    });

    return () => {
      const placement = ctx?.placement.value ?? "bottom";
      const geometry = sheetSnapGeometry(placement, !!ctx?.isDetached.value, ctx?.snapPoints.value);
      // React Aria's sheet dialog is always height/width 100% of the content box.
      // Overscroll padding sits outside that box. Snap sheets also flex-fill the
      // detent so the opaque surface has no gap under the snap height.
      const revealed = geometry.detents.length > 0 && ctx?.snapExpanded.value === true;
      const fill: Record<string, string> =
        geometry.detents.length > 0
          ? {
              height: "100%",
              width: "100%",
              flex: "1 1 auto",
              minHeight: "0",
              minWidth: "0",
              // While a snap sheet is only partly revealed, the browser must not
              // treat the touch as a pan. The swipe belongs to the detent settle.
              ...(revealed ? {} : { touchAction: "none" }),
            }
          : { height: "100%", width: "100%", maxHeight: "100%", flex: "1 1 auto", minHeight: "0", minWidth: "0" };
      const userPointerDown = attrs.onPointerdown as ((event: PointerEvent) => void) | undefined;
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
          onPointerdown: (event: PointerEvent) => {
            if (typeof userPointerDown === "function") userPointerDown(event);
            if (!event.defaultPrevented) onPanelDown(event);
          },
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
    const handleDragging = ref(false);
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
      handleDragging.value = false;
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
      handleDragging.value = true;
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
      handleDragging.value = false;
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
          "data-dragging": handleDragging.value ? "" : undefined,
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
