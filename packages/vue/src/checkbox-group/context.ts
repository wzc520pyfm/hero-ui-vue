import type { ComputedRef, InjectionKey } from "vue";
import type { CheckboxVariant } from "../checkbox/context";

export interface CheckboxGroupContext {
  variant: ComputedRef<CheckboxVariant | undefined>;
  value: ComputedRef<string[]>;
  toggle: (key: string) => void;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  name: ComputedRef<string | undefined>;
}

export const checkboxGroupContextKey: InjectionKey<CheckboxGroupContext> = Symbol(
  "hero-ui-vue-checkbox-group",
);
