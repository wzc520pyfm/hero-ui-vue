import { BadgeAnchor, BadgeRoot } from "./Badge";
import { BadgeLabel } from "./BadgeLabel";

export const Badge = Object.assign(BadgeRoot, {
  Anchor: BadgeAnchor,
  Label: BadgeLabel,
});

export { BadgeAnchor, BadgeLabel, BadgeRoot };
export type { BadgeColor, BadgePlacement, BadgeSize, BadgeVariant } from "./Badge";
export { badgeVariants } from "@heroui/styles";
export type { BadgeVariants } from "@heroui/styles";
