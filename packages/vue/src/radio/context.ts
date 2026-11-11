import type { ComputedRef, InjectionKey } from "vue";
import type { radioVariants } from "@heroui/styles";

export type RadioFieldRenderProps = {
  isSelected: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  isPressed: boolean;
  isHovered: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
};

export interface RadioContext {
  slots: ComputedRef<ReturnType<typeof radioVariants>>;
  state: ComputedRef<RadioFieldRenderProps>;
  select: () => void;
}

export const radioContextKey: InjectionKey<RadioContext> = Symbol("hero-ui-vue-radio");
