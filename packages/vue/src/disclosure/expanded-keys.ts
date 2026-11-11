import { toValue, type MaybeRefOrGetter } from "vue";
import { useControllableValue } from "../field";

export type DisclosureKey = string | number;

export function toKeySet(
  keys: Iterable<DisclosureKey> | undefined | null,
): Set<DisclosureKey> {
  return new Set(keys ?? []);
}

/** Controlled `v-model:expanded-keys` / official `expandedKeys`, else `defaultExpandedKeys`. */
export function useExpandedKeys(options: {
  modelValue: MaybeRefOrGetter<Iterable<DisclosureKey> | undefined>;
  expandedKeys: MaybeRefOrGetter<Iterable<DisclosureKey> | undefined>;
  defaultExpandedKeys: MaybeRefOrGetter<Iterable<DisclosureKey> | undefined>;
  onChange: (keys: Set<DisclosureKey>) => void;
}) {
  return useControllableValue<Set<DisclosureKey>>({
    modelValue: () => {
      const value = toValue(options.modelValue);
      return value === undefined ? undefined : toKeySet(value);
    },
    value: () => {
      const value = toValue(options.expandedKeys);
      return value === undefined ? undefined : toKeySet(value);
    },
    defaultValue: () => {
      const value = toValue(options.defaultExpandedKeys);
      return value === undefined ? undefined : toKeySet(value);
    },
    fallback: new Set(),
    onChange: options.onChange,
  });
}

export function toggleKey(
  keys: Set<DisclosureKey>,
  key: DisclosureKey,
  next: boolean,
  allowsMultipleExpanded: boolean,
): Set<DisclosureKey> {
  if (allowsMultipleExpanded) {
    const updated = new Set(keys);
    if (next) updated.add(key);
    else updated.delete(key);
    return updated;
  }
  return next ? new Set([key]) : new Set();
}
