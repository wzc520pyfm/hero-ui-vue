import type { ComputedRef, InjectionKey } from "vue";
import type { CheckboxVariant } from "../checkbox/context";
import type { ValidationBehavior } from "../field";

export interface CheckboxGroupItemValidation {
  isInvalid: boolean;
  errors: string[];
}

/**
 * Group state consumed by Checkbox. Mirrors react-aria-components 1.22.1
 * `CheckboxGroupState` plus the data `useCheckboxGroup` stores for items.
 */
export interface CheckboxGroupContext {
  variant: ComputedRef<CheckboxVariant | undefined>;
  value: ComputedRef<string[]>;
  toggle: (key: string) => void;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  /** Displayed invalid state (prop, server, committed client/native). */
  isInvalid: ComputedRef<boolean>;
  /**
   * RAC `state.isRequired`: the group is required and nothing is selected.
   * Becomes false once one checkbox is checked, which drops native `required`.
   */
  isRequired: ComputedRef<boolean>;
  name: ComputedRef<string | undefined>;
  form: ComputedRef<string | undefined>;
  validationBehavior: ComputedRef<ValidationBehavior>;
  /** Ids from the group's Description / FieldError, added to each checkbox input. */
  describedBy: ComputedRef<string | undefined>;
  /** Realtime custom group `validate` message. Native inputs use it as custom validity. */
  nativeErrorMessage: ComputedRef<string>;
  setItemValidation: (value: string, result: CheckboxGroupItemValidation | null) => void;
  commitValidation: () => void;
  /** Focus callback for the group's inputs, so form validation can move focus. */
  registerFocus: (focus: () => void) => () => void;
}

export const checkboxGroupContextKey: InjectionKey<CheckboxGroupContext> = Symbol(
  "hero-ui-vue-checkbox-group",
);
