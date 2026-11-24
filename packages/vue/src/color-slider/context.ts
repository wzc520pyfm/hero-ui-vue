import type { colorSliderVariants } from "@heroui/styles";
import { type ComputedRef, type InjectionKey, inject } from "vue";
import type { Color, ColorChannel } from "../color";

export type ColorSliderSlots = ReturnType<typeof colorSliderVariants>;

export type ColorSliderContext = {
  slots: ComputedRef<ColorSliderSlots>;
  color: ComputedRef<Color>;
  channel: ComputedRef<ColorChannel>;
  orientation: ComputedRef<"horizontal" | "vertical">;
  direction: ComputedRef<"ltr" | "rtl">;
  isDisabled: ComputedRef<boolean>;
  isDragging: ComputedRef<boolean>;
  percent: ComputedRef<number>;
  displayColor: ComputedRef<Color>;
  formattedValue: ComputedRef<string>;
  trackBackground: ComputedRef<string>;
  edgeColors: ComputedRef<{ start: string; end: string }>;
};

export const colorSliderContextKey: InjectionKey<ColorSliderContext> = Symbol("hero-color-slider");

export function useColorSlider(): ColorSliderContext | null {
  return inject(colorSliderContextKey, null);
}
