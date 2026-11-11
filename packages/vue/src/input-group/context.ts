import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { inputGroupVariants } from "@heroui/styles";

export type InputGroupContext = {
  slots: ComputedRef<ReturnType<typeof inputGroupVariants>>;
  groupEl: Ref<HTMLElement | null>;
};

export const inputGroupContextKey: InjectionKey<InputGroupContext> = Symbol(
  "hero-ui-vue-input-group",
);
