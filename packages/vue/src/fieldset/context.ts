import type { ComputedRef, InjectionKey } from "vue";
import type { fieldsetVariants } from "@heroui/styles";

export type FieldsetContext = {
  slots: ComputedRef<ReturnType<typeof fieldsetVariants>>;
};

export const fieldsetContextKey: InjectionKey<FieldsetContext> = Symbol(
  "hero-ui-vue-fieldset",
);
