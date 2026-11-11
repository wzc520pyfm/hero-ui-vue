import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { DateValue } from "@internationalized/date";
import type {
  DateFieldKind,
  DateInputGroupVariant,
  DateInputRole,
  DateOrTimeValue,
  DateSegment,
  DateSegmentType,
  Granularity,
  HourCycle,
} from "./types";

export type DateInputGroupSlots = {
  base: (opts?: { class?: string }) => string;
  input: (opts?: { class?: string }) => string;
  inputContainer: (opts?: { class?: string }) => string;
  prefix: (opts?: { class?: string }) => string;
  segment: (opts?: { class?: string }) => string;
  suffix: (opts?: { class?: string }) => string;
};

export type DateFieldState = {
  kind: DateFieldKind;
  locale: ComputedRef<string>;
  granularity: ComputedRef<Granularity>;
  hourCycle: ComputedRef<HourCycle>;
  shouldForceLeadingZeros: ComputedRef<boolean>;
  hideTimeZone: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  inputId: string;
  getValue: (role: DateInputRole) => DateOrTimeValue | null;
  getSegments: (role: DateInputRole) => DateSegment[];
  increment: (role: DateInputRole, type: DateSegmentType) => void;
  decrement: (role: DateInputRole, type: DateSegmentType) => void;
  setSegment: (role: DateInputRole, type: DateSegmentType, value: number | null) => void;
  focusSegment: (role: DateInputRole, index: number) => void;
  focused: Ref<{ role: DateInputRole; index: number } | null>;
};

export const dateFieldStateKey: InjectionKey<DateFieldState> = Symbol("hero-ui-vue.date-field-state");
export const dateInputGroupContextKey: InjectionKey<{
  slots: ComputedRef<DateInputGroupSlots>;
  variant: ComputedRef<DateInputGroupVariant>;
  fullWidth: ComputedRef<boolean>;
}> = Symbol("hero-ui-vue.date-input-group");

export type { DateValue };
