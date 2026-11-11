import type { ComputedRef, InjectionKey } from "vue";
import type { progressCircleVariants } from "@heroui/styles";
import type { ProgressRenderProps } from "../progress-value";

export type ProgressCircleColor = "default" | "accent" | "success" | "warning" | "danger";
export type ProgressCircleSize = "sm" | "md" | "lg";
export type ProgressCircleRenderProps = ProgressRenderProps;

export const PROGRESS_CIRCLE_STROKE_WIDTH = 4;
export const PROGRESS_CIRCLE_CENTER = 18;
export const PROGRESS_CIRCLE_RADIUS = PROGRESS_CIRCLE_CENTER - PROGRESS_CIRCLE_STROKE_WIDTH / 2;
export const PROGRESS_CIRCLE_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_CIRCLE_RADIUS;

export interface ProgressCircleContext {
  slots: ComputedRef<ReturnType<typeof progressCircleVariants>>;
  state: ComputedRef<ProgressCircleRenderProps>;
}

export const progressCircleContextKey: InjectionKey<ProgressCircleContext> = Symbol(
  "hero-ui-vue-progress-circle",
);
