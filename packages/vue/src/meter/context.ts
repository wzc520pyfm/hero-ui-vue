import type { ComputedRef, InjectionKey } from "vue";
import type { meterVariants } from "@heroui/styles";
import type { ProgressRenderProps } from "../progress-value";

export type MeterColor = "default" | "accent" | "success" | "warning" | "danger";
export type MeterSize = "sm" | "md" | "lg";
export type MeterRenderProps = ProgressRenderProps;

export interface MeterContext {
  slots: ComputedRef<ReturnType<typeof meterVariants>>;
  state: ComputedRef<MeterRenderProps>;
}

export const meterContextKey: InjectionKey<MeterContext> = Symbol("hero-ui-vue-meter");
