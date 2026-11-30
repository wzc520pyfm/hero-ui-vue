import { computed, ref } from "vue";
import { getInteractionModality } from "@hero-ui-vue/behavior";

/**
 * Track whether focus is inside a container. `isFocusVisible` follows the
 * shared interaction modality from `useFocusVisible` / `getInteractionModality`.
 */
export function useFocusWithin() {
  const isFocusWithin = ref(false);
  const isFocusVisible = computed(
    () => isFocusWithin.value && getInteractionModality() !== "pointer",
  );

  const focusWithinProps = {
    onFocusin: (_event: FocusEvent) => {
      isFocusWithin.value = true;
    },
    onFocusout: (event: FocusEvent) => {
      const current = event.currentTarget as HTMLElement | null;
      const next = event.relatedTarget as Node | null;
      if (current && next && current.contains(next)) return;
      isFocusWithin.value = false;
    },
  };

  return {
    isFocusWithin,
    isFocusVisible,
    focusWithinProps,
    // Modality listeners are process-wide; they also drive `focusSafely`.
    dispose() {},
  };
}
