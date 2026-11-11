import type { ComputedRef, InjectionKey } from "vue";
import type { chipVariants } from "@heroui/styles";

export type ChipSlots = ReturnType<typeof chipVariants>;

export const chipContextKey: InjectionKey<{
  slots: ComputedRef<ChipSlots>;
}> = Symbol("hero-ui-vue-chip");
