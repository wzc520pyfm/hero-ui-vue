import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { alertVariants } from "@heroui/styles";
import { DangerIcon, InfoIcon, SuccessIcon, WarningIcon } from "../icons";
import { surfaceContextKey, type SurfaceContext } from "../surface";
import { normalizeClass, omitClass } from "../utils/class-name";
import { alertContextKey, type AlertStatus } from "./context";

export type { AlertStatus };

export const AlertRoot = defineComponent({
  name: "HeroAlert",
  inheritAttrs: false,
  props: {
    status: {
      type: String as PropType<AlertStatus>,
      default: "default",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const variantSlots = computed(() => alertVariants({ status: props.status }));
    const status = computed(() => props.status);
    provide(alertContextKey, { slots: variantSlots, status });

    // Official Alert provides a default Surface context for descendants.
    const surface = computed<SurfaceContext>(() => ({ variant: "default" }));
    provide(surfaceContextKey, surface);

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          role: "alert",
          class: className.value,
          "data-slot": "alert-root",
        },
        () => slots.default?.(),
      );
  },
});

function defaultIndicator(status: AlertStatus) {
  switch (status) {
    case "success":
      return SuccessIcon();
    case "warning":
      return WarningIcon();
    case "danger":
      return DangerIcon();
    default:
      return InfoIcon();
  }
}

export const AlertIndicator = defineComponent({
  name: "HeroAlertIndicator",
  inheritAttrs: false,
  setup(_, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(alertContextKey, null);
    const className = computed(() => {
      const slotsFn = ctx?.slots.value ?? alertVariants();
      return slotsFn.indicator({ class: normalizeClass(attrs.class) });
    });

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          class: className.value,
          "data-slot": "alert-indicator",
        },
        () => slots.default?.() ?? defaultIndicator(ctx?.status.value ?? "default"),
      );
  },
});

function createAlertPart(
  name: string,
  as: string,
  slotName: "content" | "title" | "description",
  dataSlot: string,
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { slots }) {
      const attrs = useAttrs();
      const ctx = inject(alertContextKey, null);
      const className = computed(() => {
        const slotsFn = ctx?.slots.value ?? alertVariants();
        return slotsFn[slotName]({ class: normalizeClass(attrs.class) });
      });

      return () =>
        h(
          BehaviorElement,
          {
            ...omitClass(attrs as Record<string, unknown>),
            as,
            class: className.value,
            "data-slot": dataSlot,
          },
          () => slots.default?.(),
        );
    },
  });
}

export const AlertContent = createAlertPart("HeroAlertContent", "div", "content", "alert-content");
export const AlertTitle = createAlertPart("HeroAlertTitle", "p", "title", "alert-title");
export const AlertDescription = createAlertPart(
  "HeroAlertDescription",
  "span",
  "description",
  "alert-description",
);
