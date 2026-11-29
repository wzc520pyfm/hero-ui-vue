import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { Key, Selection, SelectionMode } from "../selection/keys";
import type { ListBoxVariants } from "@heroui/styles";

export type ListBoxVariant = NonNullable<ListBoxVariants["variant"]>;
export type ListBoxItemVariant = "default" | "danger";

export type ListBoxItemRecord = {
  key: Key;
  textValue: string;
  /** Item `isDisabled` or a list `disabledKeys` entry. Keyboard movement uses this. */
  disabled: boolean;
  /** The item's own `isDisabled` prop. Does not include `disabledKeys`. */
  propDisabled: boolean;
  el: HTMLElement | null;
};

export type ListBoxItemRenderProps = {
  isSelected: boolean;
  isFocused: boolean;
  isDisabled: boolean;
  isPressed: boolean;
};

export type ListBoxContext = {
  selectionMode: ComputedRef<SelectionMode>;
  selectedKeys: Ref<Selection>;
  disabledKeys: ComputedRef<Set<Key>>;
  focusedKey: Ref<Key | null>;
  isFocusVisible: Ref<boolean>;
  variant: ComputedRef<ListBoxVariant | undefined>;
  /**
   * List root id. Host pickers pass their list id. Otherwise this is
   * `useId(props.id)`: an explicit id, or a generated one.
   * Option DOM ids are `${listId}-option-${normalizeKey(key)}`.
   */
  listId: ComputedRef<string>;
  isSelected: (key: Key) => boolean;
  isItemDisabled: (key: Key) => boolean;
  select: (key: Key) => void;
  action: (key: Key) => void;
  focusItem: (key: Key) => void;
  registerItem: (item: ListBoxItemRecord) => () => void;
  items: () => ListBoxItemRecord[];
  /**
   * Collection keys replaced during the render currently in flight, i.e. the
   * previous owner was removed and the collection node is new. A new node adopts
   * the id of the node that took its place; a live instance keeps its key and an
   * id change on it throws.
   */
  replacedNodeKeys: () => ReadonlySet<Key>;
  /**
   * Next `react-aria-N` collection key for a node that still has no id.
   * One counter per list, matching `Document.nodeId`. An explicit id does not consume it.
   */
  allocateCollectionId: (explicit?: Key) => Key;
};

export const listBoxContextKey = Symbol("hero-ui-vue-list-box") as InjectionKey<ListBoxContext>;

export type ListBoxItemContext = {
  isSelected: ComputedRef<boolean>;
  isFocused: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isPressed: ComputedRef<boolean>;
  renderProps: () => ListBoxItemRenderProps;
};

export const listBoxItemContextKey = Symbol(
  "hero-ui-vue-list-box-item",
) as InjectionKey<ListBoxItemContext>;
