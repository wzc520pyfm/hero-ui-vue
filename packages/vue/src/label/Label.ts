import { computed, defineComponent, h, onBeforeUnmount, useAttrs, useId, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { labelVariants } from "@heroui/styles";
import { useOptionalField } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";

export const Label = defineComponent({
  name: "HeroLabel",
  inheritAttrs: false,
  props: {
    isDisabled: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    isInvalid: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    isRequired: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    htmlFor: {
      type: String,
      default: undefined,
    },
    /** Vue template alias of official `htmlFor`. */
    for: {
      type: String,
      default: undefined,
    },
    as: {
      type: [String, Object] as PropType<string | object>,
      default: undefined,
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const field = useOptionalField();
    const autoId = useId();

    if (field) {
      const unregister = field.registerLabel(String(attrs.id ?? autoId));
      onBeforeUnmount(unregister);
    }

    const isDisabled = computed(
      () => props.isDisabled ?? field?.isDisabled.value ?? false,
    );
    const isInvalid = computed(
      () => props.isInvalid ?? field?.isInvalid.value ?? false,
    );
    const isRequired = computed(
      () => props.isRequired ?? field?.isRequired.value ?? false,
    );
    const as = computed(() => props.as ?? field?.labelAs.value ?? "label");
    const htmlFor = computed(() => {
      if (as.value !== "label") return undefined;
      return props.htmlFor ?? props.for ?? field?.inputId;
    });

    const className = computed(() =>
      labelVariants({
        isDisabled: isDisabled.value || undefined,
        isInvalid: isInvalid.value || undefined,
        isRequired: isRequired.value || undefined,
        class: normalizeClass(attrs.class),
      }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          id: (attrs.id as string | undefined) ?? (field ? autoId : attrs.id),
          as: as.value,
          class: className.value,
          "data-slot": "label",
          for: htmlFor.value,
        },
        () => slots.default?.(),
      );
  },
});
