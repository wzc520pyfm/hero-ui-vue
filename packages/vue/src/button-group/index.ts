import { ButtonGroupRoot } from "./ButtonGroup";
import { ButtonGroupSeparator } from "./Separator";

export const ButtonGroup = Object.assign(ButtonGroupRoot, {
  Separator: ButtonGroupSeparator,
});

export { ButtonGroupRoot, ButtonGroupSeparator };
export type { ButtonGroupOrientation, ButtonGroupSize, ButtonGroupVariant } from "./ButtonGroup";
export { buttonGroupVariants } from "@heroui/styles";
export type { ButtonGroupVariants } from "@heroui/styles";
