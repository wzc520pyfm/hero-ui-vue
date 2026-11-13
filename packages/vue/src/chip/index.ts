import { Chip as ChipRoot } from "./Chip";
import { ChipLabel } from "./ChipLabel";

export const Chip = Object.assign(ChipRoot, {
  Label: ChipLabel,
});

export { ChipLabel };
export type { ChipColor, ChipSize, ChipVariant } from "./Chip";
export { chipVariants } from "@heroui/styles";
export type { ChipVariants } from "@heroui/styles";
