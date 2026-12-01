import {
  cloneVNode,
  computed,
  defineComponent,
  h,
  getCurrentInstance,
  inject,
  isVNode,
  nextTick,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  provide,
  ref,
  useAttrs,
  useId,
  watch,
  type PropType,
  type VNode,
} from "vue";
import {
  BehaviorElement,
  focusSafely,
  getInteractionModality,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import {
  listboxItemVariants,
  listboxSectionVariants,
  listboxVariants,
  type ListBoxVariants,
} from "@heroui/styles";
import { Header } from "../header";
import { useLocale } from "../i18n";
import { cachedCollator } from "../i18n/use-collator";
import { listBoxHostContextKey, listFilterContextKey, virtualFocusContextKey } from "../selection/host";
import { moveAriaVirtualFocus, scrollOptionIntoView } from "../selection/virtual-focus";
import { tableVirtualizerContextKey } from "../table/context";
import {
  computeListWindow,
  DEFAULT_LIST_VIEWPORT,
  resolveListLayoutOptions,
} from "../table/list-window";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  buildVirtualList,
  collectionSearchText,
  createItemMetaCache,
  type VirtualCatalogItem,
  type VirtualListParts,
} from "./virtual-layout";
import {
  isKeySelected,
  normalizeSelection,
  toKeySet,
  type Key,
  type Selection,
  type SelectionMode,
} from "../selection/keys";
import {
  listBoxContextKey,
  listBoxItemContextKey,
  type ListBoxItemRecord,
  type ListBoxItemVariant,
  type ListBoxVariant,
} from "./context";
import {
  assertImmutableCollectionId,
  createCollectionNodeIdAllocator,
  listBoxItemDomId,
} from "./item-id";

export type { ListBoxVariants, ListBoxVariant, ListBoxItemVariant, Key, Selection, SelectionMode };

const CHECKMARK = {
  "aria-hidden": "true",
  "data-slot": "list-box-item-indicator--checkmark",
  fill: "none",
  role: "presentation",
  stroke: "currentColor",
  "stroke-dasharray": 22,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": 2,
  viewBox: "0 0 17 18",
};

function isItemKey(value: unknown): value is Key {
  return typeof value === "string" || typeof value === "number";
}

/** `rendered.props.id ?? item.key ?? item.id` from `useCachedChildren`. */
function dataItemKey(item: unknown): Key | null {
  if (!item || typeof item !== "object") return null;
  const record = item as { key?: unknown; id?: unknown };
  if (isItemKey(record.key)) return record.key;
  if (isItemKey(record.id)) return record.id;
  return null;
}

/**
 * Stamp a collection row the way `useCachedChildren({ addIdAndValue: true })` does.
 * `value: item` is always applied, including rows with an explicit id and rows
 * with no inferable id. An explicit rendered id is kept; otherwise the data key
 * wins over the data id. When both are missing, the id stays unset and the item
 * draws `react-aria-N`.
 */
function stampCollectionChildren(source: unknown, item: unknown): unknown {
  if (Array.isArray(source)) return source.map((child) => stampCollectionChildren(child, item));
  if (!isVNode(source)) return source;
  const props = (source.props ?? {}) as Record<string, unknown>;
  const stamp: Record<string, unknown> = { value: item };
  if (!isItemKey(props.id)) {
    const id = dataItemKey(item);
    if (id != null) stamp.id = id;
  }
  return cloneVNode(source, stamp);
}

function listSpacer(height: number) {
  if (height <= 0) return null;
  return h("div", {
    role: "presentation",
    "aria-hidden": "true",
    style: { height: `${height}px`, flexShrink: "0" },
  });
}

function windowRows<T>(
  items: readonly T[],
  virtualizer: {
    isListLayout: { value: boolean };
    scrollTop: { value: number };
    viewportHeight: { value: number };
    layoutOptions: { value: Parameters<typeof resolveListLayoutOptions>[0] };
  } | null,
) {
  if (!virtualizer?.isListLayout.value) {
    return {
      top: 0,
      bottom: 0,
      rows: items.map((item, index) => ({ item, index })),
    };
  }
  const windowed = computeListWindow({
    scrollTop: virtualizer.scrollTop.value,
    viewportHeight: virtualizer.viewportHeight.value,
    itemCount: items.length,
    options: virtualizer.layoutOptions.value,
  });
  return {
    top: windowed.top,
    bottom: windowed.bottom,
    rows: items.slice(windowed.start, windowed.end).map((item, offset) => ({
      item,
      index: windowed.start + offset,
    })),
  };
}

function flattenKeys(value: Selection | Iterable<Key> | undefined): Selection | undefined {
  if (value == null) return undefined;
  return normalizeSelection(value);
}

/** `useId(props.id)` keeps a non-empty string id and generates one otherwise. */
function explicitListId(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

/** Vue camelizes `aria-label` to `ariaLabel`. Read both so template attrs survive. */
function ariaValue(
  props: object,
  attrs: object,
  kebab: "aria-label" | "aria-labelledby",
  camel: "ariaLabel" | "ariaLabelledby",
): string | undefined {
  const sources = [props, attrs] as Record<string, unknown>[];
  for (const source of sources) {
    const value = source[kebab] ?? source[camel];
    if (typeof value === "string") return value;
  }
  return undefined;
}

type CollectionIdAllocator = ReturnType<typeof createCollectionNodeIdAllocator>;

function callSlotChildren(source: unknown, props?: unknown): unknown {
  if (typeof source === "function") return (source as (slotProps?: unknown) => unknown)(props);
  if (Array.isArray(source)) return source;
  if (source && typeof source === "object") {
    const slots = source as { default?: unknown };
    if (typeof slots.default === "function") {
      return (slots.default as (slotProps?: unknown) => unknown)(props);
    }
  }
  return null;
}

/** Keep the first collection key at a path as both the id and (for branch nodes) vnode key. */
function stampCollectionNodeId(
  source: VNode,
  collectionIds: CollectionIdAllocator,
  path: string,
): { key: Key; id: Key } {
  const explicit = source.props?.id;
  const key = collectionIds.nodeKey(explicit, path);
  return { key, id: isItemKey(explicit) ? explicit : key };
}

/**
 * Post-order walk that stamps generated collection ids (`react-aria-N`) onto vnodes,
 * children before parents, matching `Document.setProps` (`id ?? react-aria-${++nodeId}`).
 * An explicit id wins and never consumes the counter; a keyless node gets the next one.
 */
function stampCollectionIds(source: unknown, collectionIds: CollectionIdAllocator, path: string): unknown {
  if (Array.isArray(source)) {
    return source.map((child, index) => stampCollectionIds(child, collectionIds, `${path}/${index}`));
  }
  if (!isVNode(source)) return source;
  const type = source.type;
  if (type === ListBoxCollection) {
    const items = Array.isArray(source.props?.items)
      ? (source.props.items as readonly unknown[])
      : null;
    if (items) {
      const out: unknown[] = [];
      for (let index = 0; index < items.length; index += 1) {
        const item = items[index];
        const resolved = callSlotChildren(source.children, { item, index });
        const withIds = stampCollectionChildren(resolved, item);
        const stamped = stampCollectionIds(withIds, collectionIds, `${path}/item/${index}`);
        if (Array.isArray(stamped)) out.push(...stamped);
        else if (stamped != null) out.push(stamped);
      }
      return out;
    }
    let call = 0;
    const stamped = (slotProps?: unknown) => {
      const resolved = callSlotChildren(source.children, slotProps);
      const item = (slotProps as { item?: unknown } | undefined)?.item;
      const withIds = stampCollectionChildren(resolved, item);
      return stampCollectionIds(withIds, collectionIds, `${path}/item/${call++}`);
    };
    const base = (source.children ?? {}) as Record<string, unknown>;
    const clone: VNode = { ...source, children: { ...base, default: stamped } };
    return clone;
  }
  if (type === ListBoxSection) {
    const stampedChildren = stampCollectionIds(callSlotChildren(source.children), collectionIds, `${path}/child`);
    const { key: sectionKey, id } = stampCollectionNodeId(source, collectionIds, path);
    const clone: VNode = {
      ...source,
      key: sectionKey,
      props: { ...(source.props ?? {}), id },
    };
    if (typeof source.children === "function") clone.children = () => stampedChildren;
    else if (Array.isArray(source.children)) clone.children = stampedChildren;
    else if (source.children && typeof source.children === "object") {
      clone.children = { ...(source.children as Record<string, unknown>), default: () => stampedChildren };
    }
    return clone;
  }
  if (type === ListBoxLoadMoreItem || type === Header) {
    const { key, id } = stampCollectionNodeId(source, collectionIds, path);
    const clone: VNode = { ...source, key, props: { ...(source.props ?? {}), id } };
    return clone;
  }
  if (type === ListBoxItem) {
    const { id } = stampCollectionNodeId(source, collectionIds, path);
    const clone: VNode = { ...source, props: { ...(source.props ?? {}), id } };
    return clone;
  }
  return source;
}

export const ListBoxRoot = defineComponent({
  name: "HeroListBox",
  inheritAttrs: false,
  props: {
    selectionMode: { type: String as PropType<SelectionMode>, default: "single" },
    selectedKeys: { type: [String, Object, Array] as PropType<Selection | Iterable<Key>>, default: undefined },
    defaultSelectedKeys: { type: [String, Object, Array] as PropType<Selection | Iterable<Key>>, default: undefined },
    disabledKeys: { type: Object as PropType<Iterable<Key>>, default: undefined },
    variant: { type: String as PropType<ListBoxVariant>, default: "default" },
    items: { type: Array as PropType<readonly unknown[] | undefined>, default: undefined },
    /**
     * Drops the virtual item-meta cache when an entry changes.
     * React Aria `Collection` `dependencies`, forwarded by Hero UI ListBox.
     */
    dependencies: { type: Array as PropType<readonly unknown[] | undefined>, default: undefined },
    renderEmptyState: { type: Function as PropType<(() => unknown) | undefined>, default: undefined },
    /**
     * Vue stand-in for React `render={(props) => <div {...props} />}`.
     * A string tag or component replaces the root element. Extra attributes
     * such as `data-custom` fall through onto that element.
     */
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
    "aria-label": { type: String, default: undefined },
    "aria-labelledby": { type: String, default: undefined },
  },
  emits: {
    "update:selectedKeys": (_value: Selection) => true,
    "selection-change": (_value: Selection) => true,
    selectionChange: (_value: Selection) => true,
    action: (_key: Key) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const host = inject(listBoxHostContextKey, null);
    const filter = inject(listFilterContextKey, null);
    /**
     * Set inside RAC Autocomplete (`Autocomplete.Filter`) and ComboBox.
     * Standalone lists, Select, and Dropdown leave this null and keep real DOM focus.
     */
    const virtualFocus = inject(virtualFocusContextKey, null);
    /**
     * React Aria `useListBox` stores `useId(props.id)` on `listData`.
     * A picker host already owns that id (`aria-controls`). A standalone
     * list uses an explicit `id`, then Vue `useId()`.
     */
    const generatedListId = useId();
    const listId = computed(
      () => host?.listId || explicitListId(attrs.id) || generatedListId,
    );
    const virtualizer = inject(tableVirtualizerContextKey, null);
    const itemMetaCaches = createItemMetaCache();
    const items: ListBoxItemRecord[] = [];
    let virtualCatalog: VirtualCatalogItem[] = [];
    const internal = ref<Selection>(
      flattenKeys(props.defaultSelectedKeys) ?? new Set(),
    );
    const selectedKeys = computed<Selection>({
      get() {
        if (props.selectedKeys !== undefined) return flattenKeys(props.selectedKeys) ?? new Set();
        if (host) return host.selectedKeys.value;
        return internal.value;
      },
      set(value) {
        if (props.selectedKeys === undefined && !host) internal.value = value;
        host?.setSelectedKeys(value);
        emit("update:selectedKeys", value);
        emit("selection-change", value);
        emit("selectionChange", value);
      },
    });
    const focusedKey = ref<Key | null>(null);
    const isFocusVisible = ref(false);
    /**
     * Bumps when a row mounts or unmounts. `items` itself is not reactive.
     * `useFocusedKeyReset` reruns when the collection object changes.
     */
    const collectionEpoch = ref(0);
    /** True while DOM focus is inside this list, including a row removed underneath it. */
    let focusInside = false;
    /** Previous filtered collection, in item order. Null until the first observation. */
    let cachedVisibleKeys: Key[] | null = null;
    /**
     * React Aria `useTypeSelect` waits 1s before clearing the buffer.
     * RAC ListBox passes `useCollator({ usage: "search", sensitivity: "base" })`
     * into `ListKeyboardDelegate`. That collator reads `useLocale()` and reuses
     * one instance per locale and options.
     */
    const TYPEAHEAD_TIMEOUT_MS = 1000;
    const TYPEAHEAD_COLLATOR: Intl.CollatorOptions = { usage: "search", sensitivity: "base" };
    const { locale } = useLocale();
    let searchCollator = cachedCollator(locale.value, TYPEAHEAD_COLLATOR);
    let typeahead = "";
    let typeaheadTimer: ReturnType<typeof setTimeout> | undefined;
    let rootEl: HTMLElement | null = null;
    onBeforeUnmount(() => {
      unbindCollection(rootEl);
      clearTimeout(typeaheadTimer);
      if (virtualFocus && virtualFocus.collectionEl.value === rootEl) {
        virtualFocus.collectionEl.value = null;
        virtualFocus.focusedNodeId.value = null;
      }
    });

    const disabledKeys = computed(() =>
      host ? host.disabledKeys.value : toKeySet(props.disabledKeys),
    );
    const selectionMode = computed(() =>
      host ? host.selectionMode.value : props.selectionMode,
    );

    const emitSelection = (next: Selection) => {
      selectedKeys.value = next;
    };

    /**
     * `SelectionManager.canSelectItem` rejects `disabledKeys` and `item.props.isDisabled`.
     * `useSelectableItem` also withholds actions while that item is disabled
     * (default `disabledBehavior` `"all"`).
     * Mounted rows expose the prop. Virtual rows outside the window are in the catalog.
     */
    function rowBlocksSelection(key: Key): boolean {
      if (disabledKeys.value.has(key)) return true;
      const mounted = items.find((item) => item.key === key);
      if (mounted) return mounted.propDisabled;
      return virtualCatalog.some((item) => item.key === key && item.disabled);
    }

    // Document.nodeId starts at 0 and is shared by every collection node. `++nodeId` runs
    // only when the node id is missing. One allocator per list stands in for the document.
    const collectionIds = createCollectionNodeIdAllocator();

    const ctx = {
      selectionMode,
      selectedKeys,
      disabledKeys,
      focusedKey,
      isFocusVisible,
      variant: computed(() => props.variant),
      listId,
      allocateCollectionId: (explicit?: Key) => collectionIds.nextId(explicit),
      isSelected: (key: Key) => {
        // A selection of `"all"` is every selectable key (`isSelected` → `canSelectItem`).
        if (selectedKeys.value === "all" && rowBlocksSelection(key)) return false;
        return isKeySelected(selectedKeys.value, key, items.map((item) => item.key));
      },
      isItemDisabled: (key: Key) => disabledKeys.value.has(key),
      select(key: Key) {
        if (rowBlocksSelection(key) || selectionMode.value === "none") return;
        if (selectionMode.value === "single") {
          emitSelection(new Set([key]));
          host?.onItemChosen(key);
          return;
        }
        emitSelection(
          (selectedKeys.value === "all"
            ? toggleFromAll(key)
            : (() => {
                const next = new Set(selectedKeys.value as Set<Key>);
                if (next.has(key)) next.delete(key);
                else next.add(key);
                return next;
              })()),
        );
      },
      action(key: Key) {
        if (rowBlocksSelection(key)) return;
        emit("action", key);
      },
      focusItem(key: Key) {
        focusedKey.value = key;
        // `useSelectableItem`: virtual focus updates the active descendant,
        // scrolls that option into view, and does not `focusSafely` it.
        if (virtualFocus?.shouldUseVirtualFocus) {
          publishAriaVirtualFocus(key);
          return;
        }
        const item = items.find((entry) => entry.key === key);
        if (item?.el) focusSafely(item.el);
      },
      registerItem(item: ListBoxItemRecord) {
        items.push(item);
        collectionEpoch.value += 1;
        return () => {
          const index = items.indexOf(item);
          if (index >= 0) items.splice(index, 1);
          collectionEpoch.value += 1;
        };
      },
      items: () => items,
    };

    function toggleFromAll(key: Key): Selection {
      // `SelectionManager.toggleSelection` materializes `"all"` with
      // `getSelectAllKeys`. That walk uses `getFirstKey` / `getKeyAfter` on
      // the collection and keeps keys `canSelectItem` accepts.
      // Virtualizer renders `visibleViews` only. The collection is still
      // complete. `virtualCatalog` is that collection; `items` is the window.
      const next = new Set<Key>();
      if (virtualizer?.isListLayout.value && virtualCatalog.length > 0) {
        const mounted = new Map(items.map((item) => [item.key, item]));
        for (const item of virtualCatalog) {
          if (item.key === key || disabledKeys.value.has(item.key)) continue;
          // Same order as `rowBlocksSelection`: a mounted row's `isDisabled`
          // wins, then the catalog flag for a row outside the window.
          const row = mounted.get(item.key);
          if (row ? row.propDisabled : item.disabled) continue;
          next.add(item.key);
        }
        return next;
      }
      for (const item of items) {
        if (item.key === key || rowBlocksSelection(item.key)) continue;
        next.add(item.key);
      }
      return next;
    }

    function enabledItems() {
      // ListKeyboardDelegate skips collection disabledKeys and item.props.isDisabled.
      // The mounted record's disabled flag is that item prop or a disabled key.
      return items.filter((item) => {
        if (item.disabled) return false;
        if (filter && !filter.isVisible(item.textValue, item.key)) return false;
        return true;
      });
    }

    /**
     * Arrow movement when `focusedKey` is set and that key is not in the
     * enabled list.
     *
     * `ListKeyboardDelegate.getNextKey` / `getPreviousKey` (`react-aria`
     * 3.53.1) start at `collection.getKeyAfter` / `getKeyBefore` and skip
     * disabled nodes. Disabled rows stay in the collection, so ArrowDown lands
     * on the next enabled row and ArrowUp on the previous one. A key that is
     * not in the collection makes `getKeyAfter` / `getKeyBefore` return null,
     * and `useSelectableCollection` does not move (`shouldFocusWrap` is false).
     * Filtered rows are omitted from that collection.
     */
    function focusFromMissingEnabledKey(delta: number) {
      const order = collectionOrder() as readonly {
        key: Key;
        textValue?: string;
        disabled?: boolean;
      }[];
      const at = order.findIndex((item) => item.key === focusedKey.value);
      if (at < 0) return;
      const origin = order[at];
      if (!origin || !isKeyboardVisible(origin)) return;
      const step = delta < 0 ? -1 : 1;
      for (let index = at + step; index >= 0 && index < order.length; index += step) {
        const candidate = order[index];
        if (!candidate || !isKeyboardVisible(candidate) || isKeyboardDisabled(candidate)) continue;
        focusSearchedKey(candidate.key);
        return;
      }
    }

    function isKeyboardVisible(item: { key: Key; textValue?: string }): boolean {
      if (!filter) return true;
      return filter.isVisible(item.textValue || mountedText(item.key), item.key);
    }

    function isKeyboardDisabled(item: { key: Key; disabled?: boolean }): boolean {
      // Catalog `disabled` is the item prop. `disabledKeys` are separate.
      // A mounted record's `disabled` flag already includes both.
      return Boolean(item.disabled) || ctx.isItemDisabled(item.key);
    }

    function moveFocus(delta: number, toEnd = false) {
      const enabled = enabledItems();
      if (enabled.length === 0) return;
      if (toEnd) {
        ctx.focusItem(delta < 0 ? enabled[0].key : enabled[enabled.length - 1].key);
        return;
      }
      // Nothing is focused yet. `useSelectableCollection` sends ArrowDown to
      // `getFirstKey()` and ArrowUp to `getLastKey()`. `shouldFocusWrap` stays
      // at the React Aria default (false) and is not a ListBox prop.
      if (focusedKey.value == null) {
        focusInitialArrow(delta);
        return;
      }
      const current = enabled.findIndex((item) => item.key === focusedKey.value);
      if (current < 0) {
        // The key is still focused, but it is not an enabled row. Do not
        // restart at the first enabled item. `getKeyBelow` / `getKeyAbove`
        // walk from that key, and a key missing from the collection stays put.
        focusFromMissingEnabledKey(delta);
        return;
      }
      const nextIndex = current + delta;
      // ListKeyboardDelegate.getNextKey / getPreviousKey return null at the
      // ends. useSelectableCollection wraps only when shouldFocusWrap is set,
      // and Hero UI ListBox leaves that default (false).
      if (nextIndex < 0 || nextIndex >= enabled.length) return;
      ctx.focusItem(enabled[nextIndex].key);
    }

    /**
     * Rows typeahead is allowed to land on. Virtualized lists use the full
     * catalog (`ListKeyboardDelegate` walks `collection`, not the mounted
     * window). Mounted text fills in when the catalog has none.
     */
    function searchableItems(): { key: Key; textValue: string }[] {
      if (virtualizer?.isListLayout.value && virtualCatalog.length > 0) {
        return catalogEnabled().map((item) => ({
          key: item.key,
          textValue: item.textValue || mountedText(item.key),
        }));
      }
      return enabledItems();
    }

    function collectionOrder(): readonly { key: Key; textValue?: string }[] {
      if (virtualizer?.isListLayout.value && virtualCatalog.length > 0) return virtualCatalog;
      return items;
    }

    /**
     * Keys in the filtered collection `UNSTABLE_useFilteredListState` builds.
     * A filtered-out row stays mounted here, but it is not in that collection.
     */
    function visibleCollectionKeys(): Key[] {
      const keys: Key[] = [];
      for (const item of collectionOrder()) {
        if (!isKeyboardVisible(item)) continue;
        keys.push(item.key);
      }
      return keys;
    }

    /**
     * `SelectionManager.isDisabled` with the default `disabledBehavior` of `"all"`.
     * Disabled rows stay in the collection. The reset skips them; it does not
     * clear a focused key that is still present.
     */
    function collectionNodeDisabled(key: Key): boolean {
      if (ctx.isItemDisabled(key)) return true;
      const mounted = items.find((item) => item.key === key);
      if (mounted) return mounted.propDisabled;
      return virtualCatalog.some((item) => item.key === key && item.disabled);
    }

    function sameKeys(left: readonly Key[], right: readonly Key[]): boolean {
      if (left.length !== right.length) return false;
      for (let index = 0; index < left.length; index += 1) {
        if (left[index] !== right[index]) return false;
      }
      return true;
    }

    /**
     * `useFocusedKeyReset`: walk the previous collection forward from the
     * missing key, then backward, and keep the first remaining enabled item.
     */
    function nextFocusedKeyAfterRemoval(
      previous: readonly Key[],
      next: readonly Key[],
      focused: Key,
    ): Key | null {
      const start = previous.indexOf(focused);
      if (start < 0) return null;
      const available = new Set(next);
      for (let index = start + 1; index < previous.length; index += 1) {
        const key = previous[index];
        if (key != null && available.has(key) && !collectionNodeDisabled(key)) return key;
      }
      for (let index = start - 1; index >= 0; index -= 1) {
        const key = previous[index];
        if (key != null && available.has(key) && !collectionNodeDisabled(key)) return key;
      }
      return null;
    }

    function assignResetFocus(key: Key | null) {
      if (key == null) {
        focusedKey.value = null;
        if (virtualFocus?.shouldUseVirtualFocus) {
          // The focused option left the collection. Drop the stale descendant
          // instead of leaving it on a hidden row.
          if (virtualFocus.focusedNodeId.value) clearAriaVirtualFocus(false);
          return;
        }
        // `useSelectableCollection` (react-aria 3.53.1): when the collection is
        // still focused and `focusedKey` becomes null, `focusSafely(ref.current)`
        // returns DOM focus to the list root. Virtual focus skips that call.
        if (focusInside && rootEl) {
          focusSafely(rootEl);
          return;
        }
        const active = document.activeElement;
        if (!(rootEl && active instanceof Node && rootEl.contains(active))) focusInside = false;
        return;
      }
      if (!focusInside) {
        focusedKey.value = key;
        // Virtual focus is not DOM focus, so `focusInside` can still be false
        // while `aria-activedescendant` names an option. The replacement key
        // has to become that descendant; writing `focusedKey` alone leaves the
        // old, now-hidden id in place.
        if (virtualFocus?.shouldUseVirtualFocus && virtualFocus.focusedNodeId.value) {
          ctx.focusItem(key);
        }
        return;
      }
      ctx.focusItem(key);
      // A virtual row mounts on the next render, once `persistedKeys` includes it.
      if (!items.find((item) => item.key === key)?.el) {
        void nextTick(() => {
          if (focusedKey.value === key) ctx.focusItem(key);
        });
      }
    }

    function applyFocusedKeyReset() {
      const next = visibleCollectionKeys();
      const previous = cachedVisibleKeys;
      const unchanged = previous != null && sameKeys(previous, next);
      cachedVisibleKeys = next;
      if (previous == null || unchanged) return;
      const focused = focusedKey.value;
      if (focused == null || next.includes(focused)) return;
      assignResetFocus(nextFocusedKeyAfterRemoval(previous, next, focused));
    }

    watch(
      () => {
        collectionEpoch.value;
        return visibleCollectionKeys().join("\u0000");
      },
      () => applyFocusedKeyReset(),
      { flush: "post" },
    );
    onUpdated(applyFocusedKeyReset);

    function mountedText(key: Key): string {
      return items.find((item) => item.key === key)?.textValue ?? "";
    }

    function searchFrom(
      list: readonly { key: Key; textValue: string }[],
      search: string,
      start: number,
    ): Key | null {
      for (let index = start; index < list.length; index += 1) {
        const text = list[index]?.textValue ?? "";
        if (text && typeaheadStartsWith(text, search)) return list[index].key;
      }
      return null;
    }

    /**
     * `ListKeyboardDelegate.getKeyForSearch`: start at `fromKey` (inclusive),
     * then the caller searches again from the first item when that misses.
     * Disabled keys are skipped after the starting item, matching `getNextKey`.
     */
    function keyForSearch(search: string, fromKey?: Key | null): Key | null {
      const list = searchableItems();
      if (!search) return null;
      if (fromKey == null) return searchFrom(list, search, 0);
      const direct = list.findIndex((item) => item.key === fromKey);
      if (direct >= 0) return searchFrom(list, search, direct);
      const order = collectionOrder();
      const at = order.findIndex((item) => item.key === fromKey);
      if (at < 0) return null;
      const startText = order[at]?.textValue || mountedText(fromKey);
      if (startText && typeaheadStartsWith(startText, search)) return fromKey;
      const next = list.findIndex(
        (item) => order.findIndex((entry) => entry.key === item.key) > at,
      );
      if (next < 0) return null;
      return searchFrom(list, search, next);
    }

    function focusSearchedKey(key: Key) {
      const mounted = items.find((item) => item.key === key);
      ctx.focusItem(key);
      if (mounted?.el) {
        revealFocusedRow();
        return;
      }
      void nextTick(() => {
        ctx.focusItem(key);
        revealFocusedRow();
      });
    }

    function typeaheadStartsWith(text: string, search: string) {
      if (!search) return true;
      return searchCollator.compare(text.slice(0, search.length), search) === 0;
    }

    function armTypeaheadTimer() {
      clearTimeout(typeaheadTimer);
      typeaheadTimer = setTimeout(() => {
        typeahead = "";
      }, TYPEAHEAD_TIMEOUT_MS);
    }

    /**
     * `useTypeSelect` + `getKeyForSearch`. Returns whether a row matched.
     * A Space miss keeps the buffer (`onKeyDownCapture`). Any other miss clears it.
     */
    function onTypeahead(character: string, clearOnMiss = true) {
      searchCollator = cachedCollator(locale.value, TYPEAHEAD_COLLATOR);
      typeahead += character;
      let match = keyForSearch(typeahead, focusedKey.value);
      if (match == null) match = keyForSearch(typeahead);
      if (match == null) {
        if (!clearOnMiss) {
          armTypeaheadTimer();
          return false;
        }
        typeahead = "";
        clearTimeout(typeaheadTimer);
        typeaheadTimer = undefined;
        return false;
      }
      armTypeaheadTimer();
      focusSearchedKey(match);
      return true;
    }

    function characterFromKey(key: string): string {
      // React Aria `getStringForKey`: one-character keys, or non-ASCII names.
      if (key.length === 1 || !/^[A-Z]/i.test(key)) return key;
      return "";
    }

    function typeaheadCharacter(event: KeyboardEvent): string {
      if (event.ctrlKey || event.metaKey || event.altKey) return "";
      const character = characterFromKey(event.key);
      // Space is owned by the capture listener while a search is active.
      // An empty buffer leaves Space for selection (`useSelectableItem`).
      if (!character || character === " ") return "";
      return character;
    }

    /**
     * `useTypeSelect` `onKeyDownCapture`. While the buffer is active, Space is
     * always preventDefault + stopPropagation, including a miss, and a miss does
     * not clear the buffer. This is a native capture listener so it runs before
     * the option's press handler. Vue's `onKeydownCapture` stamps `event._vts`
     * and then drops the bubble listener when `Date.now()` has not moved, which
     * fake timers freeze. Native events have no React `continuePropagation`.
     */
    function onKeydownCapture(event: KeyboardEvent) {
      if (typeahead.length === 0 || event.key !== " ") return;
      event.preventDefault();
      const reactLike = event as KeyboardEvent & { isPropagationStopped?: () => boolean };
      if (!("continuePropagation" in reactLike) || !reactLike.isPropagationStopped?.()) {
        event.stopPropagation();
      }
      onTypeahead(" ", false);
    }

    let publishingAriaVirtual = false;

    /**
     * `useSelectableItem` under `shouldUseVirtualFocus`: point
     * `aria-activedescendant` at the option, dispatch virtual focus/blur, and
     * scroll it into view. `focusSafely` is not called.
     */
    function publishAriaVirtualFocus(key: Key) {
      if (!virtualFocus) return;
      virtualFocus.focusedNodeId.value = listBoxItemDomId(listId.value, key);
      focusInside = true;
      isFocusVisible.value = getInteractionModality() !== "pointer";
      if (publishingAriaVirtual) return;
      const element = items.find((entry) => entry.key === key)?.el ?? null;
      if (!element) return;
      publishingAriaVirtual = true;
      try {
        moveAriaVirtualFocus(element);
        if (rootEl) scrollOptionIntoView(rootEl, element);
        revealFocusedRow();
      } finally {
        publishingAriaVirtual = false;
      }
    }

    /** `react-aria-clear-focus`. Returns the keyboard ring to the real active element. */
    function clearAriaVirtualFocus(clearKey: boolean) {
      if (!virtualFocus) return;
      focusInside = false;
      isFocusVisible.value = false;
      const active = document.activeElement;
      moveAriaVirtualFocus(active instanceof Element ? active : null);
      virtualFocus.focusedNodeId.value = null;
      if (clearKey) focusedKey.value = null;
    }

    /**
     * `react-aria-focus`.
     *
     * `focusStrategy: "first"` is Autocomplete forward typing
     * (`shouldVirtualFocusFirst` → `getFirstKey`). `"last"` is ComboBox
     * ArrowUp (`useComboBox` `open('last')` → listbox `autoFocus: 'last'`).
     * `preferSelection` is `useSelectableCollection`'s autoFocus pass: a
     * selectable selected key replaces first/last. Autocomplete does not set it.
     */
    function onCollectionFocusRequest(event: Event) {
      if (!virtualFocus) return;
      event.stopPropagation();
      const detail = (
        event as CustomEvent<{ focusStrategy?: string; preferSelection?: boolean }>
      ).detail;
      const strategy = detail?.focusStrategy;
      focusInside = true;
      if (strategy !== "first" && strategy !== "last" && !detail?.preferSelection) return;
      let target: Key | null = null;
      if (detail?.preferSelection) target = autoFocusSelectedKey();
      if (target == null && (strategy === "first" || strategy === "last")) {
        const enabled = enabledItems();
        const entry = strategy === "last" ? enabled[enabled.length - 1] : enabled[0];
        target = entry?.key ?? null;
      }
      if (target == null) {
        if (strategy === "first" || strategy === "last") clearAriaVirtualFocus(true);
        return;
      }
      ctx.focusItem(target);
    }

    /**
     * `useSelectableCollection` autoFocus walks `selectedKeys` and keeps the
     * first key `canSelectItem` accepts. Filtered-out keys are not in the
     * collection. Disabled keys are rejected. `"all"` has no single key.
     */
    function autoFocusSelectedKey(): Key | null {
      const selection = selectedKeys.value;
      if (selection === "all" || selection.size === 0) return null;
      for (const key of selection) {
        if (rowBlocksSelection(key)) continue;
        const order = collectionOrder();
        const index = order.findIndex((item) => item.key === key);
        if (index < 0) continue;
        const text = order[index]?.textValue || mountedText(key);
        if (filter && !filter.isVisible(text, key)) continue;
        return key;
      }
      return null;
    }

    function onCollectionClearFocus(event: Event) {
      if (!virtualFocus) return;
      event.stopPropagation();
      const clearKey = Boolean(
        (event as CustomEvent<{ clearFocusKey?: boolean }>).detail?.clearFocusKey,
      );
      clearAriaVirtualFocus(clearKey);
    }

    function unbindCollection(el: HTMLElement | null) {
      el?.removeEventListener("keydown", onKeydownCapture, true);
      el?.removeEventListener("react-aria-focus", onCollectionFocusRequest);
      el?.removeEventListener("react-aria-clear-focus", onCollectionClearFocus);
    }

    function bindTypeaheadCapture(node: unknown) {
      const next =
        (node as { $el?: HTMLElement } | null)?.$el ??
        (node instanceof HTMLElement ? node : null);
      if (rootEl === next) return;
      unbindCollection(rootEl);
      rootEl = next;
      rootEl?.addEventListener("keydown", onKeydownCapture, true);
      rootEl?.addEventListener("react-aria-focus", onCollectionFocusRequest);
      rootEl?.addEventListener("react-aria-clear-focus", onCollectionClearFocus);
      if (virtualFocus) virtualFocus.collectionEl.value = rootEl;
    }

    function stopTypeaheadHit(event: KeyboardEvent) {
      if (!("continuePropagation" in event)) event.stopPropagation();
    }

    function nudgeVirtual(delta: number) {
      if (!virtualizer?.isListLayout.value) return false;
      const enabled = enabledItems();
      if (enabled.length === 0) return false;
      const index = enabled.findIndex((item) => item.key === focusedKey.value);
      const atEdge = delta > 0 ? index === enabled.length - 1 : index <= 0;
      if (!atEdge) return false;
      const options = resolveListLayoutOptions(virtualizer.layoutOptions.value);
      const stride = Math.max(1, options.rowHeight + options.gap);
      const next = virtualizer.scrollTop.value + delta * stride;
      if (next === virtualizer.scrollTop.value || next < 0) return true;
      const anchor = focusedKey.value;
      virtualizer.setScrollTop(next);
      void nextTick(() => {
        const again = enabledItems();
        if (again.length === 0) return;
        const still = again.findIndex((item) => item.key === anchor);
        const target =
          delta > 0
            ? again[Math.min(again.length - 1, still < 0 ? again.length - 1 : still + 1)]
            : again[Math.max(0, still < 0 ? 0 : still - 1)];
        if (target) ctx.focusItem(target.key);
        revealFocusedRow();
      });
      return true;
    }

    /**
     * React Aria `scrollIntoView` with `block: "nearest"` after the focused key
     * changes from the keyboard. The layout rect is on the presentation wrapper.
     * Overscan rows stay mounted, so this must run before focus walks off the scrollport.
     */
    function revealFocusedRow() {
      if (!virtualizer?.isListLayout.value || focusedKey.value == null) return;
      const el = items.find((item) => item.key === focusedKey.value)?.el;
      const box = el?.parentElement;
      if (!box || box.dataset.layoutY == null) return;
      const y = Number(box.dataset.layoutY);
      const height = Number(box.dataset.layoutHeight);
      if (!Number.isFinite(y) || !Number.isFinite(height)) return;
      const viewport = virtualizer.viewportHeight.value || DEFAULT_LIST_VIEWPORT;
      const scrollTop = virtualizer.scrollTop.value;
      const start = y - scrollTop;
      const end = y + height - (scrollTop + viewport);
      if (start >= 0 && end <= 0) return;
      const delta = Math.abs(start) <= Math.abs(end) ? start : end;
      virtualizer.setScrollTop(scrollTop + delta);
    }

    let virtualContentHeight = 0;

    function catalogEnabled() {
      return virtualCatalog.filter((item) => {
        if (item.disabled || ctx.isItemDisabled(item.key)) return false;
        if (filter && !filter.isVisible(item.textValue, item.key)) return false;
        return true;
      });
    }

    /**
     * Rows `ListKeyboardDelegate.getFirstKey` / `getLastKey` can land on.
     * Virtual lists walk the catalog. Mounted rows are only the scroll window.
     */
    function entryItems(): { key: Key }[] {
      if (virtualizer?.isListLayout.value && virtualCatalog.length > 0) return catalogEnabled();
      return enabledItems();
    }

    /**
     * First arrow while `focusedKey` is still null.
     * ArrowDown lands on `getFirstKey()`; ArrowUp lands on `getLastKey()`.
     * Virtual lists walk the catalog, then mount the target via `persistedKeys`.
     */
    function focusInitialArrow(delta: number) {
      const enabled = entryItems();
      if (enabled.length === 0) return;
      const target = (delta < 0 ? enabled[enabled.length - 1] : enabled[0]).key;
      ctx.focusItem(target);
      const mounted = items.find((item) => item.key === target);
      if (mounted?.el) {
        revealFocusedRow();
        return;
      }
      void nextTick(() => {
        ctx.focusItem(target);
        revealFocusedRow();
      });
    }

    /**
     * `SelectionManager.firstSelectedKey` / `lastSelectedKey`.
     * A selection of `"all"` has no single key (`getFirstKey` is the fallback).
     * Filtered rows are not in the React Aria collection, so they are skipped.
     * Disabled selected keys stay; `getFirstKey` is what skips `isDisabled`.
     */
    function selectedEntryKey(fromBack: boolean): Key | null {
      const selection = selectedKeys.value;
      if (selection === "all" || selection.size === 0) return null;
      const order = collectionOrder();
      let chosen: Key | null = null;
      let chosenIndex = -1;
      for (const key of selection) {
        const index = order.findIndex((item) => item.key === key);
        if (index < 0) continue;
        const text = order[index]?.textValue || mountedText(key);
        if (filter && !filter.isVisible(text, key)) continue;
        if (chosen == null || (fromBack ? index > chosenIndex : index < chosenIndex)) {
          chosen = key;
          chosenIndex = index;
        }
      }
      return chosen;
    }

    /**
     * `useSelectableCollection` onFocus when nothing is focused yet:
     * `lastSelectedKey ?? getLastKey()` if the previous element follows the list,
     * otherwise `firstSelectedKey ?? getFirstKey()`.
     */
    function entryKey(fromBack: boolean): Key | null {
      const selected = selectedEntryKey(fromBack);
      if (selected != null) return selected;
      const enabled = entryItems();
      if (enabled.length === 0) return null;
      return fromBack ? enabled[enabled.length - 1].key : enabled[0].key;
    }

    function focusComesFromAfter(event: FocusEvent): boolean {
      const current = event.currentTarget;
      const related = event.relatedTarget;
      if (!(current instanceof Node) || !(related instanceof Node)) return false;
      // DOCUMENT_POSITION_FOLLOWING (4). Shift-tab from an element after the list.
      return (current.compareDocumentPosition(related) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    }

    /**
     * Move to the next catalog row. Official ListKeyboardDelegate walks the
     * whole collection, and the focused key stays mounted via persistedKeys,
     * so arrowing still starts from that key after the row leaves the window.
     */
    function moveVirtualFocus(delta: number) {
      const mounted = enabledItems();
      const catalog = catalogEnabled();
      const current = catalog.findIndex((item) => item.key === focusedKey.value);
      if (current < 0) {
        // No focused key yet. Do not treat index -1 as the top edge: ArrowUp
        // is `getLastKey()` on the catalog, not a scroll nudge.
        if (focusedKey.value == null) {
          focusInitialArrow(delta);
          return;
        }
        // The key is outside the enabled catalog. A scroll nudge treats index
        // -1 as the top edge and then lands on the first mounted row.
        focusFromMissingEnabledKey(delta);
        return;
      }
      const next = catalog[current + delta];
      if (!next) {
        nudgeVirtual(delta);
        return;
      }
      const mountedIndex = mounted.findIndex((item) => item.key === focusedKey.value);
      const mountedNext = mountedIndex >= 0 ? mounted[mountedIndex + delta] : undefined;
      ctx.focusItem(next.key);
      if (mountedNext?.key === next.key && mountedNext.el) {
        revealFocusedRow();
        return;
      }
      void nextTick(() => {
        ctx.focusItem(next.key);
        revealFocusedRow();
      });
    }

    function onKeydown(event: KeyboardEvent) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const delta = event.key === "ArrowDown" ? 1 : -1;
        if (virtualizer?.isListLayout.value && virtualCatalog.length > 0) {
          moveVirtualFocus(delta);
        } else if (!nudgeVirtual(delta)) {
          moveFocus(delta);
          revealFocusedRow();
        }
      } else if (event.key === "Home") {
        event.preventDefault();
        if (virtualizer?.isListLayout.value) {
          // getFirstKey walks the collection. Mounted rows are not in collection
          // order after a window change, so do not re-pick from enabledItems().
          const first = catalogEnabled()[0];
          if (first) focusedKey.value = first.key;
          virtualizer.setScrollTop(0);
          void nextTick(() => {
            if (first) ctx.focusItem(first.key);
            else moveFocus(-1, true);
            revealFocusedRow();
          });
        } else {
          moveFocus(-1, true);
        }
      } else if (event.key === "End") {
        event.preventDefault();
        if (virtualizer?.isListLayout.value) {
          const enabled = catalogEnabled();
          const last = enabled[enabled.length - 1];
          if (last) focusedKey.value = last.key;
          const viewport = virtualizer.viewportHeight.value || DEFAULT_LIST_VIEWPORT;
          virtualizer.setScrollTop(Math.max(0, virtualContentHeight - viewport));
          void nextTick(() => {
            if (last) ctx.focusItem(last.key);
            else moveFocus(1, true);
            revealFocusedRow();
          });
        } else {
          moveFocus(1, true);
        }
      } else if (
        event.key === "a" &&
        (event.metaKey || event.ctrlKey) &&
        selectionMode.value === "multiple"
      ) {
        event.preventDefault();
        emitSelection("all");
      } else if (virtualFocus?.shouldUseVirtualFocus) {
        // `disallowTypeAhead`: characters belong to the autocomplete input.
        // Enter on the collection still selects the active option.
        if (
          (event.key === "Enter" || event.key === " ") &&
          event.target === event.currentTarget &&
          focusedKey.value != null
        ) {
          event.preventDefault();
          ctx.select(focusedKey.value);
          ctx.action(focusedKey.value);
        }
      } else {
        const character = typeaheadCharacter(event);
        if (character) {
          if (onTypeahead(character)) {
            event.preventDefault();
            stopTypeaheadHit(event);
          }
        } else if (
          (event.key === "Enter" || event.key === " ") &&
          event.target === event.currentTarget
        ) {
          // The option's press handler selects once focus has moved onto it.
          // Handling the bubbled key as well would toggle twice.
          if (focusedKey.value != null) {
            event.preventDefault();
            ctx.select(focusedKey.value);
            ctx.action(focusedKey.value);
          }
        }
      }
    }

    provide(listBoxContextKey, ctx);

    return () => {
      let children: unknown;
      if (virtualizer?.isListLayout.value) {
        const built = buildVirtualList({
          items: props.items,
          renderItem:
            props.items !== undefined ? (payload) => slots.default?.(payload) : undefined,
          staticChildren: props.items === undefined ? slots.default?.() : undefined,
          scrollTop: virtualizer.scrollTop.value,
          viewportHeight: virtualizer.viewportHeight.value,
          options: virtualizer.layoutOptions.value,
          parts: listParts(),
          persistedKeys: focusedKey.value == null ? null : new Set([focusedKey.value]),
          dependencies: props.dependencies,
          metaCaches: itemMetaCaches,
        });
        virtualContentHeight = built.contentHeight;
        virtualCatalog = built.catalog;
        children = h(
          "div",
          {
            role: "presentation",
            style: {
              position: "relative",
              width: "100%",
              height: `${built.contentHeight}px`,
            },
          },
          built.nodes,
        );
      } else if (props.items !== undefined) {
        virtualCatalog = [];
        children = props.items.map((item, index) =>
          stampCollectionChildren(slots.default?.({ item, index }), item),
        );
      } else {
        virtualCatalog = [];
        children = slots.default?.();
      }
      children = stampCollectionIds(children, collectionIds, "");
      const empty =
        slots.empty || props.renderEmptyState
          ? h(ListBoxEmpty, () => slots.empty?.() ?? props.renderEmptyState?.())
          : null;
      const passed = omitClass(attrs as Record<string, unknown>);
      delete passed["aria-label"];
      delete passed.ariaLabel;
      delete passed["aria-labelledby"];
      delete passed.ariaLabelledby;
      delete passed.as;
      const userStyle = passed.style;
      delete passed.style;
      return h(
        BehaviorElement,
        {
          ...passed,
          as: props.as,
          style: virtualizer?.isListLayout.value
            ? [{ padding: 0 }, userStyle, { overflowX: "hidden", overflowY: "auto" }]
            : userStyle,
          class: listboxVariants({
            variant: props.variant,
            class: normalizeClass(attrs.class),
          }),
          "data-slot": "list-box",
          role: "listbox",
          // `useSelectableCollection` leaves `tabIndex` unset under virtual focus.
          tabindex: virtualFocus?.shouldUseVirtualFocus
            ? undefined
            : focusedKey.value == null
              ? 0
              : -1,
          "aria-label": ariaValue(props, attrs, "aria-label", "ariaLabel"),
          "aria-labelledby": ariaValue(props, attrs, "aria-labelledby", "ariaLabelledby"),
          id: listId.value,
          "aria-multiselectable": selectionMode.value === "multiple" ? "true" : undefined,
          ref: bindTypeaheadCapture,
          onKeydown,
          onFocusin: (event: FocusEvent) => {
            // Virtual focusin marks the collection focused and shows the
            // keyboard ring. It must not `focusSafely` an item.
            if (virtualFocus?.shouldUseVirtualFocus) {
              focusInside = true;
              if (!event.isTrusted) {
                isFocusVisible.value = getInteractionModality() !== "pointer";
              }
              return;
            }
            const alreadyInside = focusInside;
            focusInside = true;
            isFocusVisible.value = (event.target as HTMLElement).matches?.(":focus-visible") ?? false;
            // `useSelectableCollection` `onFocus` returns when the collection is
            // already focused, so focus returning to the list root does not
            // jump to the first or last item.
            if (alreadyInside) return;
            if (focusedKey.value != null) return;
            const key = entryKey(focusComesFromAfter(event));
            if (key != null) focusSearchedKey(key);
          },
          onFocusout: (event: FocusEvent) => {
            const next = event.relatedTarget;
            if (next instanceof Node && rootEl?.contains(next)) return;
            const target = event.target;
            // Removing the focused row fires focusout with a disconnected target.
            // Keep the flag so the reset can move DOM focus to the replacement.
            if (target instanceof HTMLElement && !target.isConnected && rootEl?.isConnected) return;
            focusInside = false;
          },
        },
        () => [children, empty],
      );
    };
  },
});

/**
 * Children `Document.setProps` would see. `vnode.children` is the raw slot or
 * the raw child array. `slots.default()` normalizes null, boolean, and number first.
 */
function rawSlotChildren(children: unknown, normalized: (() => unknown) | undefined): unknown {
  if (Array.isArray(children) || typeof children === "string" || typeof children === "number") {
    return children;
  }
  if (children && typeof children === "object") {
    const raw = (children as { default?: unknown }).default;
    if (typeof raw === "function") return children;
  }
  return normalized?.();
}

export const ListBoxItem = defineComponent({
  name: "HeroListBoxItem",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<Key>, default: undefined },
    /**
     * Official `ListBoxItemProps.value`: the object this item represents.
     * Dynamic collections set it automatically via `stampCollectionChildren`.
     */
    value: { default: undefined },
    textValue: { type: String, default: undefined },
    isDisabled: { type: Boolean, default: false },
    variant: { type: String as PropType<ListBoxItemVariant>, default: undefined },
    /**
     * Vue stand-in for React `render={(props) => <span {...props} />}`.
     * Defaults to `"div"`, matching the official item element.
     */
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const instance = getCurrentInstance();
    const list = inject(listBoxContextKey, null);
    const virtualizer = inject(tableVirtualizerContextKey, null);
    // Assigned once, when this item instance is created. A later parent
    // re-render keeps it. An explicit id does not consume the counter.
    const generatedId = isItemKey(props.id) ? null : (list?.allocateCollectionId() ?? "react-aria-1");
    // Assigned once on this component instance, like Document.setProps. A later
    // non-null id that differs from the assigned key throws, even when Vue
    // position-reuses this instance on an unkeyed list that shrank.
    let key: Key = props.id ?? generatedId!;
    const el = ref<HTMLElement | null>(null);
    const extractedText = ref(props.textValue || "");
    const textValue = computed(() => extractedText.value);
    const isDisabled = computed(
      () => props.isDisabled || Boolean(list?.isItemDisabled(key)),
    );
    const isSelected = computed(() => Boolean(list?.isSelected(key)));
    const isFocused = computed(() => list?.focusedKey.value === key);

    const record: ListBoxItemRecord = {
      key: key,
      get textValue() {
        return textValue.value;
      },
      get value() {
        return props.value;
      },
      get disabled() {
        return isDisabled.value;
      },
      get propDisabled() {
        return props.isDisabled;
      },
      get el() {
        return el.value;
      },
    };
    const host = inject(listBoxHostContextKey, null);
    const filter = inject(listFilterContextKey, null);
    const virtualFocus = inject(virtualFocusContextKey, null);
    const unregister = list?.registerItem(record);
    onBeforeUnmount(() => unregister?.());
    if (host) {
      host.rememberItem({
        key: key,
        textValue: textValue.value,
        value: props.value,
        children: slots.default,
      });
    }

    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPressStart: () => {
        // A pointer on a row focuses the listbox (the row is not tabbable yet).
        // Claim this key before that focusin so tab-in does not jump to getFirstKey.
        if (list && list.focusedKey.value == null) list.focusedKey.value = key;
      },
      onPress: () => {
        list?.focusItem(key);
        list?.select(key);
        list?.action(key);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused: isDomFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    provide(listBoxItemContextKey, {
      isSelected,
      isFocused,
      isDisabled,
      isPressed,
      renderProps: () => ({
        isSelected: isSelected.value,
        isFocused: isFocused.value,
        isDisabled: isDisabled.value,
        isPressed: isPressed.value,
      }),
    });

    return () => {
      // Official `Document.setProps`: a collection node's key is assigned once.
      // A later non-null id that differs from the already-assigned key throws,
      // including when Vue position-reuses this instance on a shorter unkeyed
      // list. There is no replaced-node adopt branch.
      if (props.id != null && props.id !== key) {
        throw new Error("Cannot change the id of an item");
      }
      assertImmutableCollectionId(key, props.id);
      record.key = key;
      // `slots.default()` turns null/boolean into comment vnodes and numbers into
      // text vnodes. The raw slot on the vnode is what Document.setProps checks.
      extractedText.value = collectionSearchText(
        props.textValue ? undefined : rawSlotChildren(instance?.vnode.children, slots.default),
        {
          textValue: props.textValue,
          "aria-label": attrs["aria-label"],
          ariaLabel: attrs.ariaLabel,
        },
      );
      host?.rememberItem({
        key: key,
        textValue: textValue.value,
        value: props.value,
        children: slots.default,
      });
      const isFilteredOut = Boolean(
        filter && !filter.isVisible(textValue.value, key),
      );
      const layoutOwned = attrs["data-layout-y"] != null;
      const slotsMap = listboxItemVariants({
        variant: props.variant ?? list?.variant.value ?? "default",
      });
      const virtuallyActive = Boolean(
        virtualFocus &&
          list &&
          virtualFocus.focusedNodeId.value === listBoxItemDomId(list.listId.value, key),
      );
      const showFocused = virtualFocus
        ? virtuallyActive || isDomFocused.value
        : isFocused.value || isDomFocused.value;
      const showFocusVisible = virtualFocus
        ? virtuallyActive && (isFocusVisible.value || Boolean(list?.isFocusVisible.value))
        : isFocusVisible.value || (isFocused.value && Boolean(list?.isFocusVisible.value));
      const renderProps = {
        isSelected: isSelected.value,
        isFocused: showFocused,
        isDisabled: isDisabled.value,
        isPressed: isPressed.value,
      };
      const passed = omitClass(attrs as Record<string, unknown>);
      delete passed["data-layout-y"];
      delete passed["data-layout-height"];
      return h(
        BehaviorElement,
        {
          ...passed,
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: props.as,
          ref: (node: unknown) => {
            el.value = (node as { $el?: HTMLElement })?.$el ?? (node as HTMLElement) ?? null;
          },
          role: "option",
          // Virtual focus omits `tabIndex` so VoiceOver does not move real DOM
          // focus onto the option. `useSelectableItem` does the same.
          tabindex: virtualFocus?.shouldUseVirtualFocus
            ? undefined
            : isFilteredOut
              ? -1
              : isFocused.value
                ? 0
                : -1,
          // Virtual and static rows both render here. The DOM id is
          // `getItemId`: `${listId}-option-${normalizeKey(key)}`.
          id: list
            ? listBoxItemDomId(list.listId.value, key)
            : String(key),
          hidden: isFilteredOut || undefined,
          "aria-hidden": isFilteredOut ? "true" : undefined,
          style: itemVirtualStyle(attrs.style, virtualizer, isFilteredOut, layoutOwned),
          class: slotsMap.item({ class: normalizeClass(attrs.class) }),
          "aria-selected": isSelected.value,
          "aria-disabled": isDisabled.value || undefined,
          ...toHeroDataAttrs({
            slot: "list-box-item",
            selected: isSelected.value,
            disabled: isDisabled.value,
            focused: showFocused,
            pressed: isPressed.value,
            hovered: isHovered.value,
            focusVisible: showFocusVisible,
          }),
          onMousedown: virtualFocus?.shouldUseVirtualFocus
            ? (event: MouseEvent) => {
                // Keep DOM focus on the autocomplete input when the option is pressed.
                event.preventDefault();
              }
            : undefined,
          onFocus: (event: FocusEvent) => {
            // Real DOM focus keeps the previous handler: the collection key owns
            // `data-focused`, and `useFocusVisible` must not also mark the row
            // that still holds DOM focus after typeahead moves the key.
            // Untrusted virtual-focus events are what paint the keyboard ring.
            if (virtualFocus?.shouldUseVirtualFocus && !event.isTrusted) {
              focusProps.onFocus(event);
              return;
            }
            list?.focusItem(key);
          },
        },
        () => slots.default?.(renderProps) ?? slots.default?.(),
      );
    };
  },
});

export const ListBoxItemIndicator = defineComponent({
  name: "HeroListBoxItemIndicator",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const item = inject(listBoxItemContextKey, null);
    return () => {
      const isSelected = item?.isSelected.value ?? false;
      const content =
        slots.default?.(item?.renderProps() ?? { isSelected, isFocused: false, isDisabled: false, isPressed: false }) ??
        slots.default?.() ??
        h(
          "svg",
          { ...CHECKMARK, "stroke-dashoffset": isSelected ? 44 : 66 },
          h("polyline", { points: "1 9 7 14 15 4" }),
        );
      return h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          "aria-hidden": "true",
          class: listboxItemVariants().indicator({ class: normalizeClass(attrs.class) }),
          "data-slot": "list-box-item-indicator",
          "data-visible": isSelected || undefined,
        },
        content,
      );
    };
  },
});

export const ListBoxSection = defineComponent({
  name: "HeroListBoxSection",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<Key>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const list = inject(listBoxContextKey, null);
    const vnodeKey = getCurrentInstance()?.vnode.key;
    const key = isItemKey(props.id)
      ? props.id
      : isItemKey(vnodeKey)
        ? vnodeKey
        : (list?.allocateCollectionId() ?? "react-aria-1");
    return () => {
      assertImmutableCollectionId(key, props.id);
      const domProps = omitClass(attrs as Record<string, unknown>);
      // Official strips the generated collection key from the Section DOM id.
      delete domProps.id;
      return h(
        "div",
        {
          ...domProps,
          class: listboxSectionVariants({ class: normalizeClass(attrs.class) }),
          role: "group",
        },
        slots.default?.(),
      );
    };
  },
});

const ListBoxEmpty = defineComponent({
  name: "HeroListBoxEmpty",
  setup(_props, { slots }) {
    const list = inject(listBoxContextKey, null);
    const filter = inject(listFilterContextKey, null);
    return () => {
      const records = list?.items() ?? [];
      const visible = records.filter(
        (item) => !filter || filter.isVisible(item.textValue, item.key),
      );
      if (visible.length > 0) return null;
      return slots.default?.();
    };
  },
});

/** Vue stand-in for React Aria `Collection`. The default slot receives `{ item, index }`. */
export const ListBoxCollection = defineComponent({
  name: "HeroListBoxCollection",
  inheritAttrs: false,
  props: {
    items: { type: Array as PropType<readonly unknown[]>, default: () => [] },
    /**
     * Extra cache deps for this collection, concatenated after the list's
     * `dependencies`, matching nested RAC `Collection`.
     */
    dependencies: { type: Array as PropType<readonly unknown[] | undefined>, default: undefined },
  },
  setup(props, { slots }) {
    const virtualizer = inject(tableVirtualizerContextKey, null);
    return () => {
      const windowed = windowRows(props.items ?? [], virtualizer);
      return [
        listSpacer(windowed.top),
        ...windowed.rows.map(({ item, index }) =>
          stampCollectionChildren(slots.default?.({ item, index }), item),
        ),
        listSpacer(windowed.bottom),
      ];
    };
  },
});

/**
 * Vue stand-in for React Aria `ListBoxLoadMoreItem`.
 * Calls `onLoadMore` when the sentinel intersects the list scroller.
 */
export const ListBoxLoadMoreItem = defineComponent({
  name: "HeroListBoxLoadMoreItem",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<Key>, default: undefined },
    isLoading: { type: Boolean, default: false },
    scrollOffset: { type: Number, default: 0 },
  },
  emits: {
    "load-more": () => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const sentinel = ref<HTMLElement | null>(null);
    const intersecting = ref(false);

    function trigger() {
      if (props.isLoading || !intersecting.value) return;
      emit("load-more");
    }

    let observer: IntersectionObserver | null = null;
    onMounted(() => {
      const el = sentinel.value;
      if (!el || typeof IntersectionObserver === "undefined") return;
      const root = scrollParent(el);
      observer = new IntersectionObserver(
        (entries) => {
          intersecting.value = entries.some((entry) => entry.isIntersecting);
          trigger();
        },
        {
          root,
          rootMargin: `0px 0px ${props.scrollOffset ?? 0}px 0px`,
          threshold: 0,
        },
      );
      observer.observe(el);
    });
    onBeforeUnmount(() => observer?.disconnect());
    watch(
      () => props.isLoading,
      (loading, was) => {
        if (was && !loading) trigger();
      },
    );

    const virtualizer = inject(tableVirtualizerContextKey, null);
    const list = inject(listBoxContextKey, null);
    const vnodeKey = getCurrentInstance()?.vnode.key;
    const key = isItemKey(props.id)
      ? props.id
      : isItemKey(vnodeKey)
        ? vnodeKey
        : (list?.allocateCollectionId() ?? "react-aria-1");
    return () => {
      assertImmutableCollectionId(key, props.id);
      const layoutOwned = attrs["data-layout-y"] != null;
      const loaderHeight =
        !layoutOwned && virtualizer?.isListLayout.value
          ? props.isLoading
            ? resolveListLayoutOptions(virtualizer.layoutOptions.value).loaderHeight
            : 0
          : undefined;
      const passed = omitClass(attrs as Record<string, unknown>);
      delete passed["data-layout-y"];
      delete passed["data-layout-height"];
      delete passed.id;
      return h(
        "div",
        {
          ...passed,
          class: normalizeClass(attrs.class),
          role: "option",
          "aria-selected": "false",
          "data-slot": "list-box-load-more",
          "data-loading": props.isLoading ? "true" : undefined,
          ...(loaderHeight != null ? { style: [attrs.style, { height: `${loaderHeight}px` }] } : {}),
          ref: sentinel,
        },
        slots.default?.(),
      );
    };
  },
});

function listParts(): VirtualListParts {
  return {
    item: ListBoxItem,
    section: ListBoxSection,
    collection: ListBoxCollection,
    loader: ListBoxLoadMoreItem,
    header: Header,
  };
}

function plainStyle(style: unknown): Record<string, unknown> | null {
  if (!style || typeof style !== "object" || Array.isArray(style)) return null;
  return style as Record<string, unknown>;
}

function itemVirtualStyle(
  style: unknown,
  virtualizer: {
    isListLayout: { value: boolean };
    layoutOptions: { value: Parameters<typeof resolveListLayoutOptions>[0] };
  } | null,
  isFilteredOut: boolean,
  layoutOwned: boolean,
) {
  const userStyle = plainStyle(style) ?? {};
  // The presentation wrapper owns the slot. Forcing height here would stretch
  // the item to rowHeight and move the focus ring off the CSS box.
  const layout =
    !layoutOwned && virtualizer?.isListLayout.value
      ? resolveListLayoutOptions(virtualizer.layoutOptions.value)
      : null;
  const positioned = userStyle.position === "absolute";
  return {
    ...userStyle,
    ...(layout
      ? {
          height: `${layout.rowHeight}px`,
          boxSizing: "border-box",
          ...(positioned || !layout.gap ? {} : { marginBottom: `${layout.gap}px` }),
        }
      : {}),
    ...(isFilteredOut ? { display: "none" } : {}),
  };
}

function scrollParent(el: HTMLElement): Element | null {
  let node: HTMLElement | null = el.parentElement;
  while (node) {
    const style = typeof getComputedStyle === "function" ? getComputedStyle(node) : undefined;
    const overflow = `${style?.overflowY ?? ""} ${style?.overflow ?? ""}`;
    if (/(auto|scroll)/.test(overflow)) return node;
    node = node.parentElement;
  }
  return el.closest("[data-slot='list-box']");
}

export const ListBox = Object.assign(ListBoxRoot, {
  Root: ListBoxRoot,
  Item: ListBoxItem,
  ItemIndicator: ListBoxItemIndicator,
  Section: ListBoxSection,
  Collection: ListBoxCollection,
  LoadMoreItem: ListBoxLoadMoreItem,
});
