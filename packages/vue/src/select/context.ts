import type { ComputedRef, InjectionKey } from "vue";
import type { selectVariants } from "@heroui/styles";
import type { Key, Selection, SelectionMode } from "../selection/keys";

export type SelectValue = Key | Key[] | null;

export type SelectItemInfo = {
  key: Key;
  textValue: string;
  /** Official collection node `value`: the source item, when one was stamped. */
  value?: unknown;
};

export type SelectSlots = ReturnType<typeof selectVariants>;

export type SelectHostContext = {
  selectionMode: ComputedRef<SelectionMode>;
  selectedKeys: ComputedRef<Selection>;
  disabledKeys: ComputedRef<Set<Key>>;
  setSelectedKeys: (value: Selection) => void;
  onItemChosen: (key: Key) => void;
  rememberItem: (item: SelectItemInfo) => void;
  selectedItems: ComputedRef<SelectItemInfo[]>;
  isOpen: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  placeholder: ComputedRef<string>;
  slots: ComputedRef<SelectSlots>;
  onClear?: () => void;
  hasClearButton: () => boolean;
  registerClearButton: () => () => void;
  listId: string;
  triggerDisabled: ComputedRef<boolean>;
  setTriggerDisabled: (value: boolean) => void;
};

export const selectHostContextKey: InjectionKey<SelectHostContext> = Symbol("hero-ui-vue.select");
