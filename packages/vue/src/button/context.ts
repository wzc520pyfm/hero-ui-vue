import type { ComputedRef, InjectionKey } from "vue";
import type { ButtonSize, ButtonVariant } from "./Button";

/** Internal flag: only direct ButtonGroup children inherit group props. */
export const BUTTON_GROUP_CHILD = "__buttonGroupChild";

export type ButtonGroupContext = {
  size?: ButtonSize;
  variant?: ButtonVariant;
  isDisabled?: boolean;
  fullWidth?: boolean;
};

export const buttonGroupContextKey: InjectionKey<ComputedRef<ButtonGroupContext>> =
  Symbol("hero-ui-vue-button-group");
