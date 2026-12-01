import { inject, type ComputedRef, type InjectionKey, type Ref } from "vue";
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
 * RAC virtual focus for a collection whose DOM focus stays on an input.
 * `Autocomplete.Filter` and `ComboBox` provide it. Standalone ListBox, Select,
 * and Dropdown keep real DOM focus.
 *
 * Official `useSelectableCollection` omits `tabIndex` and skips `focusSafely`
 * when `shouldUseVirtualFocus` is set. Arrow keys stay on the input and
 * `aria-activedescendant` names the active option.
 *
 * Autocomplete forwards typing through `onBeforeInput` / `onTextInput` /
 * `onPointerDown`. ComboBox leaves those as no-ops: `useComboBox` clears the
 * focused key from the input value instead, and does not clear it on pointer down.
 */
export type VirtualFocusContext = {
  shouldUseVirtualFocus: true;
  /** Listbox id. The input's `aria-controls` points here. */
  collectionId: string;
  /** Listbox element. Navigation keys are re-dispatched here. */
  collectionEl: Ref<HTMLElement | null>;
  /** Option element id for `aria-activedescendant`. Null when nothing is active. */
  focusedNodeId: Ref<string | null>;
  /** Official FieldInputContext `onKeyDown`. */
  onKeyDown: (event: KeyboardEvent) => void;
  /** `useAutocomplete` reads `beforeinput.inputType` before the value commits. */
  onBeforeInput: (event: InputEvent) => void;
  /**
   * `useAutocomplete` `onChange`. Forward typing virtual-focuses the first
   * item. Backspace, paste, and history clear virtual focus.
   */
  onTextInput: (inputType: string) => void;
  /** Pointer down on the input clears virtual focus while an option is active. */
  onPointerDown: (event: PointerEvent) => void;
};

export const virtualFocusContextKey: InjectionKey<VirtualFocusContext> = Symbol(
  "hero-ui-vue.virtual-focus",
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
