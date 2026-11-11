import { computed, ref } from "vue";

/**
 * Track whether focus is inside a container. `isFocusVisible` follows the last
 * known input modality: keyboard vs pointer, matching useFocusVisible.
 */
let modality: "pointer" | "keyboard" | "virtual" = "virtual";
let listeners = 0;

function onPointerDown() {
  modality = "pointer";
}
function onKeyDown(event: KeyboardEvent) {
  if (event.metaKey || event.altKey || event.ctrlKey) return;
  modality = "keyboard";
}

function addListeners() {
  if (typeof window === "undefined") return;
  listeners += 1;
  if (listeners > 1) return;
  window.addEventListener("pointerdown", onPointerDown, true);
  window.addEventListener("keydown", onKeyDown, true);
}

function removeListeners() {
  if (typeof window === "undefined") return;
  listeners = Math.max(0, listeners - 1);
  if (listeners > 0) return;
  window.removeEventListener("pointerdown", onPointerDown, true);
  window.removeEventListener("keydown", onKeyDown, true);
}

export function useFocusWithin() {
  const isFocusWithin = ref(false);
  const isFocusVisible = computed(() => isFocusWithin.value && modality !== "pointer");

  addListeners();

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
    dispose: removeListeners,
  };
}
