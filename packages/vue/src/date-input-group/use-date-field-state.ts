import { computed, ref, type Ref } from "vue";
import { defaultLocale } from "../calendar-core/utils";
import { applySegment, buildSegments, incrementField, resolveHourCycle } from "./segments";
import type { DateFieldState } from "./context";
import type {
  DateFieldKind,
  DateInputRole,
  DateOrTimeValue,
  DateSegmentType,
  Granularity,
  HourCycle,
} from "./types";

export function useDateFieldState(options: {
  kind: DateFieldKind;
  locale: () => string | undefined;
  granularity: () => Granularity;
  hourCycle: () => HourCycle | undefined;
  shouldForceLeadingZeros: () => boolean;
  hideTimeZone: () => boolean;
  isDisabled: () => boolean;
  isReadOnly: () => boolean;
  isInvalid: () => boolean;
  isRequired: () => boolean;
  inputId: string;
  placeholderValue: () => DateOrTimeValue | null | undefined;
  getValue: (role: DateInputRole) => DateOrTimeValue | null;
  setValue: (role: DateInputRole, value: DateOrTimeValue | null) => void;
}): DateFieldState {
  const drafts = {
    single: ref<Partial<Record<DateSegmentType, number | null>>>({}),
    start: ref<Partial<Record<DateSegmentType, number | null>>>({}),
    end: ref<Partial<Record<DateSegmentType, number | null>>>({}),
  };
  const focused = ref<{ role: DateInputRole; index: number } | null>(null);
  const locale = computed(() => options.locale() || defaultLocale());
  const hourCycle = computed(() => resolveHourCycle(locale.value, options.hourCycle()));

  function draftOf(role: DateInputRole): Ref<Partial<Record<DateSegmentType, number | null>>> {
    return drafts[role];
  }

  const state: DateFieldState = {
    kind: options.kind,
    locale,
    granularity: computed(() => options.granularity()),
    hourCycle,
    shouldForceLeadingZeros: computed(() => options.shouldForceLeadingZeros()),
    hideTimeZone: computed(() => options.hideTimeZone()),
    isDisabled: computed(() => options.isDisabled()),
    isReadOnly: computed(() => options.isReadOnly()),
    isInvalid: computed(() => options.isInvalid()),
    isRequired: computed(() => options.isRequired()),
    inputId: options.inputId,
    getValue: (role) => options.getValue(role),
    getSegments: (role) =>
      buildSegments({
        kind: options.kind,
        value: options.getValue(role),
        placeholderValue: options.placeholderValue() ?? null,
        locale: locale.value,
        granularity: options.granularity(),
        hourCycle: hourCycle.value,
        shouldForceLeadingZeros: options.shouldForceLeadingZeros(),
        hideTimeZone: options.hideTimeZone(),
        draft: draftOf(role).value,
      }),
    increment: (role, type) => {
      if (options.isDisabled() || options.isReadOnly()) return;
      const result = incrementField(
        options.getValue(role),
        options.placeholderValue() ?? null,
        options.kind,
        type,
        1,
        hourCycle.value,
        draftOf(role).value,
      );
      draftOf(role).value = result.draft;
      options.setValue(role, result.value);
    },
    decrement: (role, type) => {
      if (options.isDisabled() || options.isReadOnly()) return;
      const result = incrementField(
        options.getValue(role),
        options.placeholderValue() ?? null,
        options.kind,
        type,
        -1,
        hourCycle.value,
        draftOf(role).value,
      );
      draftOf(role).value = result.draft;
      options.setValue(role, result.value);
    },
    setSegment: (role, type, value) => {
      if (options.isDisabled() || options.isReadOnly()) return;
      const result = applySegment(
        options.getValue(role),
        options.placeholderValue() ?? null,
        options.kind,
        type,
        value,
        hourCycle.value,
        draftOf(role).value,
      );
      draftOf(role).value = result.draft;
      options.setValue(role, result.value);
    },
    focusSegment: (role, index) => {
      focused.value = { role, index };
    },
    focused,
  };
  return state;
}
