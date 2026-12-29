import {
  defineComponent,
  h,
  onBeforeUnmount,
  provide,
  ref,
  Teleport,
  watch,
  type PropType,
  type VNode,
} from "vue";
import { toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { overlayDialogRefKey, provideOverlayContent, provideOverlayRoot, type OverlayController } from "./context";
import { useFocusTrap } from "./focus-trap";
import { lockBodyScroll } from "./scroll-lock";
import { useExitHold } from "./use-exit-hold";
import { useOverlayViewportStyle } from "./use-overlay-viewport";

export const OverlayFrame = defineComponent({
  name: "HeroOverlayFrame",
  inheritAttrs: false,
  props: {
    controller: {
      type: Object as PropType<OverlayController>,
      required: true,
    },
    isDismissable: {
      type: Boolean,
      default: true,
    },
    isKeyboardDismissDisabled: {
      type: Boolean,
      default: false,
    },
    portalContainer: {
      type: Object as PropType<HTMLElement | string | null>,
      default: null,
    },
    backdropClass: {
      type: String,
      default: "",
    },
    backdropSlot: {
      type: String,
      default: "overlay-backdrop",
    },
  },
  setup(props, { slots, attrs }) {
    const backdropRef = ref<HTMLElement | null>(null);
    const dialogRef = ref<HTMLElement | null>(null);
    provideOverlayRoot(props.controller);
    provideOverlayContent();
    provide(overlayDialogRefKey, dialogRef);
    const viewportStyle = useOverlayViewportStyle();
    const { present, phase, bind } = useExitHold(props.controller.isOpen);

    watch(
      () => backdropRef.value,
      (el) => bind(el),
    );

    let unlock: (() => void) | undefined;
    watch(
      present,
      (isPresent) => {
        unlock?.();
        unlock = undefined;
        if (isPresent) unlock = lockBodyScroll();
      },
      { immediate: true },
    );
    onBeforeUnmount(() => unlock?.());

    useFocusTrap(dialogRef, present);

    function onDocumentKeydown(event: KeyboardEvent) {
      if (!props.controller.isOpen.value) return;
      if (event.key === "Escape" && !props.isKeyboardDismissDisabled) {
        event.preventDefault();
        event.stopPropagation();
        props.controller.close();
      }
    }

    if (typeof document !== "undefined") {
      document.addEventListener("keydown", onDocumentKeydown);
      onBeforeUnmount(() => document.removeEventListener("keydown", onDocumentKeydown));
    }

    function onBackdropPointer(event: MouseEvent) {
      if (!props.isDismissable) return;
      if (event.target === event.currentTarget) {
        props.controller.close();
      }
    }

    return () => {
      if (!present.value) return null;
      const target = props.portalContainer ?? "body";
      const presence = toHeroDataAttrs({
        entering: phase.value === "entering",
        exiting: phase.value === "exiting",
      });
      const content: VNode = h(
        "div",
        {
          ...attrs,
          style: {
            ...viewportStyle.value,
            ...((attrs.style as Record<string, string> | undefined) ?? {}),
          },
          ref: backdropRef,
          class: props.backdropClass,
          "data-slot": props.backdropSlot,
          ...presence,
          onClick: (event: MouseEvent) => {
            event.stopPropagation();
            onBackdropPointer(event);
          },
        },
        slots.default?.({
          phase: phase.value,
          presence,
          dialogRef,
          close: props.controller.close,
        }),
      );
      return h(Teleport, { to: target, disabled: !target }, content);
    };
  },
});
