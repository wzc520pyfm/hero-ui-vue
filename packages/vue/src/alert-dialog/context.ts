import { inject, type ComputedRef, type InjectionKey, type Ref } from "vue";
import type { alertDialogVariants } from "@heroui/styles";

export type AlertDialogPlacement = "auto" | "top" | "center" | "bottom";
export type AlertDialogSize = "xs" | "sm" | "md" | "lg" | "cover";
export type AlertDialogBackdropVariant = "opaque" | "blur" | "transparent";
export type AlertDialogStatus = "default" | "accent" | "success" | "warning" | "danger";

export type AlertDialogStyleContext = {
  slots: ComputedRef<ReturnType<typeof alertDialogVariants>>;
  placement: Ref<AlertDialogPlacement>;
  size: Ref<AlertDialogSize>;
  variant: Ref<AlertDialogBackdropVariant>;
  headingId: string;
};

export const alertDialogContextKey = Symbol(
  "hero-ui-vue-alert-dialog",
) as InjectionKey<AlertDialogStyleContext>;

export function useAlertDialogContext(): AlertDialogStyleContext | null {
  return inject(alertDialogContextKey, null);
}
