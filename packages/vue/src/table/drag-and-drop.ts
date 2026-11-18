import { computed, toValue, type MaybeRefOrGetter } from "vue";
import type { Key } from "../selection/keys";

export type TableDropPosition = "before" | "after" | "on";

/** String payload map, matching React Aria `DragItem` text types used by Table examples. */
export type DragItem = Record<string, string>;

export type TableReorderEvent = {
  keys: Set<Key>;
  target: {
    type: "item";
    key: Key;
    dropPosition: "before" | "after";
  };
};

export type TableItemDropEvent = {
  keys: Set<Key>;
  items: DragItem[];
  target: {
    type: "item";
    key: Key;
    dropPosition: "on";
  };
};

/**
 * Vue mapping of the React Aria `useDragAndDrop` options HeroUI Table.Content
 * forwards through `dragAndDropHooks`. `getItems` receives keys only — the
 * official reorder example looks rows up from its own list, which is the
 * second React Aria argument.
 */
export interface DragAndDropOptions {
  getItems: (keys: Set<Key>) => DragItem[];
  onReorder?: (event: TableReorderEvent) => void;
  onItemDrop?: (event: TableItemDropEvent) => void;
}

export interface DragAndDropHooks {
  options: DragAndDropOptions;
}

export function useDragAndDrop(options: MaybeRefOrGetter<DragAndDropOptions>) {
  const dragAndDropHooks = computed<DragAndDropHooks>(() => ({ options: toValue(options) }));
  return { dragAndDropHooks };
}

export function resolveDragAndDropOptions(hooks: unknown): DragAndDropOptions | null {
  if (!hooks || typeof hooks !== "object") return null;
  const record = hooks as { options?: DragAndDropOptions; getItems?: DragAndDropOptions["getItems"] };
  const options = record.options ?? (typeof record.getItems === "function" ? (record as DragAndDropOptions) : null);
  if (!options || typeof options.getItems !== "function") return null;
  return options;
}

/** Pointer Y within a row. The middle band is an "on" target only when `onItemDrop` is set. */
export function dropPositionForPointer(args: {
  clientY: number;
  top: number;
  height: number;
  allowsOnItemDrop: boolean;
}): TableDropPosition {
  const height = args.height > 0 ? args.height : 1;
  const ratio = (args.clientY - args.top) / height;
  if (args.allowsOnItemDrop && ratio >= 0.25 && ratio <= 0.75) return "on";
  return ratio < 0.5 ? "before" : "after";
}
