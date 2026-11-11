import type { ComputedRef, InjectionKey } from "vue";
import type { breadcrumbsVariants } from "@heroui/styles";
import type { VNode } from "vue";

export type BreadcrumbsSlots = ReturnType<typeof breadcrumbsVariants>;

export type BreadcrumbsContext = {
  slots: ComputedRef<BreadcrumbsSlots>;
  separator: ComputedRef<unknown>;
  separatorSlot: () => import("vue").VNode[] | undefined;
  isDisabled: ComputedRef<boolean>;
};

export const BREADCRUMB_LAST = "__breadcrumbLast";

export const breadcrumbsContextKey: InjectionKey<BreadcrumbsContext> = Symbol(
  "hero-ui-vue-breadcrumbs",
);
