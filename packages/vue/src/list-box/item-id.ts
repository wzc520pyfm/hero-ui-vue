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
