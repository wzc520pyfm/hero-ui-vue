import type { ComputedRef, InjectionKey } from "vue";
import type { alertVariants, AlertVariants } from "@heroui/styles";

export type AlertStatus = NonNullable<AlertVariants["status"]>;
export type AlertSlots = ReturnType<typeof alertVariants>;

export const alertContextKey: InjectionKey<{
  slots: ComputedRef<AlertSlots>;
  status: ComputedRef<AlertStatus>;
}> = Symbol("hero-ui-vue-alert");
