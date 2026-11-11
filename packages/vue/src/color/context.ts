import { type ComputedRef, type InjectionKey, inject } from "vue";
import type { Color } from "./types";

export type ColorValueContext = {
  value: ComputedRef<Color>;
  setValue: (color: Color) => void;
};

export const colorValueContextKey: InjectionKey<ColorValueContext> = Symbol("hero-color-value");

export function useOptionalColorValue(): ColorValueContext | null {
  return inject(colorValueContextKey, null);
}
