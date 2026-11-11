import { inject, type ComputedRef, type InjectionKey, type Ref } from "vue";
import type { drawerVariants } from "@heroui/styles";

export type DrawerPlacement = "top" | "bottom" | "left" | "right";
export type DrawerBackdropVariant = "opaque" | "blur" | "transparent";

export type DrawerStyleContext = {
  slots: ComputedRef<ReturnType<typeof drawerVariants>>;
  placement: Ref<DrawerPlacement>;
  variant: Ref<DrawerBackdropVariant>;
  isDismissable: Ref<boolean>;
  headingId: string;
};

export const drawerContextKey = Symbol("hero-ui-vue-drawer") as InjectionKey<DrawerStyleContext>;

export function useDrawerContext(): DrawerStyleContext | null {
  return inject(drawerContextKey, null);
}
