import { AvatarGroupCount, AvatarGroupRoot } from "./AvatarGroup";

export const AvatarGroup = Object.assign(AvatarGroupRoot, {
  Count: AvatarGroupCount,
});

export { AvatarGroupCount, AvatarGroupRoot };
export { avatarGroupVariants } from "@heroui/styles";
export type { AvatarGroupVariants } from "@heroui/styles";
