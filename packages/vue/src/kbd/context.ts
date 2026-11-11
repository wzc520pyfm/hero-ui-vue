import type { ComputedRef, InjectionKey } from "vue";
import type { kbdVariants } from "@heroui/styles";

export type KbdSlots = ReturnType<typeof kbdVariants>;

export const kbdContextKey: InjectionKey<{
  slots: ComputedRef<KbdSlots>;
}> = Symbol("hero-ui-vue-kbd");
