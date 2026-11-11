import { computed, defineComponent, h, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement, toHeroDataAttrs } from "@hero-ui-vue/behavior";
import { disclosureGroupVariants } from "@heroui/styles";
import {
  disclosureGroupContextKey,
  type DisclosureGroupContext,
} from "../disclosure/context";
import {
  toggleKey,
  useExpandedKeys,
  type DisclosureKey,
} from "../disclosure/expanded-keys";
import { normalizeClass, omitClass } from "../utils/class-name";

export type DisclosureGroupSlotState = {
  expandedKeys: Set<DisclosureKey>;
  isDisabled: boolean;
};

export const DisclosureGroupRoot = defineComponent({
  name: "HeroDisclosureGroup",
  inheritAttrs: false,
  props: {
    expandedKeys: {
      type: [Object, Array] as PropType<Iterable<DisclosureKey> | undefined>,
      default: undefined,
    },
    defaultExpandedKeys: {
      type: [Object, Array] as PropType<Iterable<DisclosureKey> | undefined>,
      default: undefined,
    },
    allowsMultipleExpanded: { type: Boolean, default: false },
    isDisabled: { type: Boolean, default: false },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:expandedKeys": (_keys: Set<DisclosureKey>) => true,
    "expanded-change": (_keys: Set<DisclosureKey>) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const pendingDefaults = new Set<DisclosureKey>();

    const { current, set, isControlled } = useExpandedKeys({
      modelValue: () => props.expandedKeys,
      expandedKeys: () => props.expandedKeys,
      defaultExpandedKeys: () => props.defaultExpandedKeys,
      onChange: (keys) => {
        emit("update:expandedKeys", keys);
        emit("expanded-change", keys);
      },
    });

    function register(key: DisclosureKey, options?: { defaultExpanded?: boolean }) {
      if (!options?.defaultExpanded || isControlled.value) return;
      if (current.value.has(key) || pendingDefaults.has(key)) return;
      pendingDefaults.add(key);
      set(toggleKey(current.value, key, true, props.allowsMultipleExpanded));
    }

    function toggle(key: DisclosureKey, next?: boolean) {
      if (props.isDisabled) return;
      const target = next ?? !current.value.has(key);
      set(toggleKey(current.value, key, target, props.allowsMultipleExpanded));
    }

    const group: DisclosureGroupContext = {
      expandedKeys: current,
      isDisabled: computed(() => props.isDisabled),
      allowsMultipleExpanded: computed(() => props.allowsMultipleExpanded),
      toggle,
      register,
    };
    provide(disclosureGroupContextKey, group);

    const className = computed(() =>
      disclosureGroupVariants().base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "disclosure-group",
        disabled: props.isDisabled,
      }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "aria-disabled": props.isDisabled ? "true" : undefined,
          ...dataAttrs.value,
        },
        () =>
          slots.default?.({
            expandedKeys: current.value,
            isDisabled: props.isDisabled,
          } satisfies DisclosureGroupSlotState) ?? slots.default?.(),
      );
  },
});
