import {
  computed,
  defineComponent,
  h,
  inject,
  provide,
  useAttrs,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { checkboxVariants, type CheckboxVariants } from "@heroui/styles";
import {
  createFieldContext,
  fieldContextKey,
  useControllableValue,
  useInheritedDisabled,
} from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import { checkboxGroupContextKey } from "../checkbox-group/context";
import {
  checkboxContextKey,
  type CheckboxFieldRenderProps,
  type CheckboxVariant,
} from "./context";
import {
  tableContentContextKey,
  tableRowContextKey,
} from "../table/context";

export type { CheckboxFieldRenderProps, CheckboxVariant };
export type CheckboxSizeVariant = NonNullable<CheckboxVariants["variant"]>;

export const CheckboxRoot = defineComponent({
  name: "HeroCheckbox",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<CheckboxVariant>, default: undefined },
    isSelected: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultSelected: { type: Boolean, default: false },
    isIndeterminate: { type: Boolean, default: false },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isRequired: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    name: { type: String, default: undefined },
    value: { type: String, default: "on" },
    id: { type: String, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
    /** Official React Aria `slot="selection"` mapping for Table header/row checkboxes. */
    slot: { type: String as PropType<string | undefined>, default: undefined },
  },
  emits: {
    "update:isSelected": (_value: boolean) => true,
    change: (_value: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const group = inject(checkboxGroupContextKey, null);
    const tableContent = inject(tableContentContextKey, null);
    const tableRow = inject(tableRowContextKey, null);
    const selectionSlot = computed(
      () => (props.slot ?? (attrs.slot as string | undefined)) === "selection" && Boolean(tableContent),
    );
    const isDisabled = useInheritedDisabled(
      computed(() => props.isDisabled ?? group?.isDisabled.value),
    );
    const isReadOnly = computed(() => props.isReadOnly ?? group?.isReadOnly.value ?? false);
    const isRequired = computed(() => props.isRequired ?? group?.isRequired.value ?? false);
    const inGroup = computed(() => Boolean(group && props.value != null));
    const { current, set } = useControllableValue<boolean>({
      modelValue: () => props.isSelected,
      value: () => props.isSelected,
      defaultValue: () => props.defaultSelected,
      fallback: false,
      onChange: (value) => {
        emit("update:isSelected", value);
        emit("change", value);
      },
    });
    const isSelected = computed(() => {
      if (selectionSlot.value && tableContent) {
        if (tableRow) return tableRow.isSelected.value;
        return tableContent.areAllSelected.value;
      }
      if (inGroup.value && group) return group.value.value.includes(props.value);
      return current.value;
    });
    const isIndeterminate = computed(() => {
      if (selectionSlot.value && tableContent && !tableRow) {
        return tableContent.isIndeterminateSelection.value;
      }
      return props.isIndeterminate;
    });
    const { field, validation } = createFieldContext({
      id: props.id,
      name: computed(() => props.name ?? group?.name.value),
      isDisabled,
      isRequired,
      isReadOnly,
      isInvalidProp: computed(() => props.isInvalid ?? group?.isInvalid.value),
      validationBehavior: computed(() => "native"),
      serverErrors: computed(() => []),
      labelAs: computed(() => "span" as const),
    });
    function toggle() {
      if (isDisabled.value || isReadOnly.value) return;
      if (selectionSlot.value && tableContent) {
        if (tableRow) tableRow.toggle();
        else tableContent.toggleAll();
        return;
      }
      if (inGroup.value && group) {
        group.toggle(props.value);
        const next = !isSelected.value;
        emit("update:isSelected", next);
        emit("change", next);
        return;
      }
      set(!isSelected.value);
    }
    const variant = computed(() => props.variant ?? group?.variant.value);
    const slotsFn = computed(() => checkboxVariants({ variant: variant.value }));
    const state = computed<CheckboxFieldRenderProps>(() => ({
      isSelected: isSelected.value,
      isIndeterminate: isIndeterminate.value,
      isDisabled: isDisabled.value,
      isReadOnly: isReadOnly.value,
      isInvalid: validation.value.isInvalid,
      isRequired: isRequired.value,
      isPressed: false,
      isHovered: false,
      isFocused: false,
      isFocusVisible: false,
    }));
    provide(fieldContextKey, field);
    provide(checkboxContextKey, { slots: slotsFn, state, toggle });

    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );
    const dataAttrs = computed(() => ({
      ...toHeroDataAttrs({
        slot: "checkbox",
        selected: isSelected.value && !isIndeterminate.value,
        disabled: isDisabled.value,
        invalid: validation.value.isInvalid,
      }),
      ...(isIndeterminate.value ? { "data-indeterminate": "true" as const } : {}),
      ...(isRequired.value ? { "data-required": "true" as const } : {}),
    }));

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          ...dataAttrs.value,
        },
        () => [
          h("input", {
            type: "checkbox",
            id: field.inputId,
            name: field.name.value,
            value: props.value,
            checked: isSelected.value,
            disabled: isDisabled.value || undefined,
            required: isRequired.value || undefined,
            indeterminate: isIndeterminate.value,
            "aria-hidden": "true",
            tabindex: -1,
            style: {
              position: "absolute",
              opacity: 0,
              pointerEvents: "none",
              margin: 0,
            },
          }),
          slots.default?.(state.value) ?? slots.default?.(),
        ],
      );
  },
});

export const CheckboxContent = defineComponent({
  name: "HeroCheckboxContent",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(checkboxContextKey, null);
    const isDisabled = computed(() => ctx?.state.value.isDisabled ?? false);
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => ctx?.toggle(),
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    const className = computed(() =>
      (ctx?.slots.value ?? checkboxVariants()).content({ class: normalizeClass(attrs.class) }),
    );
    const state = computed(() => ({
      ...(ctx?.state.value ?? {
        isSelected: false,
        isIndeterminate: false,
        isDisabled: false,
        isReadOnly: false,
        isInvalid: false,
        isRequired: false,
        isPressed: false,
        isHovered: false,
        isFocused: false,
        isFocusVisible: false,
      }),
      isPressed: isPressed.value,
      isHovered: isHovered.value,
      isFocused: isFocused.value,
      isFocusVisible: isFocusVisible.value,
    }));
    const dataAttrs = computed(() => ({
      ...toHeroDataAttrs({
        slot: "checkbox-content",
        pressed: isPressed.value,
        hovered: isHovered.value,
        focused: isFocused.value,
        focusVisible: isFocusVisible.value,
        selected: state.value.isSelected && !state.value.isIndeterminate,
        disabled: state.value.isDisabled,
        invalid: state.value.isInvalid,
      }),
      ...(state.value.isIndeterminate ? { "data-indeterminate": "true" as const } : {}),
    }));
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          onBlur: (event: FocusEvent) => {
            pressProps.onBlur(event);
            focusProps.onBlur(event);
          },
          as: props.as,
          class: className.value,
          role: "checkbox",
          tabindex: state.value.isDisabled ? -1 : 0,
          "aria-checked": state.value.isIndeterminate
            ? "mixed"
            : state.value.isSelected
              ? "true"
              : "false",
          "aria-disabled": state.value.isDisabled ? "true" : undefined,
          "aria-invalid": state.value.isInvalid ? "true" : undefined,
          "aria-readonly": state.value.isReadOnly ? "true" : undefined,
          ...dataAttrs.value,
        },
        () => slots.default?.(state.value) ?? slots.default?.(),
      );
  },
});

export const CheckboxControl = defineComponent({
  name: "HeroCheckboxControl",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(checkboxContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? checkboxVariants()).control({ class: normalizeClass(attrs.class) }),
    );
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "checkbox-control",
        },
        () => slots.default?.(),
      );
  },
});

export const CheckboxIndicator = defineComponent({
  name: "HeroCheckboxIndicator",
  inheritAttrs: false,
  props: { as: { type: [String, Object] as PropType<string | object>, default: "span" } },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(checkboxContextKey, null);
    const className = computed(() =>
      (ctx?.slots.value ?? checkboxVariants()).indicator({ class: normalizeClass(attrs.class) }),
    );
    return () => {
      const state = ctx?.state.value;
      const custom = slots.default?.(state) ?? slots.default?.();
      // Both icons stay mounted. @heroui/styles 3.2.8 fades the dash with
      // opacity and paints the fill on the control ::before; creating the
      // dash only while indeterminate skips the fade from opacity 0.
      const content =
        custom ??
        [
          h("svg", {
            "aria-hidden": "true",
            "data-slot": "checkbox-default-indicator--checkmark",
            fill: "none",
            role: "presentation",
            stroke: "currentColor",
            "stroke-dasharray": 22,
            "stroke-dashoffset": state?.isSelected ? 44 : 66,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": 2,
            viewBox: "0 0 17 18",
          }, [h("polyline", { points: "1 9 7 14 15 4" })]),
          h("svg", {
            "aria-hidden": "true",
            "data-slot": "checkbox-default-indicator--indeterminate",
            fill: "none",
            role: "presentation",
            stroke: "currentColor",
            "stroke-linecap": "round",
            "stroke-width": 3,
            viewBox: "0 0 24 24",
          }, [h("line", { x1: "21", x2: "3", y1: "12", y2: "12" })]),
        ];
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "checkbox-indicator",
          "aria-hidden": "true",
        },
        () => content,
      );
    };
  },
});
