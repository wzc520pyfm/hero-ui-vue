import { inject, type ComputedRef, type InjectionKey, type Ref } from "vue";
import type { modalVariants } from "@heroui/styles";

export type ModalPlacement = "auto" | "top" | "center" | "bottom";
export type ModalSize = "xs" | "sm" | "md" | "lg" | "cover" | "full";
export type ModalScroll = "inside" | "outside";
export type ModalBackdropVariant = "opaque" | "blur" | "transparent";

export type ModalStyleContext = {
  slots: ComputedRef<ReturnType<typeof modalVariants>>;
  placement: Ref<ModalPlacement>;
  scroll: Ref<ModalScroll>;
  size: Ref<ModalSize>;
  variant: Ref<ModalBackdropVariant>;
  headingId: string;
};

export const modalContextKey = Symbol("hero-ui-vue-modal") as InjectionKey<ModalStyleContext>;

export function useModalContext(): ModalStyleContext | null {
  return inject(modalContextKey, null);
}
