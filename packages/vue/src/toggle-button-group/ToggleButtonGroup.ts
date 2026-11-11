import { computed, defineComponent, h, provide, ref, useAttrs, watch, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import {
  toggleButtonGroupVariants,
  type ToggleButtonGroupVariants,
} from "@heroui/styles";
import type { ToggleButtonSize, ToggleButtonVariant } from "../toggle-button/ToggleButton";
import {
  TOGGLE_BUTTON_GROUP_CHILD,
  toggleButtonGroupContextKey,
  type ToggleButtonGroupContext,
  type ToggleButtonGroupSelectionMode,
} from "../toggle-button/context";
import { normalizeClass, omitClass } from "../utils/class-name";
import { useOptionalToolbar } from "../toolbar/context";
import { markDirectChildren } from "../utils/vnode";

export type { ToggleButtonGroupSelectionMode };
export type ToggleButtonGroupOrientation = NonNullable<ToggleButtonGroupVariants["orientation"]>;
export type ToggleButtonGroupKey = string;

function toKeySet(keys: Iterable<unknown> | undefined | null): Set<string> {
  const set = new Set<string>();
  if (!keys) return set;
  for (const key of keys) {
    if (key != null) set.add(String(key));
  }
  return set;
}

export const ToggleButtonGroupRoot = defineComponent({
  name: "HeroToggleButtonGroup",
  inheritAttrs: false,
  props: {
    selectionMode: {
      type: String as PropType<ToggleButtonGroupSelectionMode>,
      default: "single",
    },
    selectedKeys: {
      type: [Array, Object] as PropType<Iterable<unknown> | undefined>,
      default: undefined,
    },
    defaultSelectedKeys: {
      type: [Array, Object] as PropType<Iterable<unknown> | undefined>,
      default: undefined,
    },
    disallowEmptySelection: {
      type: Boolean,
      default: false,
    },
    orientation: {
      type: String as PropType<ToggleButtonGroupOrientation | undefined>,
      default: undefined,
    },
    size: {
      type: String as PropType<ToggleButtonSize>,
      default: "md",
    },
    variant: {
      type: String as PropType<ToggleButtonVariant>,
      default: undefined,
    },
    isDetached: {
      type: Boolean,
      default: false,
    },
    fullWidth: {
      type: Boolean,
      default: false,
    },
    isDisabled: {
      type: Boolean,
      default: false,
    },
  },
  emits: {
    "update:selectedKeys": (_keys: Set<string>) => true,
    "selection-change": (_keys: Set<string>) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const unmanaged = ref(toKeySet(props.defaultSelectedKeys));

    const selectedKeys = computed(() =>
      props.selectedKeys !== undefined ? toKeySet(props.selectedKeys) : unmanaged.value,
    );

    function commit(next: Set<string>) {
      if (props.selectedKeys === undefined) unmanaged.value = next;
      emit("update:selectedKeys", next);
      emit("selection-change", next);
    }

    function toggle(key: string) {
      const current = selectedKeys.value;
      const next = new Set(current);
      const isOn = next.has(key);
      if (props.selectionMode === "single") {
        if (isOn) {
          if (props.disallowEmptySelection) return;
          next.clear();
        } else {
          next.clear();
          next.add(key);
        }
      } else if (isOn) {
        if (props.disallowEmptySelection && next.size === 1) return;
        next.delete(key);
      } else {
        next.add(key);
      }
      commit(next);
    }

    const toolbar = useOptionalToolbar();
    const orientation = computed<ToggleButtonGroupOrientation>(
      () => props.orientation ?? toolbar?.orientation.value ?? "horizontal",
    );
    const variantSlots = computed(() =>
      toggleButtonGroupVariants({
        fullWidth: props.fullWidth,
        isDetached: props.isDetached,
        orientation: orientation.value,
      }),
    );

    const context = computed<ToggleButtonGroupContext>(() => ({
      size: props.size,
      variant: props.variant,
      isDisabled: props.isDisabled,
      selectionMode: props.selectionMode,
      selectedKeys: selectedKeys.value,
      isSelected: (key) => selectedKeys.value.has(key),
      toggle,
    }));
    provide(toggleButtonGroupContextKey, context);

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    watch(
      () => props.defaultSelectedKeys,
      () => {
        /* defaultSelectedKeys is initial-only */
      },
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          role: "group",
          class: className.value,
          "data-slot": "toggle-button-group",
        },
        () => markDirectChildren(slots.default?.(), TOGGLE_BUTTON_GROUP_CHILD),
      );
  },
});
