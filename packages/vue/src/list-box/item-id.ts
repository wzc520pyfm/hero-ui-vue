import type { Key } from "../selection/keys";

/**
 * `normalizeKey` from React Aria `packages/react-aria/src/listbox/utils.ts`.
 * String keys drop every whitespace run. Other keys stringify.
 */
export function normalizeListKey(key: Key): string {
  if (typeof key === "string") return key.replace(/\s*/g, "");
  return "" + key;
}

/**
 * `getItemId` from React Aria `packages/react-aria/src/listbox/utils.ts`.
 * `listId` is `useId(props.id)`, or the host list id when a picker owns it.
 */
export function listBoxItemDomId(listId: string, itemKey: Key): string {
  return `${listId}-option-${normalizeListKey(itemKey)}`;
}

/**
 * Stand-in for the shared `Document.nodeId` counter: `id ?? "react-aria-" + (++nodeId)`.
 * One allocator instance is the list's shared counter, matching `Document.nodeId`.
 * An explicit id never consumes the counter; a missing id allocates the next one.
 */
export function createCollectionNodeIdAllocator() {
  let nextNodeId = 0;
  const keysByPath = new Map<string, Key>();
  return {
    nextId(explicit?: Key | null, path?: string): Key {
      if (explicit != null) return explicit;
      const cached = path == null ? undefined : keysByPath.get(path);
      if (cached != null) return cached;
      nextNodeId += 1;
      const key = `react-aria-${nextNodeId}` as Key;
      if (path != null) keysByPath.set(path, key);
      return key;
    },
    /**
     * The first key at a path also becomes that node's vnode key for Section,
     * Header, and LoadMoreItem. Keeping the vnode key stable is what keeps the
     * component instance alive, so a later id change reaches its own guard
     * instead of remounting a fresh node. The throw itself is instance based
     * (`assertImmutableCollectionId`), never path based.
     */
    nodeKey(explicit?: Key | null, path?: string): Key {
      const cached = path == null ? undefined : keysByPath.get(path);
      if (cached != null) return cached;
      const key = explicit != null ? explicit : `react-aria-${++nextNodeId}`;
      if (path != null) keysByPath.set(path, key);
      return key;
    },
  };
}

/** React Aria `Document.setProps`: a node's collection key is assigned once. */
export function assertImmutableCollectionId(key: Key, id: unknown): void {
  if (id != null && id !== key) {
    throw new Error("Cannot change the id of an item");
  }
}
