import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { fieldsetVariants } from "@heroui/styles";
import { disabledContextKey, provideDisabled } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import { fieldsetContextKey, type FieldsetContext } from "./context";

export const FieldsetRoot = defineComponent({
  name: "HeroFieldset",
  inheritAttrs: false,
  props: {
    disabled: {
      type: Boolean,
      default: false,
    },
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "fieldset",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slotsFn = computed(() => fieldsetVariants());
    provide(fieldsetContextKey, { slots: slotsFn } satisfies FieldsetContext);

    const parentDisabled = inject(disabledContextKey, null);
    const isDisabled = computed(
      () => props.disabled || (parentDisabled?.isDisabled.value ?? false),
    );
    provideDisabled(isDisabled);

    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "fieldset",
          ...(isDisabled.value ? { "data-disabled": "true" } : {}),
          disabled: props.as === "fieldset" ? props.disabled || undefined : undefined,
        },
        () => slots.default?.(),
      );
  },
});

function createFieldsetPart(
  name: string,
  as: string,
  slotKey: "legend" | "fieldGroup" | "actions",
  dataSlot: string,
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: {
      as: {
        type: [String, Object] as PropType<string | object>,
        default: as,
      },
    },
    setup(props, { slots }) {
      const attrs = useAttrs();
      const ctx = inject(fieldsetContextKey, null);
      const className = computed(() => {
        const variantSlots = ctx?.slots.value ?? fieldsetVariants();
        return variantSlots[slotKey]({ class: normalizeClass(attrs.class) });
      });

      return () =>
        h(
          BehaviorElement,
          {
            ...omitClass(attrs as Record<string, unknown>),
            as: props.as,
            class: className.value,
            "data-slot": dataSlot,
          },
          () => slots.default?.(),
        );
    },
  });
}

export const FieldsetLegend = createFieldsetPart(
  "HeroFieldsetLegend",
  "legend",
  "legend",
  "fieldset-legend",
);
export const FieldsetGroup = createFieldsetPart(
  "HeroFieldsetGroup",
  "div",
  "fieldGroup",
  "fieldset-field-group",
);
export const FieldsetActions = createFieldsetPart(
  "HeroFieldsetActions",
  "div",
  "actions",
  "fieldset-actions",
);
