import { computed, type MaybeRefOrGetter } from "vue";
import { useControllableValue } from "../field";
import { normalizeColor, toColor, type Color, type ColorValue } from "./Color";
import { useOptionalColorValue } from "./context";

function read<T>(value: MaybeRefOrGetter<T>): T {
  return typeof value === "function" ? (value as () => T)() : (value as T);
}

/** Bind a color value to v-model / value, falling back to ColorPicker context when unmanaged. */
export function useBoundColorValue(options: {
  modelValue: MaybeRefOrGetter<ColorValue | undefined>;
  value: MaybeRefOrGetter<ColorValue | undefined>;
  defaultValue: MaybeRefOrGetter<ColorValue | undefined>;
  fallback: ColorValue;
  onChange: (color: Color) => void;
}) {
  const inherited = useOptionalColorValue();
  const { current, set } = useControllableValue<ColorValue | undefined>({
    modelValue: options.modelValue,
    value: options.value,
    defaultValue: options.defaultValue,
    fallback: options.fallback,
    onChange: (value) => {
      if (value == null) return;
      options.onChange(normalizeColor(value));
    },
  });

  const isUsingInherited = computed(() => {
    const model = read(options.modelValue);
    const value = read(options.value);
    const defaults = read(options.defaultValue);
    const locallyManaged = model !== undefined || value !== undefined || defaults !== undefined;
    return !locallyManaged && inherited != null;
  });

  const color = computed(() => {
    if (isUsingInherited.value && inherited) return inherited.value.value;
    return toColor(current.value, options.fallback)!;
  });

  function setColor(next: Color) {
    if (isUsingInherited.value && inherited) {
      inherited.setValue(next);
      options.onChange(next);
      return;
    }
    set(next);
  }

  return { color, setColor, isUsingInherited };
}
