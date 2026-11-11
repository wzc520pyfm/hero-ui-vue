import type { ComputedRef, InjectionKey } from "vue";
import type { paginationVariants } from "@heroui/styles";

export type PaginationSlots = ReturnType<typeof paginationVariants>;

export type PaginationContext = {
  slots: ComputedRef<PaginationSlots>;
};

export const paginationContextKey: InjectionKey<PaginationContext> = Symbol(
  "hero-ui-vue-pagination",
);
