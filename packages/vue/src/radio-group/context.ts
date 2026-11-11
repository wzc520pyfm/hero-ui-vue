import type { ComputedRef, InjectionKey } from "vue";

export interface RadioGroupContext {
  value: ComputedRef<string | undefined>;
  setValue: (value: string) => void;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  name: ComputedRef<string | undefined>;
  register: (el: HTMLElement, value: string) => () => void;
}

export const radioGroupContextKey: InjectionKey<RadioGroupContext> = Symbol(
  "hero-ui-vue-radio-group",
);
