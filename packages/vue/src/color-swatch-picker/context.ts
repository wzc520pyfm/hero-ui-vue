import type { colorSwatchPickerVariants } from "@heroui/styles";
import { type ComputedRef, type InjectionKey, inject } from "vue";
import type { Color } from "../color";

export type ColorSwatchPickerSlots = ReturnType<typeof colorSwatchPickerVariants>;

export type ColorSwatchPickerContext = {
  slots: ComputedRef<ColorSwatchPickerSlots>;
  value: ComputedRef<Color | null>;
  setValue: (color: Color) => void;
  isDisabled: ComputedRef<boolean>;
  register: (item: { el: HTMLElement; color: Color; disabled: ComputedRef<boolean> }) => () => void;
};

export type ColorSwatchPickerItemContext = {
  color: ComputedRef<Color>;
  isSelected: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
};

export const colorSwatchPickerContextKey: InjectionKey<ColorSwatchPickerContext> =
  Symbol("hero-color-swatch-picker");
export const colorSwatchPickerItemContextKey: InjectionKey<ColorSwatchPickerItemContext> =
  Symbol("hero-color-swatch-picker-item");

export function useColorSwatchPicker(): ColorSwatchPickerContext | null {
  return inject(colorSwatchPickerContextKey, null);
}

export function useColorSwatchPickerItem(): ColorSwatchPickerItemContext | null {
  return inject(colorSwatchPickerItemContextKey, null);
}
