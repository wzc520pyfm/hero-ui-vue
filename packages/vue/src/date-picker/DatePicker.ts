import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { datePickerVariants } from "@heroui/styles";
import type { DateValue } from "@internationalized/date";
import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  provide,
  ref,
  Teleport,
  type Ref,
  useAttrs,
  watch,
  type PropType,
} from "vue";
import {
  createFieldContext,
  fieldContextKey,
  useControllableValue,
  useInheritedDisabled,
  useOptionalForm,
  type ValidationBehavior,
} from "../field";
import { CalendarIcon } from "../icons";
import {
  createOverlayController,
  provideOverlayContent,
  provideOverlayRoot,
  useAnchorPosition,
  useExitHold,
  useOverlayRoot,
  type OverlayPlacement,
} from "../overlay";
import { surfaceContextKey, type SurfaceContext } from "../surface/Surface";
import { resolveLocale } from "../i18n";
import { normalizeClass, omitClass } from "../utils/class-name";
import { dateFieldStateKey } from "../date-input-group/context";
import { isoString } from "../date-input-group/segments";
import type { DateGranularity, DateInputRole, HourCycle, TimeValue } from "../date-input-group/types";
import { useDateFieldState } from "../date-input-group/use-date-field-state";
import { datePickerBindingKey, type DatePickerBinding } from "./binding";
import { commitDateTime, placeholderTime, readTimeValue } from "./time-value";
import { bindCalendarTriggerFocusRestore } from "./trigger-focus-restore";

export type DatePickerSlotState = {
  value: DateValue | null;
  /** Time portion of the value. May be set before `value` when only a time has been chosen. */
  timeValue: TimeValue | null;
  /** Sets the time portion. A zoned time keeps its zone; a plain time becomes a `CalendarDateTime`. */
  setTimeValue: (value: TimeValue | null) => void;
};

const pickerSlots = datePickerVariants();
export const datePickerSlotsKey = Symbol("hero-ui-vue.date-picker-slots") as import("vue").InjectionKey<{
  trigger: (opts?: { class?: string }) => string;
  triggerIndicator: (opts?: { class?: string }) => string;
  popover: (opts?: { class?: string }) => string;
  prefix: string;
}>;

function emitOpen(emit: (e: "update:isOpen" | "open-change" | "openChange", value: boolean) => void, value: boolean) {
  emit("update:isOpen", value);
  emit("open-change", value);
  emit("openChange", value);
}

const DatePickerRoot = defineComponent({
  name: "HeroDatePicker",
  inheritAttrs: false,
  props: {
    modelValue: { type: Object as PropType<DateValue | null | undefined>, default: undefined },
    value: { type: Object as PropType<DateValue | null | undefined>, default: undefined },
    defaultValue: { type: Object as PropType<DateValue | null>, default: undefined },
    placeholderValue: { type: Object as PropType<DateValue | null>, default: undefined },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    locale: { type: String, default: undefined },
    granularity: { type: String as PropType<DateGranularity>, default: "day" },
    hourCycle: { type: Number as PropType<HourCycle>, default: undefined },
    hideTimeZone: { type: Boolean, default: false },
    shouldForceLeadingZeros: { type: Boolean, default: false },
    minValue: { type: Object as PropType<DateValue>, default: undefined },
    maxValue: { type: Object as PropType<DateValue>, default: undefined },
    isDateUnavailable: { type: Function as PropType<(date: DateValue) => boolean>, default: undefined },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    name: { type: String, default: undefined },
    /** Vue stand-in for official `render={(props) => <div {...props} />}`. */
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
    fullWidth: { type: Boolean, default: false },
    validationBehavior: { type: String as PropType<ValidationBehavior>, default: undefined },
  },
  emits: {
    "update:modelValue": (_value: DateValue | null) => true,
    change: (_value: DateValue | null) => true,
    "update:isOpen": (_value: boolean) => true,
    "open-change": (_value: boolean) => true,
    openChange: (_value: boolean) => true,
  },
  setup(props, { attrs, emit, slots }) {
    const valueState = useControllableValue<DateValue | null>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: null,
      onChange: (value) => {
        emit("update:modelValue", value);
        emit("change", value);
      },
    });
    const form = useOptionalForm();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const { field } = createFieldContext({
      name: computed(() => props.name),
      isDisabled,
      isRequired: computed(() => props.isRequired),
      isReadOnly: computed(() => props.isReadOnly),
      isInvalidProp: computed(() => props.isInvalid),
      validationBehavior: computed(
        () => props.validationBehavior ?? form?.validationBehavior.value ?? "native",
      ),
      serverErrors: computed(() => {
        const name = props.name;
        if (!name || !form) return [];
        const value = form.validationErrors.value[name];
        if (!value) return [];
        return Array.isArray(value) ? value : [value];
      }),
    });
    provide(fieldContextKey, field);

    let notifyOpenChange = (next: boolean) => emitOpen(emit, next);
    const controller = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      onChange: (next) => notifyOpenChange(next),
    });
    notifyOpenChange = bindCalendarTriggerFocusRestore({
      isOpen: () => controller.isOpen.value,
      triggerEl: controller.triggerEl,
      onOpenChange: (next) => emitOpen(emit, next),
    });
    provideOverlayRoot(controller);

    const pendingTime: Ref<TimeValue | null> = ref(null);
    const hasTime = computed(
      () => props.granularity === "hour" || props.granularity === "minute" || props.granularity === "second",
    );
    const timeValue = computed((): TimeValue | null => {
      const read = readTimeValue(valueState.current.value);
      if (read) return read;
      return pendingTime.value;
    });
    function setTimeValue(next: TimeValue | null) {
      const selectedDate = valueState.current.value;
      if (selectedDate && next) {
        valueState.set(commitDateTime(selectedDate, next));
        pendingTime.value = null;
        return;
      }
      pendingTime.value = next;
    }
    function selectDate(next: DateValue | null) {
      if (!next || !hasTime.value) {
        valueState.set(next);
        pendingTime.value = null;
        return;
      }
      const selectedTime = readTimeValue(valueState.current.value) ?? pendingTime.value;
      const time = selectedTime ?? placeholderTime(props.defaultValue ?? props.placeholderValue);
      valueState.set(commitDateTime(next, time));
      pendingTime.value = null;
    }

    const fieldState = useDateFieldState({
      kind: "date",
      locale: () => resolveLocale(props.locale),
      granularity: () => props.granularity,
      hourCycle: () => props.hourCycle,
      shouldForceLeadingZeros: () => props.shouldForceLeadingZeros,
      hideTimeZone: () => props.hideTimeZone,
      isDisabled: () => isDisabled.value,
      isReadOnly: () => props.isReadOnly,
      isInvalid: () => field.isInvalid.value,
      isRequired: () => props.isRequired,
      inputId: field.inputId,
      placeholderValue: () => props.placeholderValue ?? null,
      getValue: (_role: DateInputRole) => valueState.current.value,
      setValue: (_role, value) => valueState.set(value as DateValue | null),
    });
    provide(dateFieldStateKey, fieldState);

    const binding: DatePickerBinding = {
      dateValue: computed(() => valueState.current.value),
      setDateValue: (value) => selectDate(value),
      rangeValue: computed(() => null),
      setRangeValue: () => undefined,
      minValue: computed(() => props.minValue),
      maxValue: computed(() => props.maxValue),
      isDateUnavailable: props.isDateUnavailable,
      isDisabled,
      isReadOnly: computed(() => props.isReadOnly),
      locale: computed(() => resolveLocale(props.locale)),
      closeOnComplete: () => controller.close(),
    };
    provide(datePickerBindingKey, binding);
    provide(datePickerSlotsKey, { ...pickerSlots, prefix: "date-picker" });

    return () =>
      h(
        props.as as string,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: pickerSlots.base({ class: normalizeClass(attrs.class) }),
          "data-slot": "date-picker",
          "data-disabled": isDisabled.value ? "true" : undefined,
          "data-invalid": field.isInvalid.value ? "true" : undefined,
          "data-open": controller.isOpen.value ? "true" : undefined,
        },
        [
          slots.default?.({
            isOpen: controller.isOpen.value,
            isDisabled: isDisabled.value,
            state: {
              value: valueState.current.value,
              timeValue: timeValue.value,
              setTimeValue,
            } satisfies DatePickerSlotState,
          }),
          props.name
            ? h("input", {
                type: "hidden",
                name: props.name,
                value: isoString(valueState.current.value),
                required: props.isRequired || undefined,
                disabled: isDisabled.value || undefined,
              })
            : null,
        ],
      );
  },
});

export const DatePickerTrigger = defineComponent({
  name: "HeroDatePickerTrigger",
  inheritAttrs: false,
  props: {
    isDisabled: { type: Boolean, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slotsApi = inject(datePickerSlotsKey);
    const field = inject(dateFieldStateKey, null);
    const root = useOverlayRoot();
    const isDisabled = computed(() => props.isDisabled ?? field?.isDisabled.value ?? false);
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        if (!isDisabled.value) root?.toggle();
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: "button",
          type: "button",
          class: slotsApi?.trigger({ class: normalizeClass(attrs.class) }),
          disabled: isDisabled.value || undefined,
          "aria-haspopup": "dialog",
          "aria-expanded": root?.isOpen.value ?? false,
          "aria-label": (attrs["aria-label"] as string) ?? "Calendar",
          "data-slot": `${slotsApi?.prefix ?? "date-picker"}-trigger`,
          "data-open": root?.isOpen.value ? "true" : undefined,
          ...toHeroDataAttrs({
            pressed: isPressed.value,
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
            disabled: isDisabled.value,
          }),
          ref: (el: unknown) => {
            const node = el as { $el?: HTMLElement } | HTMLElement | null;
            const dom = node && typeof node === "object" && "$el" in node ? node.$el : (node as HTMLElement | null);
            if (dom instanceof HTMLElement && root) root.triggerEl.value = dom;
          },
        },
        () => slots.default?.(),
      );
  },
});

export const DatePickerTriggerIndicator = defineComponent({
  name: "HeroDatePickerTriggerIndicator",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const slotsApi = inject(datePickerSlotsKey);
    return () =>
      h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          "aria-hidden": "true",
          class: slotsApi?.triggerIndicator({ class: normalizeClass(attrs.class) }),
          "data-slot": `${slotsApi?.prefix ?? "date-picker"}-trigger-indicator`,
        },
        slots.default?.() ?? CalendarIcon(),
      );
  },
});

export const DatePickerPopover = defineComponent({
  name: "HeroDatePickerPopover",
  inheritAttrs: false,
  props: {
    placement: { type: String as PropType<OverlayPlacement>, default: "bottom" },
    offset: { type: Number, default: 8 },
    shouldFlip: { type: Boolean, default: true },
    portalContainer: { type: [Object, String] as PropType<HTMLElement | string | null>, default: null },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slotsApi = inject(datePickerSlotsKey);
    const controller = useOverlayRoot();
    if (!controller) throw new Error("DatePicker.Popover must be used within DatePicker or DateRangePicker");
    provideOverlayContent();
    const floating = ref<HTMLElement | null>(null);
    const anchor = ref<HTMLElement | null>(null);
    const { present, phase, bind } = useExitHold(controller.isOpen);
    watch(
      () => floating.value,
      (el) => bind(el),
    );
    // React Aria anchors the popover to the date field group, not the icon button.
    watch(
      () => controller.triggerEl.value,
      (trigger) => {
        const group = trigger?.closest("[data-slot='date-input-group']");
        anchor.value = group instanceof HTMLElement ? group : trigger;
      },
      { immediate: true },
    );
    useAnchorPosition({
      trigger: anchor,
      floating,
      placement: computed(() => props.placement),
      offset: computed(() => props.offset),
      shouldFlip: computed(() => props.shouldFlip),
      active: present,
    });
    function onDocumentPointer(event: MouseEvent) {
      if (!controller.isOpen.value) return;
      const target = event.target as Node | null;
      if (!target) return;
      if (floating.value?.contains(target)) return;
      if (controller.triggerEl.value?.contains(target)) return;
      const root = controller.triggerEl.value?.closest("[data-slot='date-picker'], [data-slot='date-range-picker']");
      if (root?.contains(target)) return;
      controller.close();
    }
    function onKeydown(event: KeyboardEvent) {
      if (!controller.isOpen.value) return;
      if (event.key === "Escape") {
        event.preventDefault();
        controller.close();
      }
    }
    if (typeof document !== "undefined") {
      document.addEventListener("mousedown", onDocumentPointer, true);
      document.addEventListener("keydown", onKeydown);
      onBeforeUnmount(() => {
        document.removeEventListener("mousedown", onDocumentPointer, true);
        document.removeEventListener("keydown", onKeydown);
      });
    }
    const surface = computed<SurfaceContext>(() => ({ variant: "default" }));
    provide(surfaceContextKey, surface);
    return () => {
      if (!present.value) return null;
      const presence = toHeroDataAttrs({
        entering: phase.value === "entering",
        exiting: phase.value === "exiting",
      });
      const content = h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: floating,
          class: slotsApi?.popover({ class: normalizeClass(attrs.class) }),
          "data-slot": `${slotsApi?.prefix ?? "date-picker"}-popover`,
          "data-placement": props.placement,
          role: "dialog",
          ...presence,
        },
        slots.default?.(),
      );
      return h(Teleport, { to: props.portalContainer ?? "body" }, content);
    };
  },
});

export const DatePicker = Object.assign(DatePickerRoot, {
  Root: DatePickerRoot,
  Trigger: DatePickerTrigger,
  TriggerIndicator: DatePickerTriggerIndicator,
  Popover: DatePickerPopover,
});

export { DatePickerRoot };
