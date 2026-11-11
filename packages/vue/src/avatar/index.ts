import { AvatarFallback, AvatarImage, AvatarRoot } from "./Avatar";

export const Avatar = Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
});

export { AvatarFallback, AvatarImage, AvatarRoot };
export type { AvatarColor, AvatarSize, AvatarVariant } from "./context";
