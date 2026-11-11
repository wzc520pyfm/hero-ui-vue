import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { avatarVariants, AvatarVariants } from "@heroui/styles";

export const AVATAR_GROUP_CHILD = "__avatarGroupChild";

export type AvatarSize = NonNullable<AvatarVariants["size"]>;
export type AvatarColor = NonNullable<AvatarVariants["color"]>;
export type AvatarVariant = NonNullable<AvatarVariants["variant"]>;
export type AvatarSlots = ReturnType<typeof avatarVariants>;
export type AvatarImageStatus = "idle" | "loading" | "loaded" | "error";

export type AvatarContext = {
  slots: ComputedRef<AvatarSlots>;
  color: ComputedRef<AvatarColor>;
  status: Ref<AvatarImageStatus>;
  hasImage: Ref<boolean>;
};

export const avatarContextKey: InjectionKey<AvatarContext> = Symbol("hero-ui-vue-avatar");

export type AvatarGroupContext = {
  slots: ComputedRef<ReturnType<(typeof import("@heroui/styles"))["avatarGroupVariants"]>>;
  size?: AvatarSize;
  color?: AvatarColor;
  variant?: AvatarVariant;
};

export const avatarGroupContextKey: InjectionKey<ComputedRef<AvatarGroupContext>> =
  Symbol("hero-ui-vue-avatar-group");
