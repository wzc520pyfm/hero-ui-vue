import type { ComputedRef, InjectionKey } from "vue";
import type { linkVariants } from "@heroui/styles";

export type LinkSlots = ReturnType<typeof linkVariants>;

export const linkContextKey: InjectionKey<{
  slots: ComputedRef<LinkSlots>;
}> = Symbol("hero-ui-vue-link");
