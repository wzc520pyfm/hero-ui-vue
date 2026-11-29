import type { ComputedRef, InjectionKey } from "vue";
import type { autocompleteVariants } from "@heroui/styles";
import type { Key, Selection, SelectionMode } from "../selection/keys";
import type { SelectValue } from "../select/context";

export type AutocompleteValue = SelectValue;
export type AutocompleteItemInfo = { key: Key; textValue: string; value?: unknown };
export type AutocompleteSlots = ReturnType<typeof autocompleteVariants>;

export type AutocompleteHostContext = {
  selectionMode: ComputedRef<SelectionMode>;
  selectedKeys: ComputedRef<Selection>;
  disabledKeys: ComputedRef<Set<Key>>;
  setSelectedKeys: (value: Selection) => void;
  onItemChosen: (key: Key) => void;
  rememberItem: (item: AutocompleteItemInfo) => void;
  selectedItems: ComputedRef<AutocompleteItemInfo[]>;
  isOpen: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  placeholder: ComputedRef<string>;
  slots: ComputedRef<AutocompleteSlots>;
  onClear?: () => void;
  hasClearButton: () => boolean;
  registerClearButton: () => () => void;
  listId: string;
  triggerDisabled: ComputedRef<boolean>;
  setTriggerDisabled: (value: boolean) => void;
};

export const autocompleteHostContextKey: InjectionKey<AutocompleteHostContext> = Symbol(
  "hero-ui-vue.autocomplete",
);
