import type { ComputedRef, InjectionKey } from "vue";
import type { ToggleButtonVariants } from "@heroui/styles";

export const TOGGLE_BUTTON_GROUP_CHILD = "__toggleButtonGroupChild";

export type ToggleButtonGroupSelectionMode = "single" | "multiple";

export type ToggleButtonGroupContext = {
  size?: NonNullable<ToggleButtonVariants["size"]>;
  variant?: NonNullable<ToggleButtonVariants["variant"]>;
  isDisabled?: boolean;
  selectionMode: ToggleButtonGroupSelectionMode;
  selectedKeys: Set<string>;
  isSelected: (key: string) => boolean;
  toggle: (key: string) => void;
};

export const toggleButtonGroupContextKey: InjectionKey<ComputedRef<ToggleButtonGroupContext>> =
  Symbol("hero-ui-vue-toggle-button-group");
