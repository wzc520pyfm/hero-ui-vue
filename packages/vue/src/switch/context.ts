import type { ComputedRef, InjectionKey } from "vue";
import type { switchVariants } from "@heroui/styles";

export type SwitchSize = "sm" | "md" | "lg";

export type SwitchFieldRenderProps = {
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

export interface SwitchContext {
  slots: ComputedRef<ReturnType<typeof switchVariants>>;
  state: ComputedRef<SwitchFieldRenderProps>;
  toggle: () => void;
}

export const switchContextKey: InjectionKey<SwitchContext> = Symbol("hero-ui-vue-switch");
