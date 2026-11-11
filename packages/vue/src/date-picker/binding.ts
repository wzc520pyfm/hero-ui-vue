import type { ComputedRef, InjectionKey } from "vue";
import type { DateValue } from "@internationalized/date";
import type { DateRangeValue } from "../calendar-core/utils";

export type DatePickerBinding = {
  dateValue: ComputedRef<DateValue | null>;
  setDateValue: (value: DateValue | null) => void;
  rangeValue: ComputedRef<DateRangeValue | null>;
  setRangeValue: (value: DateRangeValue | null) => void;
  minValue: ComputedRef<DateValue | undefined>;
  maxValue: ComputedRef<DateValue | undefined>;
  isDateUnavailable?: (date: DateValue) => boolean;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  locale: ComputedRef<string | undefined>;
  closeOnComplete: () => void;
};

export const datePickerBindingKey: InjectionKey<DatePickerBinding> = Symbol(
  "hero-ui-vue.date-picker-binding",
);
