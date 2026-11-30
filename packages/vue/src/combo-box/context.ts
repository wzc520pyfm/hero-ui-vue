import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { comboBoxVariants } from "@heroui/styles";
import type { ComboBoxVariant } from "./ComboBox";
import type { Key } from "../selection/keys";
import type { SelectValue } from "../select/context";

export type ComboBoxSlots = ReturnType<typeof comboBoxVariants>;
export type ComboBoxMenuTrigger = "focus" | "input" | "manual";
export type ComboBoxValue = SelectValue;

export type ComboBoxHostContext = {
  slots: ComputedRef<ComboBoxSlots>;
  /** Visual variant inherited from the ComboBox root; children fall back to it. */
  variant: ComputedRef<ComboBoxVariant | undefined>;
  isOpen: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  inputValue: ComputedRef<string>;
  selectedItems: ComputedRef<{ key: Key; textValue: string; value?: unknown }[]>;
  setInputGroupEl: (el: HTMLElement | null) => void;
  /** Stable id for ComboBox.Value, wired to the input aria-describedby when present. */
  valueId: string;
  isValuePresent: Ref<boolean>;
};

export const comboBoxHostContextKey: InjectionKey<ComboBoxHostContext> = Symbol(
  "hero-ui-vue.combo-box",
);
