import { inject, type ComputedRef, type InjectionKey } from "vue";
import type { Key, Selection, SelectionMode } from "./keys";

/**
 * Props RAC `SelectValue` passes when an item's children are a function.
 * Every interaction flag is false, and `selectionMode` stays `"single"` even
 * when the select allows multiple selection.
 */
export type CollectionItemRenderProps = {
  isHovered: boolean;
  isPressed: boolean;
  isSelected: boolean;
  isFocused: boolean;
  isFocusVisible: boolean;
  isDisabled: boolean;
  selectionMode: "single";
  selectionBehavior: "toggle";
};

export type CollectionItemChildren = (props: CollectionItemRenderProps) => unknown;

export type RememberedCollectionItem = {
  key: Key;
  textValue: string;
  value?: unknown;
  /** Item slot. Select.Value calls it the way RAC SelectValue calls function children. */
  children?: CollectionItemChildren;
};

export type ListBoxHostContext = {
  selectionMode: ComputedRef<SelectionMode>;
  selectedKeys: ComputedRef<Selection>;
  disabledKeys: ComputedRef<Set<Key>>;
  setSelectedKeys: (value: Selection) => void;
  onItemChosen: (key: Key) => void;
  rememberItem: (item: RememberedCollectionItem) => void;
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

/**
 * True while a closed picker renders its collection off-document.
 * React Aria wraps that pass in a hidden `<template>` and `createHideableComponent`
 * makes SearchField, TextField, and Input return null, so their form name and
 * auto-focus never mount until the popover opens.
 */
export const hiddenCollectionContextKey: InjectionKey<true> = Symbol(
  "hero-ui-vue.hidden-collection",
);

export function isHiddenCollection(): boolean {
  return inject(hiddenCollectionContextKey, false) === true;
}
