import type { ComputedRef, InjectionKey } from "vue";
import type { comboBoxVariants } from "@heroui/styles";
import type { Key } from "../selection/keys";
import type { SelectValue } from "../select/context";

export type ComboBoxSlots = ReturnType<typeof comboBoxVariants>;
export type ComboBoxMenuTrigger = "focus" | "input" | "manual";
export type ComboBoxValue = SelectValue;

export type ComboBoxHostContext = {
  slots: ComputedRef<ComboBoxSlots>;
  isOpen: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  inputValue: ComputedRef<string>;
  selectedItems: ComputedRef<{ key: Key; textValue: string }[]>;
  setInputGroupEl: (el: HTMLElement | null) => void;
};

export const comboBoxHostContextKey: InjectionKey<ComboBoxHostContext> = Symbol(
  "hero-ui-vue.combo-box",
);
