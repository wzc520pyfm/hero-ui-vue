import { ToggleButtonGroupRoot } from "./ToggleButtonGroup";
import { ToggleButtonGroupSeparator } from "./Separator";

export const ToggleButtonGroup = Object.assign(ToggleButtonGroupRoot, {
  Separator: ToggleButtonGroupSeparator,
});

export { ToggleButtonGroupRoot, ToggleButtonGroupSeparator };
export type {
  ToggleButtonGroupKey,
  ToggleButtonGroupOrientation,
  ToggleButtonGroupSelectionMode,
} from "./ToggleButtonGroup";
export { toggleButtonGroupVariants } from "@heroui/styles";
export type { ToggleButtonGroupVariants } from "@heroui/styles";
