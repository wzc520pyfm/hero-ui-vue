import type { ComputedRef, InjectionKey } from "vue";
import type { numberFieldVariants } from "@heroui/styles";

export interface NumberFieldContext {
  slots: ComputedRef<ReturnType<typeof numberFieldVariants>>;
  value: ComputedRef<number | undefined>;
  setValue: (value: number | undefined) => void;
  increment: () => void;
  decrement: () => void;
  inputText: ComputedRef<string>;
  setInputText: (value: string) => void;
  commit: () => void;
  autoFocus: ComputedRef<boolean>;
  name: ComputedRef<string | undefined>;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  minValue: ComputedRef<number | undefined>;
  maxValue: ComputedRef<number | undefined>;
  step: ComputedRef<number>;
  locale: ComputedRef<string>;
}

export const numberFieldContextKey: InjectionKey<NumberFieldContext> = Symbol(
  "hero-ui-vue-number-field",
);
