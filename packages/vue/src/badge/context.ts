import type { ComputedRef, InjectionKey } from "vue";
import type { badgeVariants } from "@heroui/styles";

export type BadgeSlots = ReturnType<typeof badgeVariants>;

export const badgeContextKey: InjectionKey<{
  slots: ComputedRef<BadgeSlots>;
}> = Symbol("hero-ui-vue-badge");
