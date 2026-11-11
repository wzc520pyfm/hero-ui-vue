import type { colorInputGroupVariants } from "@heroui/styles";
import { type ComputedRef, type InjectionKey, inject, type Ref } from "vue";
import type { Color, ColorChannel, ColorSpace } from "../color";

export type ColorInputGroupSlots = ReturnType<typeof colorInputGroupVariants>;

export type ColorFieldContext = {
  color: ComputedRef<Color | null>;
  setColor: (color: Color | null) => void;
  channel: ComputedRef<ColorChannel | undefined>;
  colorSpace: ComputedRef<ColorSpace | undefined>;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  isWheelDisabled: ComputedRef<boolean>;
  inputId: string;
  name: ComputedRef<string | undefined>;
  describedBy: ComputedRef<string | undefined>;
  labelledBy: ComputedRef<string | undefined>;
  autoFocus: boolean;
  inputValue: Ref<string>;
  markDirty: () => void;
  commitInput: () => void;
  onWheel: (event: WheelEvent) => void;
};

export type ColorInputGroupContext = {
  slots: ComputedRef<ColorInputGroupSlots>;
};

export const colorFieldContextKey: InjectionKey<ColorFieldContext> = Symbol("hero-color-field");
export const colorInputGroupContextKey: InjectionKey<ColorInputGroupContext> = Symbol(
  "hero-color-input-group",
);

export function useColorField(): ColorFieldContext | null {
  return inject(colorFieldContextKey, null);
}

export function useColorInputGroup(): ColorInputGroupContext | null {
  return inject(colorInputGroupContextKey, null);
}
