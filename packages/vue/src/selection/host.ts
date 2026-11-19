import type { ComputedRef, InjectionKey } from "vue";
import type { Key, Selection, SelectionMode } from "./keys";

export type ListBoxHostContext = {
  selectionMode: ComputedRef<SelectionMode>;
  selectedKeys: ComputedRef<Selection>;
  disabledKeys: ComputedRef<Set<Key>>;
  setSelectedKeys: (value: Selection) => void;
  onItemChosen: (key: Key) => void;
  rememberItem: (item: { key: Key; textValue: string }) => void;
  listId: string;
};

export const listBoxHostContextKey: InjectionKey<ListBoxHostContext> = Symbol(
  "hero-ui-vue.list-box-host",
);

export type ListFilterContext = {
  isVisible: (textValue: string, key: Key) => boolean;
};

export const listFilterContextKey: InjectionKey<ListFilterContext> = Symbol(
  "hero-ui-vue.list-filter",
);

export type CollectionInputContext = {
  inputValue: ComputedRef<string>;
  setInputValue: (value: string) => void;
  isDisabled: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  isRequired?: ComputedRef<boolean>;
  isInvalid?: ComputedRef<boolean>;
  onFocus?: () => void;
  onInput?: () => void;
  onInvalid?: (event: Event) => void;
  listId?: string;
  isOpen?: ComputedRef<boolean>;
  open?: (trigger?: "focus" | "input" | "manual") => void;
  toggle?: (trigger?: "focus" | "input" | "manual") => void;
};

export const collectionInputContextKey: InjectionKey<CollectionInputContext> = Symbol(
  "hero-ui-vue.collection-input",
);
