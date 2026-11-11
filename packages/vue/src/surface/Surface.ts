import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { surfaceVariants, type SurfaceVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";

export type SurfaceVariant = NonNullable<SurfaceVariants["variant"]>;

export type SurfaceContext = {
  variant?: SurfaceVariant;
};

export const surfaceContextKey = Symbol("hero-ui-vue-surface") as import("vue").InjectionKey<
  import("vue").ComputedRef<SurfaceContext>
>;

export function useSurfaceContext(): SurfaceContext | undefined {
  return inject(surfaceContextKey, null)?.value;
}

export const Surface = defineComponent({
  name: "HeroSurface",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<SurfaceVariant>,
      default: "default",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const context = computed<SurfaceContext>(() => ({ variant: props.variant }));
    provide(surfaceContextKey, context);

    const className = computed(() =>
      surfaceVariants({
        variant: props.variant,
        class: normalizeClass(attrs.class),
      }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          class: className.value,
          "data-slot": "surface",
        },
        () => slots.default?.(),
      );
  },
});
