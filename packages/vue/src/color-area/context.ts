import type { colorAreaVariants } from "@heroui/styles";
import { type ComputedRef, type InjectionKey, inject } from "vue";
import type { Color, ColorChannel } from "../color";

export type ColorAreaSlots = ReturnType<typeof colorAreaVariants>;

export type ColorAreaContext = {
  slots: ComputedRef<ColorAreaSlots>;
  color: ComputedRef<Color>;
  xChannel: ComputedRef<ColorChannel>;
  yChannel: ComputedRef<ColorChannel>;
  direction: ComputedRef<"ltr" | "rtl">;
  isDisabled: ComputedRef<boolean>;
  isDragging: ComputedRef<boolean>;
  thumbPosition: ComputedRef<{ x: number; y: number }>;
  background: ComputedRef<{ background: string; backgroundBlendMode?: string }>;
};

export const colorAreaContextKey: InjectionKey<ColorAreaContext> = Symbol("hero-color-area");

export function useColorArea(): ColorAreaContext | null {
  return inject(colorAreaContextKey, null);
}
