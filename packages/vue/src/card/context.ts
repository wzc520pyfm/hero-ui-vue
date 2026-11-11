import type { ComputedRef, InjectionKey } from "vue";
import type { cardVariants } from "@heroui/styles";

export type CardSlots = ReturnType<typeof cardVariants>;

export const cardContextKey: InjectionKey<{
  slots: ComputedRef<CardSlots>;
}> = Symbol("hero-ui-vue-card");
