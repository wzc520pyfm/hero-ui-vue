import { computed, defineComponent, h, onBeforeUnmount, useAttrs, useId, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { descriptionVariants } from "@heroui/styles";
import { useOptionalField } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";

export const Description = defineComponent({
  name: "HeroDescription",
  inheritAttrs: false,
  props: {
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "div",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const field = useOptionalField();
    const autoId = useId();
    const id = computed(() => (attrs.id as string | undefined) ?? autoId);

    if (field) {
      const unregister = field.registerDescription(id.value);
      onBeforeUnmount(unregister);
    }

    const className = computed(() =>
      descriptionVariants({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          id: id.value,
          as: props.as,
          class: className.value,
          "data-slot": "description",
        },
        () => slots.default?.(),
      );
  },
});
