import { computed, onBeforeUnmount, ref, watch, type InjectionKey, type Ref } from "vue";

/**
 * Mount order of sheet overlays that are on screen, including overlays still
 * playing their exit. React Aria Components 1.22.1 (the version Hero UI 3.2.8
 * renders through) appends on overlay mount and removes on unmount. Index 0 is
 * the bottom sheet: `@heroui/styles` paints opaque and blur backdrops only for
 * `.sheet__backdrop[data-stack-index="0"]`.
 */
const stack = ref<number[]>([]);
let nextId = 0;

export const sheetStackIndexKey: InjectionKey<Ref<number>> = Symbol(
  "hero-ui-vue-sheet-stack-index",
);

export function useSheetStackIndex(active: Ref<boolean>): Ref<number> {
  const id = ++nextId;
  const index = computed(() => {
    const found = stack.value.indexOf(id);
    return found < 0 ? 0 : found;
  });

  function sync(on: boolean) {
    const current = stack.value;
    const found = current.indexOf(id);
    if (on && found < 0) stack.value = [...current, id];
    else if (!on && found >= 0) stack.value = current.filter((entry) => entry !== id);
  }

  watch(active, sync, { immediate: true, flush: "sync" });
  onBeforeUnmount(() => sync(false));
  return index;
}
