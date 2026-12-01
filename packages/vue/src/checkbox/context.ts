import type { ComputedRef, InjectionKey } from "vue";
import type { checkboxVariants } from "@heroui/styles";
import type { ValidationBehavior } from "../field";

export type CheckboxVariant = "primary" | "secondary";

export type CheckboxFieldRenderProps = {
  isSelected: boolean;
  isIndeterminate: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  isPressed: boolean;
  isHovered: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
};

export interface CheckboxContext {
  slots: ComputedRef<ReturnType<typeof checkboxVariants>>;
  state: ComputedRef<CheckboxFieldRenderProps>;
  toggle: () => void;
  /** Native input props. The input is the focusable checkbox inside `Checkbox.Content`. */
  inputProps: ComputedRef<Record<string, unknown>>;
  validationBehavior: ComputedRef<ValidationBehavior>;
  setInputElement: (el: HTMLInputElement | null) => void;
  focusInput: () => void;
  /** Pointer press already changed selection; ignore the synthetic input `change` that follows. */
  markPressHandled: () => void;
}

export const checkboxContextKey: InjectionKey<CheckboxContext> = Symbol(
  "hero-ui-vue-checkbox",
);
