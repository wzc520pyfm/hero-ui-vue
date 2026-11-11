import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  provide,
  ref,
  useAttrs,
  type PropType,
} from "vue";
import {
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
} from "@hero-ui-vue/behavior";
import { dateInputGroupVariants } from "@heroui/styles";
import { useFocusWithin } from "../field";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  dateFieldStateKey,
  dateInputGroupContextKey,
} from "./context";
import type { DateInputGroupVariant, DateInputRole, DateInputSlot, DateSegment } from "./types";

function useGroup() {
  return inject(dateInputGroupContextKey, null);
}

function useField() {
  const state = inject(dateFieldStateKey, null);
  if (!state) throw new Error("DateField.Input / Segment must be used within DateField, TimeField, DatePicker, or DateRangePicker");
  return state;
}

export const DateInputGroupRoot = defineComponent({
  name: "HeroDateInputGroup",
  inheritAttrs: false,
  props: {
    fullWidth: { type: Boolean, default: false },
    variant: { type: String as PropType<DateInputGroupVariant>, default: "primary" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const field = inject(dateFieldStateKey, null);
    const slotsApi = computed(() =>
      dateInputGroupVariants({ fullWidth: props.fullWidth, variant: props.variant }),
    );
    provide(dateInputGroupContextKey, {
      slots: slotsApi,
      variant: computed(() => props.variant),
      fullWidth: computed(() => props.fullWidth),
    });
    const { isFocusWithin, focusWithinProps, dispose } = useFocusWithin();
    onBeforeUnmount(dispose);
    const isDisabled = computed(() => field?.isDisabled.value ?? false);
    const { isHovered, hoverProps } = useHover({ isDisabled });
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...hoverProps,
          ...focusWithinProps,
          class: slotsApi.value.base({ class: normalizeClass(attrs.class) }),
          "data-slot": "date-input-group",
          role: "group",
          "data-disabled": isDisabled.value ? "true" : undefined,
          "data-invalid": field?.isInvalid.value ? "true" : undefined,
          "data-focus-within": isFocusWithin.value ? "true" : undefined,
          ...toHeroDataAttrs({
            hovered: isHovered.value,
            disabled: isDisabled.value,
            invalid: field?.isInvalid.value ?? false,
            focusWithin: isFocusWithin.value,
          }),
        },
        slots.default?.(),
      );
  },
});

export const DateInputGroupPrefix = defineComponent({
  name: "HeroDateInputGroupPrefix",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const group = useGroup();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: group?.slots.value.prefix({ class: normalizeClass(attrs.class) }) ?? normalizeClass(attrs.class),
          "data-slot": "date-input-group-prefix",
        },
        slots.default?.(),
      );
  },
});

export const DateInputGroupSuffix = defineComponent({
  name: "HeroDateInputGroupSuffix",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const group = useGroup();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: group?.slots.value.suffix({ class: normalizeClass(attrs.class) }) ?? normalizeClass(attrs.class),
          "data-slot": "date-input-group-suffix",
        },
        slots.default?.(),
      );
  },
});

export const DateInputGroupInputContainer = defineComponent({
  name: "HeroDateInputGroupInputContainer",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const group = useGroup();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: group?.slots.value.inputContainer({ class: normalizeClass(attrs.class) }) ?? normalizeClass(attrs.class),
          "data-slot": "date-input-group-input-container",
        },
        slots.default?.(),
      );
  },
});

export const DateInputGroupInput = defineComponent({
  name: "HeroDateInputGroupInput",
  inheritAttrs: false,
  props: {
    slot: { type: String as PropType<DateInputSlot | undefined>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const group = useGroup();
    const field = useField();
    const role = computed<DateInputRole>(
      () => (props.slot ?? (attrs.slot as DateInputSlot | undefined) ?? "single") as DateInputRole,
    );
    return () => {
      const segments = field.getSegments(role.value);
      const content = segments.map((segment, index) => {
        const child =
          slots.default?.(segment) ??
          slots.default?.({ segment, index } as never) ??
          h(DateInputGroupSegment, { segment, index, role: role.value });
        return child;
      });
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: group?.slots.value.input({ class: normalizeClass(attrs.class) }) ?? normalizeClass(attrs.class),
          "data-slot": "date-input-group-input",
          id: role.value === "single" || role.value === "start" ? field.inputId : `${field.inputId}-${role.value}`,
        },
        content,
      );
    };
  },
});

export const DateInputGroupSegment = defineComponent({
  name: "HeroDateInputGroupSegment",
  inheritAttrs: false,
  props: {
    segment: { type: Object as PropType<DateSegment>, required: true },
    index: { type: Number, default: undefined },
    role: { type: String as PropType<DateInputRole>, default: "single" },
  },
  setup(props) {
    const attrs = useAttrs();
    const group = useGroup();
    const field = useField();
    const buffer = ref("");
    const isDisabled = computed(() => field.isDisabled.value || field.isReadOnly.value || !props.segment.isEditable);
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    function role(): DateInputRole {
      return props.role;
    }

    function segmentIndex() {
      if (props.index != null) return props.index;
      return field.getSegments(role()).findIndex((item) => item.type === props.segment.type && item.text === props.segment.text);
    }

    function focusSibling(delta: number) {
      const segments = field.getSegments(role());
      let index = segmentIndex() + delta;
      while (index >= 0 && index < segments.length) {
        if (segments[index]?.isEditable) {
          field.focusSegment(role(), index);
          const el = (document.querySelectorAll("[data-slot='date-input-group-segment']")[index] ?? null) as HTMLElement | null;
          el?.focus();
          return;
        }
        index += delta;
      }
    }

    function onKeydown(event: KeyboardEvent) {
      if (!props.segment.isEditable || field.isDisabled.value || field.isReadOnly.value) return;
      if (event.key === "ArrowUp") {
        event.preventDefault();
        field.increment(role(), props.segment.type);
        buffer.value = "";
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        field.decrement(role(), props.segment.type);
        buffer.value = "";
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        focusSibling(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        focusSibling(1);
      } else if (event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
        if (buffer.value) {
          buffer.value = buffer.value.slice(0, -1);
          if (buffer.value) field.setSegment(role(), props.segment.type, Number(buffer.value));
          else field.setSegment(role(), props.segment.type, null);
        } else {
          field.setSegment(role(), props.segment.type, null);
          focusSibling(-1);
        }
      }
    }

    function onKeypress(event: KeyboardEvent) {
      if (!props.segment.isEditable || field.isDisabled.value || field.isReadOnly.value) return;
      if (props.segment.type === "dayPeriod") {
        const key = event.key.toLowerCase();
        if (key === "a" || key === "p") {
          event.preventDefault();
          field.setSegment(role(), "dayPeriod", key === "p" ? 1 : 0);
        }
        return;
      }
      if (!/^\d$/.test(event.key)) return;
      event.preventDefault();
      const max = props.segment.maxValue ?? 9999;
      const next = `${buffer.value}${event.key}`;
      const numeric = Number(next);
      const maxDigits = String(max).length;
      if (numeric > max && next.length > 1) {
        buffer.value = event.key;
        const retry = Number(event.key);
        if (retry <= max) field.setSegment(role(), props.segment.type, retry);
        if (String(retry).length >= maxDigits || retry * 10 > max) {
          buffer.value = "";
          focusSibling(1);
        }
        return;
      }
      buffer.value = next;
      field.setSegment(role(), props.segment.type, numeric);
      if (next.length >= maxDigits || numeric * 10 > max) {
        buffer.value = "";
        focusSibling(1);
      }
    }

    return () => {
      const segment = props.segment;
      if (segment.type === "literal" || !segment.isEditable) {
        return h(
          "span",
          {
            ...omitClass(attrs as Record<string, unknown>),
            class: group?.slots.value.segment({ class: normalizeClass(attrs.class) }),
            "data-slot": "date-input-group-segment",
            "data-type": segment.type,
            "aria-hidden": segment.type === "literal" ? "true" : undefined,
          },
          segment.text,
        );
      }
      const focused =
        isFocused.value ||
        (field.focused.value?.role === props.role && field.focused.value.index === segmentIndex());
      return h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...focusProps,
          class: group?.slots.value.segment({ class: normalizeClass(attrs.class) }),
          "data-slot": "date-input-group-segment",
          "data-type": segment.type,
          "data-placeholder": segment.isPlaceholder ? "true" : undefined,
          "data-focused": focused ? "true" : undefined,
          role: "spinbutton",
          tabindex: field.isDisabled.value ? -1 : 0,
          "aria-valuemin": segment.minValue,
          "aria-valuemax": segment.maxValue,
          "aria-valuenow": segment.value,
          "aria-valuetext": segment.isPlaceholder ? segment.placeholder : segment.text,
          "aria-disabled": field.isDisabled.value ? "true" : undefined,
          "aria-readonly": field.isReadOnly.value ? "true" : undefined,
          contenteditable: false,
          inputmode: segment.type === "dayPeriod" ? undefined : "numeric",
          ...toHeroDataAttrs({
            focused,
            focusVisible: isFocusVisible.value,
            disabled: field.isDisabled.value,
          }),
          onKeydown,
          onKeypress,
          onFocus: () => field.focusSegment(role(), segmentIndex()),
        },
        segment.text,
      );
    };
  },
});

export const DateInputGroup = Object.assign(DateInputGroupRoot, {
  Root: DateInputGroupRoot,
  Prefix: DateInputGroupPrefix,
  Suffix: DateInputGroupSuffix,
  Input: DateInputGroupInput,
  InputContainer: DateInputGroupInputContainer,
  Segment: DateInputGroupSegment,
});
