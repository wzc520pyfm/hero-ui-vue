import { BreadcrumbsItem, BreadcrumbsRoot } from "./Breadcrumbs";

export const Breadcrumbs = Object.assign(BreadcrumbsRoot, {
  Item: BreadcrumbsItem,
});

export { BreadcrumbsItem, BreadcrumbsRoot };
export { breadcrumbsVariants } from "@heroui/styles";
export type { BreadcrumbsVariants } from "@heroui/styles";
