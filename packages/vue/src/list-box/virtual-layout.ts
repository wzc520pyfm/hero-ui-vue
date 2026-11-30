import { Comment, Fragment, Text, h, type VNode } from "vue";
import type { Key } from "../selection/keys";
import {
  DEFAULT_LIST_OVERSCAN,
  DEFAULT_LIST_VIEWPORT,
  placeListEntries,
  resolveListLayoutOptions,
  type ListLayoutOptions,
} from "../table/list-window";
import { createCollectionNodeIdAllocator } from "./item-id";

type CollectionIdAllocator = ReturnType<typeof createCollectionNodeIdAllocator>;

export type VirtualListParts = {
  item: object;
  section: object;
  collection: object;
  loader: object;
  header: object;
};

/**
 * One row in collection order. Keyboard movement uses this when the focused
 * row is outside the mounted window. `disabled` is the item's own prop;
 * list-level `disabledKeys` are applied by the list.
 */
export type VirtualCatalogItem = {
  key: Key;
  textValue: string;
  disabled: boolean;
};

export type VirtualListInput = {
  items?: readonly unknown[];
  renderItem?: (props: { item: unknown; index: number }) => unknown;
  staticChildren?: unknown;
  scrollTop: number;
  viewportHeight: number;
  options?: ListLayoutOptions;
  overscan?: number;
  parts: VirtualListParts;
  /**
   * Keys that stay mounted outside the scroll window.
   * Official ListLayout treats `virtualizer.persistedKeys` as visible.
   * RAC always puts the focused key in that set (`useDndPersistedKeys`).
   */
  persistedKeys?: ReadonlySet<Key> | null;
  /**
   * RAC `Collection` `dependencies`. A change drops the item-meta WeakMap,
   * matching `useCachedChildren`.
   */
  dependencies?: readonly unknown[];
  /** Per list instance. Item objects are the cache keys, not this array. */
  metaCaches?: ItemMetaCache;
};

type ItemMeta = {
  key: Key | null;
  textValue: string;
  disabled: boolean;
  /** False when this row did not render a vnode. */
  rendered: boolean;
};

type Entry = {
  kind: "item" | "header" | "loader";
  height: number;
  section: number;
  itemKey: Key | null;
  textValue: string;
  disabled: boolean;
  materialize: (relativeTop: number, absoluteY: number) => VNode | null;
};

type SectionRec = {
  type: VNode["type"];
  props: VNode["props"];
  start: number;
  end: number;
  /** Generated `react-aria-N` collection key, or the explicit section id. */
  key: Key | null;
  /** First key assigned to this section instance; survives an id change. */
  stableKey: Key | null;
};

/**
 * Build the visible ListLayout tree.
 * Flat `items` stay lazy. Section headers, rows, and loaders share one y-axis,
 * matching React Aria's ListLayout (headers use `headingHeight`, default 48).
 * Each visible node is a presentation wrapper with the layout rect. The item
 * keeps its CSS box, matching VirtualizerItem (`allowOverflow`, so the focus
 * ring is not clipped by the row).
 * A persisted key (the focused option) stays mounted at its layout rect when
 * the scroll window moves past it, matching ListLayout `isVisible`.
 * A section header stays mounted while that section intersects the window or
 * contains a persisted key. ListLayout treats `type === "header"` as visible,
 * and the virtualizer only walks children of a visible parent. A parent stays
 * visible when its rect intersects the window or it is an ancestor of a
 * persisted key.
 */
export function buildVirtualList(input: VirtualListInput): {
  contentHeight: number;
  nodes: VNode[];
  catalog: VirtualCatalogItem[];
} {
  const resolved = resolveListLayoutOptions(input.options);
  const entries: Entry[] = [];
  const sections: SectionRec[] = [];
  let collectionCursor = 0;
  // Document.setProps uses `id ?? react-aria-${++nodeId}` when a node has no id. One
  // allocator per list stands in for the shared document counter; the post-order walk
  // stamps header/items/loader before their parent section, like official commits.
  const collectionIds = createCollectionNodeIdAllocator();
  // Per-list identity of collection nodes across virtualizer rebuilds. The
  // component guard throws on id changes; these keys only keep the same Vue
  // instance mounted so that guard is reached.
  const nodeKeys = input.metaCaches?.nodeKeys ?? new Map<unknown, Key>();

  // Root Collection context: `(ctx?.dependencies || []).concat(props.dependencies)`.
  // A missing prop is `[undefined]`; `[]` is an empty list. Nested collections concat onto this.
  const rootDependencies = dependencyList(undefined, input.dependencies);

  const walk = (source: unknown, section: number, dependencies: readonly unknown[]) => {
    for (const vnode of asVNodes(source)) {
      if (vnode.type === input.parts.section) {
        const record: SectionRec = {
          type: vnode.type,
          props: vnode.props,
          start: entries.length,
          end: entries.length,
          key: null,
          stableKey: null,
        };
        const sectionIndex = sections.length;
        sections.push(record);
        walk(callSlot(vnode.children), sectionIndex, dependencies);
        record.end = entries.length;
        // Post-order: the section key is allocated after its children consumed the counter.
        record.key = collectionIds.nextId(vnode.props?.id);
        record.stableKey = stableNodeKey(
          vnode.key ?? `section:${sectionIndex}`,
          record.key,
          nodeKeys,
          () => record.key!,
        );
        continue;
      }
      if (vnode.type === input.parts.collection) {
        addCollection(vnode, section, dependencies);
        continue;
      }
      if (vnode.type === input.parts.header) {
        pushLeaf(vnode, "header", resolved.headingHeight, section);
        continue;
      }
      if (vnode.type === input.parts.loader) {
        const loading = Boolean(vnode.props?.isLoading);
        pushLeaf(vnode, "loader", loading ? resolved.loaderHeight : 0, section);
        continue;
      }
      if (vnode.type === input.parts.item) {
        pushLeaf(vnode, "item", resolved.rowHeight, section);
        continue;
      }
      pushLeaf(vnode, "item", resolved.rowHeight, section);
    }
  };

  const pushLeaf = (
    vnode: VNode,
    kind: Entry["kind"],
    height: number,
    section: number,
    meta: ItemMeta = kind === "item" ? itemMeta(vnode) : EMPTY_ITEM_META,
  ) => {
    const index = entries.length;
    const collectionItem = kind === "item" && vnode.type === input.parts.item;
    const collectionKey =
      kind === "item"
        ? itemKeyFor(collectionItem, vnode, meta, collectionIds)
        : collectionIds.nextId(vnode.props?.id);
    const identity = vnode.key ?? `${kind}:${section}:${index}`;
    const itemKey =
      collectionKey == null
        ? null
        : stableNodeKey(identity, collectionKey, nodeKeys, () => collectionKey);
    entries.push({
      kind,
      height,
      section,
      itemKey,
      textValue: meta.textValue,
      disabled: meta.disabled,
      materialize: (top, absoluteY) =>
        renderLeaf(
          collectionItem && itemKey != null ? stampItemId(vnode, itemKey) : vnode,
          top,
          height,
          itemKey ?? `${kind}-${index}`,
          resolved.padding,
          absoluteY,
        ),
    });
  };

  const addCollection = (vnode: VNode, section: number, parentDependencies: readonly unknown[]) => {
    const dependencies = dependencyList(parentDependencies, readDependencies(vnode.props));
    const cache = collectionMetaCache(input, collectionCursor, dependencies);
    collectionCursor += 1;
    const items = Array.isArray(vnode.props?.items) ? (vnode.props.items as readonly unknown[]) : [];
    if (items.length === 0) return;
    const probe = asVNodes(callSlot(vnode.children, { item: items[0], index: 0 }));
    if (probe.length === 1 && probe[0]?.type === input.parts.item) {
      const metas = cachedItemMetas(
        items,
        (item, index) => firstNode(callSlot(vnode.children, { item, index })),
        cache,
      );
      const prevSlotKeys = input.metaCaches?.slotKeys.get(collectionCursor) ?? [];
      const currentKeys = new Set<Key>();
      for (const meta of metas) if (meta?.key != null) currentKeys.add(meta.key);
      const nextSlotKeys: Key[] = [];
      for (let index = 0; index < items.length; index += 1) {
        const item = items[index];
        const meta = metas[index] ?? EMPTY_ITEM_META;
        const prev = prevSlotKeys[index];
        const itemKey = meta.rendered
          ? stableItemNodeKey(
              item,
              meta.key,
              nodeKeys,
              prev != null && !currentKeys.has(prev) && items.length < prevSlotKeys.length
                ? prev
                : undefined,
              () => collectionIds.nextId(),
            )
          : null;
        if (itemKey != null) nextSlotKeys[index] = itemKey;
        entries.push({
          kind: "item",
          height: resolved.rowHeight,
          section,
          itemKey,
          textValue: meta.textValue,
          disabled: meta.disabled,
          materialize: (top, absoluteY) => {
            const rendered = asVNodes(callSlot(vnode.children, { item, index }));
            const node = rendered[0];
            if (!node) return null;
            return renderLeaf(
              stampCollectionValue(node, item, itemKey),
              top,
              resolved.rowHeight,
              itemKey ?? `item-${index}`,
              resolved.padding,
              absoluteY,
            );
          },
        });
      }
      input.metaCaches?.slotKeys.set(collectionCursor, nextSlotKeys);
      return;
    }
    items.forEach((item, index) => {
      walk(callSlot(vnode.children, { item, index }), section, dependencies);
    });
  };

  if (input.items && input.renderItem) {
    const probe =
      input.items.length > 0
        ? asVNodes(input.renderItem({ item: input.items[0], index: 0 }))
        : [];
    if (probe.length === 1 && probe[0]?.type === input.parts.item) {
      const source = input.items;
      const renderItem = input.renderItem;
      const metas = cachedItemMetas(
        source,
        (item, index) => firstNode(renderItem({ item, index })),
        resolveMetaCache(input.metaCaches?.root, rootDependencies),
      );
      const prevSlotKeys = input.metaCaches?.slotKeys.get(-1) ?? [];
      const currentKeys = new Set<Key>();
      for (const meta of metas) if (meta?.key != null) currentKeys.add(meta.key);
      const nextSlotKeys: Key[] = [];
      for (let index = 0; index < source.length; index += 1) {
        const item = source[index];
        const meta = metas[index] ?? EMPTY_ITEM_META;
        const prev = prevSlotKeys[index];
        const itemKey = meta.rendered
          ? stableItemNodeKey(
              item,
              meta.key,
              nodeKeys,
              prev != null && !currentKeys.has(prev) && source.length < prevSlotKeys.length
                ? prev
                : undefined,
              () => collectionIds.nextId(),
            )
          : null;
        if (itemKey != null) nextSlotKeys[index] = itemKey;
        entries.push({
          kind: "item",
          height: resolved.rowHeight,
          section: -1,
          itemKey,
          textValue: meta.textValue,
          disabled: meta.disabled,
          materialize: (top, absoluteY) => {
            const rendered = asVNodes(renderItem({ item, index }));
            const node = rendered[0];
            if (!node) return null;
            return renderLeaf(
              stampCollectionValue(node, item, itemKey),
              top,
              resolved.rowHeight,
              itemKey ?? `item-${index}`,
              resolved.padding,
              absoluteY,
            );
          },
        });
      }
      input.metaCaches?.slotKeys.set(-1, nextSlotKeys);
    } else {
      input.items.forEach((item, index) => {
        walk(input.renderItem?.({ item, index }), -1, rootDependencies);
      });
    }
  } else {
    walk(input.staticChildren, -1, rootDependencies);
  }
  if (input.metaCaches) input.metaCaches.collections.length = collectionCursor;

  const placed = placeListEntries(
    entries.map((entry) => entry.height),
    resolved.padding,
    resolved.gap,
  );
  const viewport = input.viewportHeight || DEFAULT_LIST_VIEWPORT;
  const overscanPx = (input.overscan ?? DEFAULT_LIST_OVERSCAN) * Math.max(1, resolved.rowHeight + resolved.gap);
  const viewStart = input.scrollTop - overscanPx;
  const viewEnd = input.scrollTop + viewport + overscanPx;

  const persisted = input.persistedKeys;
  const activeSections = new Set<number>();
  for (let sectionIndex = 0; sectionIndex < sections.length; sectionIndex += 1) {
    const section = sections[sectionIndex];
    if (!section || section.end <= section.start) continue;
    const top = placed.y[section.start] ?? 0;
    const last = section.end - 1;
    const bottom = (placed.y[last] ?? 0) + (entries[last]?.height ?? 0);
    let holdsPersisted = false;
    if (persisted && persisted.size > 0) {
      for (let index = section.start; index < section.end; index += 1) {
        const key = entries[index]?.itemKey;
        if (key != null && persisted.has(key)) {
          holdsPersisted = true;
          break;
        }
      }
    }
    if (holdsPersisted || (bottom > viewStart && top < viewEnd)) activeSections.add(sectionIndex);
  }

  const visible = (index: number) => {
    const entry = entries[index];
    if (!entry) return false;
    // ListLayout.isVisible treats a loader as visible, but the virtualizer only
    // walks children of a visible parent section. A section-owned loader is
    // therefore gated by its section; a root-level loader stays persisted
    // off-screen. Like headers, it remains mounted while the section is active.
    if (entry.kind === "loader") return entry.section < 0 || activeSections.has(entry.section);
    // ListLayout.isVisible: persisted keys stay in the DOM outside the rect.
    if (entry.itemKey != null && persisted?.has(entry.itemKey)) return true;
    // Headers under a visible section stay mounted after they leave the window.
    if (entry.kind === "header" && activeSections.has(entry.section)) return true;
    const y = placed.y[index] ?? 0;
    return y + entry.height > viewStart && y < viewEnd;
  };

  const emit = (start: number, end: number, parent: number, origin: number): VNode[] => {
    const nodes: VNode[] = [];
    let index = start;
    while (index < end) {
      const entry = entries[index];
      if (!entry) break;
      if (entry.section !== parent) {
        const section = sections[entry.section];
        if (!section) {
          index += 1;
          continue;
        }
        const originY = placed.y[section.start] ?? 0;
        const children = emit(section.start, section.end, entry.section, originY);
        if (children.length > 0) {
          const last = section.end - 1;
          const height =
            section.end > section.start
              ? (placed.y[last] ?? 0) + (entries[last]?.height ?? 0) - originY
              : 0;
          nodes.push(renderSection(section, children, originY - origin, height, entry.section, originY));
        }
        index = section.end;
        continue;
      }
      if (visible(index)) {
        const absoluteY = placed.y[index] ?? 0;
        const node = entry.materialize(absoluteY - origin, absoluteY);
        if (node) nodes.push(node);
      }
      index += 1;
    }
    return nodes;
  };

  const catalog: VirtualCatalogItem[] = [];
  for (const entry of entries) {
    if (entry.kind !== "item" || entry.itemKey == null) continue;
    catalog.push({
      key: entry.itemKey,
      textValue: entry.textValue,
      disabled: entry.disabled,
    });
  }

  return {
    contentHeight: placed.contentHeight,
    nodes: emit(0, entries.length, -1, 0),
    catalog,
  };
}

function renderSection(
  section: SectionRec,
  children: VNode[],
  top: number,
  height: number,
  index: number,
  absoluteY: number,
): VNode {
  const props = { ...(section.props ?? {}) };
  const key = section.stableKey ?? sectionKey(section, index);
  return h(
    "div",
    {
      ...layoutBox(top, height, 0, absoluteY),
      key,
    },
    [
      h(section.type as object, { ...props, key }, () => children),
    ],
  );
}

function renderLeaf(
  vnode: VNode,
  top: number,
  height: number,
  key: string | number,
  padding: number,
  absoluteY: number,
): VNode {
  const props = { ...(vnode.props ?? {}) };
  const nodeKey = key;
  return h(
    "div",
    {
      ...layoutBox(top, height, padding, absoluteY),
      key: nodeKey,
    },
    [
      h(
        vnode.type as object,
        {
          ...props,
          key: nodeKey,
          ...layoutSignal(absoluteY, height),
        },
        vnode.children as VNode["children"],
      ),
    ],
  );
}

/**
 * React Aria `layoutInfoToStyle` for ListLayout.
 * `buildChild` sets `allowOverflow`, so the wrapper is `overflow: visible`
 * and the focus ring is not clipped to the slot. `contain` matches VirtualizerItem.
 */
function layoutBox(top: number, height: number, inset: number, absoluteY: number) {
  return {
    role: "presentation" as const,
    "data-layout-y": String(absoluteY),
    "data-layout-height": String(height),
    style: {
      position: "absolute",
      top: `${top}px`,
      left: inset ? `${inset}px` : "0px",
      width: inset ? `calc(100% - ${inset * 2}px)` : "100%",
      height: `${height}px`,
      boxSizing: "border-box",
      overflow: "visible",
      contain: "size layout style",
    },
  };
}

/** Tells the inner component the wrapper owns the slot, so CSS sizing stays on the item. */
function layoutSignal(absoluteY: number, height: number) {
  return {
    "data-layout-y": String(absoluteY),
    "data-layout-height": String(height),
  };
}

function sectionKey(section: SectionRec, index: number): string | number {
  const key = section.key ?? (section.props && "id" in section.props ? (section.props.id as Key) : undefined);
  return (key ?? `section-${index}`) as string | number;
}

function nodeKey(vnode: VNode, fallback: string | number): string | number {
  const id = vnode.props && "id" in vnode.props ? vnode.props.id : undefined;
  return vnode.key ?? (isItemKey(id) ? id : undefined) ?? fallback;
}

/** Assign a collection key once per node identity; an id change keeps the old key. */
function stableNodeKey(
  identity: unknown,
  explicit: Key | null,
  cache: Map<unknown, Key>,
  allocate: () => Key,
): Key {
  const cached = cache.get(identity);
  if (cached != null) return cached;
  const key = explicit ?? allocate();
  cache.set(identity, key);
  return key;
}

/**
 * Like `stableNodeKey`, but for data-driven virtual items.
 * When a new item object appears at a position that previously had a key,
 * keep that previous key so Vue reuses the component instance. That lets the
 * item guard throw on an official immutable-id change instead of remounting.
 */
function stableItemNodeKey(
  identity: unknown,
  explicit: Key | null,
  cache: Map<unknown, Key>,
  previousSlotKey: Key | undefined,
  allocate: () => Key,
): Key {
  const cached = cache.get(identity);
  if (cached != null) return cached;
  const key = previousSlotKey ?? explicit ?? allocate();
  cache.set(identity, key);
  return key;
}

const EMPTY_ITEM_META: ItemMeta = { key: null, textValue: "", disabled: false, rendered: false };

/**
 * Per-list cache of item metas.
 * `useCachedChildren` stores the rendered element in a `WeakMap` keyed by the
 * item when `isWeakKey` is true (object, function, or symbol). Replacing the
 * `items` array does not drop hits for the same items. `dependencies` replaces
 * the map, matching that hook's `useMemo` deps. Primitives are not cached.
 */
interface MetaCacheSlot {
  deps: readonly unknown[];
  map: WeakMap<object, ItemMeta>;
}

export interface ItemMetaCache {
  root: MetaCacheSlot;
  collections: MetaCacheSlot[];
  /** Stable collection keys by node identity, preserved across rebuilds. */
  nodeKeys: Map<unknown, Key>;
  /**
   * Previous item keys by collection slot (root items-prop uses index -1).
   * Lets a position-reused replacement keep the same Vue key so the item
   * guard can throw on a changed collection id, instead of remounting.
   */
  slotKeys: Map<number, Key[]>;
}

const EMPTY_DEPS: readonly unknown[] = [];

export function createItemMetaCache(): ItemMetaCache {
  return {
    root: { deps: EMPTY_DEPS, map: new WeakMap() },
    collections: [],
    nodeKeys: new Map(),
    slotKeys: new Map(),
  };
}

function cachedItemMetas(
  items: readonly unknown[],
  render: (item: unknown, index: number) => VNode | null,
  cache: WeakMap<object, ItemMeta>,
): ItemMeta[] {
  const metas = new Array<ItemMeta>(items.length);
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    if (!isCacheKey(item)) {
      metas[index] = itemMeta(render(item, index), item);
      continue;
    }
    // ES2022 `WeakMap` types take `object` only. Runtime keys include symbols,
    // matching RAC `isWeakKey`. Registered symbols still throw, as `WeakMap` does.
    const hit = cache.get(item as object);
    if (hit) {
      metas[index] = hit;
      continue;
    }
    const meta = itemMeta(render(item, index), item);
    cache.set(item as object, meta);
    metas[index] = meta;
  }
  return metas;
}

function collectionMetaCache(
  input: VirtualListInput,
  cursor: number,
  dependencies: readonly unknown[],
): WeakMap<object, ItemMeta> {
  const caches = input.metaCaches;
  if (!caches) return new WeakMap();
  let slot = caches.collections[cursor];
  if (!slot) {
    slot = { deps: EMPTY_DEPS, map: new WeakMap() };
    caches.collections[cursor] = slot;
  }
  return resolveMetaCache(slot, dependencies);
}

function resolveMetaCache(
  slot: MetaCacheSlot | undefined,
  dependencies: readonly unknown[],
): WeakMap<object, ItemMeta> {
  if (!slot) return new WeakMap();
  if (!sameDependencies(slot.deps, dependencies)) {
    slot.deps = dependencies.slice();
    slot.map = new WeakMap();
  }
  return slot.map;
}

/**
 * `Collection` does `(ctx?.dependencies || []).concat(props.dependencies)`.
 * A missing prop is one `undefined` entry (`concat(undefined)`). `[]` adds nothing.
 * `parent` is the parent collection's resolved list, not the raw prop: a root
 * prop that goes from omitted (`[undefined]`) to `[]` changes every nested list.
 */
function dependencyList(
  parent: readonly unknown[] | undefined,
  own: readonly unknown[] | undefined,
): readonly unknown[] {
  const base = parent ?? EMPTY_DEPS;
  return own === undefined ? base.concat([undefined]) : base.concat(own);
}

function readDependencies(props: VNode["props"]): readonly unknown[] | undefined {
  if (!props || !("dependencies" in props)) return undefined;
  const value = (props as { dependencies?: unknown }).dependencies;
  return Array.isArray(value) ? value : undefined;
}

function sameDependencies(left: readonly unknown[], right: readonly unknown[]): boolean {
  if (left.length !== right.length) return false;
  for (let index = 0; index < left.length; index += 1) {
    if (!Object.is(left[index], right[index])) return false;
  }
  return true;
}

/** RAC `isWeakKey`: objects, functions, and symbols. Primitives and null are not cached. */
function isCacheKey(value: unknown): value is object | symbol {
  switch (typeof value) {
    case "object":
      return value !== null;
    case "function":
    case "symbol":
      return true;
    default:
      return false;
  }
}

function firstNode(source: unknown): VNode | null {
  return asVNodes(source)[0] ?? null;
}

function isItemKey(value: unknown): value is Key {
  return typeof value === "string" || typeof value === "number";
}

/**
 * Collection id for a ListBox item.
 * react-aria `useCachedChildren` (addIdAndValue) uses
 * `rendered.props.id ?? item.key ?? item.id` and passes that `id` through.
 * `Document.setProps` then uses `id`, or `react-aria-${++nodeId}` when it is missing.
 * The React/Vue element key is only the reconciler key. It is not the collection id.
 */
function itemMeta(vnode: VNode | null, item?: unknown): ItemMeta {
  if (!vnode) return EMPTY_ITEM_META;
  const props = (vnode.props ?? {}) as Record<string, unknown>;
  return {
    key: isItemKey(props.id) ? props.id : dataItemKey(item),
    textValue: catalogText(vnode, props),
    disabled: props.isDisabled === true || props.isDisabled === "",
    rendered: true,
  };
}

function dataItemKey(item: unknown): Key | null {
  if (!item || typeof item !== "object") return null;
  const record = item as { key?: unknown; id?: unknown };
  if (isItemKey(record.key)) return record.key;
  if (isItemKey(record.id)) return record.id;
  return null;
}

/** ListBox items get a generated id. Other rows keep a vnode key when that is all they have. */
function itemKeyFor(
  collectionItem: boolean,
  vnode: VNode,
  meta: ItemMeta,
  collectionIds: CollectionIdAllocator,
): Key | null {
  if (meta.key != null) return meta.key;
  if (collectionItem) return collectionIds.nextId();
  return isItemKey(vnode.key) ? vnode.key : null;
}

/** Mirrors `cloneElement(rendered, { id })` so the mounted item uses the collection id. */
function stampItemId(vnode: VNode, id: Key): VNode {
  const props = (vnode.props ?? {}) as Record<string, unknown>;
  if (isItemKey(props.id)) return vnode;
  return { ...vnode, props: { ...props, id } };
}

/**
 * Mirrors `cloneElement(rendered, addIdAndValue ? {key, id, value: item} : {key})`.
 * `value: item` is always stamped on data-driven rows, even when the rendered
 * node has an explicit id and even when no collection id can be inferred.
 */
function stampCollectionValue(vnode: VNode, item: unknown, id?: Key | null): VNode {
  const props = (vnode.props ?? {}) as Record<string, unknown>;
  const next: Record<string, unknown> = { ...props, value: item };
  if (id != null && !isItemKey(props.id)) next.id = id;
  return { ...vnode, props: next };
}

/**
 * Search text for a collection row, including rows the virtual window does not mount.
 * React Aria `Document.setProps` (`packages/react-aria/src/collections/Document.ts`) sets
 * `textValue || (typeof props.children === 'string' ? props.children : '') || aria-label`.
 * Only that single string counts. A Fragment, element, second text node, number, or an
 * array that still contains a null or boolean hole is not a string, so it contributes
 * nothing and `aria-label` is next. Official does not strip those holes first.
 * JSX comments are compiled away, so a Vue comment vnode is ignored. One remaining
 * string or text vnode is still the search text. Vue templates represent that string
 * as one text vnode, often in a one-item array.
 * Pass the raw slot (`vnode.children`). `slots.default()` turns null and boolean into
 * comment vnodes and a number into a text vnode, which is not what the `typeof` check
 * sees. A template `{{ 123 }}` is compiled to a text vnode `"123"`, same as `{{ "123" }}`.
 */
export function collectionSearchText(children: unknown, props: Record<string, unknown>): string {
  if (typeof props.textValue === "string" && props.textValue) return props.textValue;
  const plain = plainSlotText(children);
  if (plain) return plain;
  const label = props["aria-label"] ?? props.ariaLabel;
  return typeof label === "string" ? label : "";
}

function catalogText(vnode: VNode, props: Record<string, unknown>): string {
  return collectionSearchText(vnode.children, props);
}

function plainSlotText(children: unknown): string {
  return singleStringChild(children) ?? "";
}

/** The one string `typeof props.children === "string"` would see, or `null`. */
function singleStringChild(input: unknown): string | null {
  if (typeof input === "function") return singleStringChild((input as () => unknown)());
  if (Array.isArray(input)) {
    let sole: unknown;
    let count = 0;
    for (const part of input) {
      // Comment vnodes stand in for JSX comments React compiles away.
      // null and boolean stay, so `[null, "Apple"]` is not one string child.
      if (isCommentNode(part)) continue;
      count += 1;
      if (count > 1) return null;
      sole = part;
    }
    return count === 1 ? singleStringChild(sole) : null;
  }
  if (typeof input === "string") return input;
  if (input == null || typeof input !== "object") return null;
  const record = input as { type?: unknown; children?: unknown; default?: unknown };
  if (record.type === Comment) return null;
  if (record.type === Text) {
    return typeof record.children === "string" ? record.children : null;
  }
  if (record.type != null) return null;
  if (typeof record.default === "function") return singleStringChild(record.default());
  return null;
}

function isCommentNode(value: unknown): boolean {
  return typeof value === "object" && value !== null && (value as { type?: unknown }).type === Comment;
}

function plainStyle(style: unknown): Record<string, unknown> | null {
  if (!style || typeof style !== "object" || Array.isArray(style)) return null;
  return style as Record<string, unknown>;
}

function asVNodes(input: unknown): VNode[] {
  if (input == null || typeof input === "boolean" || typeof input === "string" || typeof input === "number") {
    return [];
  }
  if (Array.isArray(input)) return input.flatMap(asVNodes);
  if (typeof input !== "object") return [];
  const vnode = input as VNode;
  if (vnode.type === Comment || vnode.type === Text || vnode.type === Fragment) {
    return asVNodes(vnode.children);
  }
  if (!vnode.type) return [];
  return [vnode];
}

function callSlot(children: unknown, props?: unknown): unknown {
  if (typeof children === "function") return (children as (slotProps?: unknown) => unknown)(props);
  if (Array.isArray(children)) return children;
  if (children && typeof children === "object") {
    const slots = children as { default?: (slotProps?: unknown) => unknown };
    if (typeof slots.default === "function") return slots.default(props);
  }
  return null;
}
