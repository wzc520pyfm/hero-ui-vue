export type Key = string | number;
export type Selection = "all" | Set<Key>;
export type SelectionMode = "none" | "single" | "multiple";

export function iterateKeys(value: Selection | Iterable<Key> | undefined): Key[] | "all" {
  if (value == null) return [];
  if (value === "all") return "all";
  return Array.from(value as Iterable<Key>);
}

export function toKeySet(value: Selection | Iterable<Key> | undefined): Set<Key> {
  const keys = iterateKeys(value);
  if (keys === "all") return new Set();
  return new Set(keys);
}

export function isKeySelected(
  selection: Selection | Iterable<Key> | undefined,
  key: Key,
  allKeys?: Iterable<Key>,
): boolean {
  if (selection == null) return false;
  if (selection === "all") {
    if (!allKeys) return true;
    return Array.from(allKeys).includes(key);
  }
  return toKeySet(selection).has(key);
}

export function normalizeSelection(
  value: Selection | Iterable<Key> | undefined,
): Selection {
  if (value == null) return new Set();
  if (value === "all") return "all";
  return toKeySet(value);
}

export function toggleKey(selection: Selection, key: Key, allKeys: Iterable<Key>): Selection {
  if (selection === "all") {
    const next = new Set(Array.from(allKeys).filter((item) => item !== key));
    return next;
  }
  const next = new Set(selection);
  if (next.has(key)) next.delete(key);
  else next.add(key);
  return next;
}

export function textFromChildren(children: unknown): string | undefined {
  if (typeof children === "string" || typeof children === "number") return String(children);
  return undefined;
}
