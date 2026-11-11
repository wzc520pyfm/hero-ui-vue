import type { ComputedRef, InjectionKey } from "vue";
import type { checkboxVariants } from "@heroui/styles";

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
}

export const checkboxContextKey: InjectionKey<CheckboxContext> = Symbol(
  "hero-ui-vue-checkbox",
);
