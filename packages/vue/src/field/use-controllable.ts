import { computed, ref, type MaybeRefOrGetter, toValue } from "vue";

/** Controlled `modelValue` / official `value`, otherwise local `defaultValue`. */
export function useControllableValue<T>(options: {
  modelValue: MaybeRefOrGetter<T | undefined>;
  value: MaybeRefOrGetter<T | undefined>;
  defaultValue: MaybeRefOrGetter<T | undefined>;
  fallback: T;
  onChange: (value: T) => void;
}) {
  const unmanaged = ref(toValue(options.defaultValue) ?? options.fallback) as { value: T };

  const isControlled = computed(
    () => toValue(options.modelValue) !== undefined || toValue(options.value) !== undefined,
  );

  const current = computed(() => {
    const model = toValue(options.modelValue);
    if (model !== undefined) return model;
    const value = toValue(options.value);
    if (value !== undefined) return value;
    return unmanaged.value;
  });

  function set(next: T) {
    if (!isControlled.value) unmanaged.value = next;
    options.onChange(next);
  }

  return { current, set, isControlled };
}
