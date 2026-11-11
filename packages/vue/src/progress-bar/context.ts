import type { ComputedRef, InjectionKey } from "vue";
import type { progressBarVariants } from "@heroui/styles";
import type { ProgressRenderProps } from "../progress-value";

export type ProgressBarColor = "default" | "accent" | "success" | "warning" | "danger";
export type ProgressBarSize = "sm" | "md" | "lg";
export type ProgressBarRenderProps = ProgressRenderProps;

export interface ProgressBarContext {
  slots: ComputedRef<ReturnType<typeof progressBarVariants>>;
  state: ComputedRef<ProgressBarRenderProps>;
}

export const progressBarContextKey: InjectionKey<ProgressBarContext> = Symbol(
  "hero-ui-vue-progress-bar",
);
