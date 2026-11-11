import { onBeforeUnmount, onMounted, ref, toValue, type Ref } from "vue";
import type { UseFocusVisibleOptions } from "../types";

type Modality = "pointer" | "keyboard" | "virtual";

let modality: Modality = "virtual";
let listenerCount = 0;

function onWindowPointerDown() {
  modality = "pointer";
}

function onWindowKeyDown(event: KeyboardEvent) {
  if (event.metaKey || event.altKey || event.ctrlKey) return;
  modality = "keyboard";
}

function addGlobalModalityListeners() {
  if (typeof window === "undefined") return;
  listenerCount += 1;
  if (listenerCount > 1) return;
  window.addEventListener("pointerdown", onWindowPointerDown, true);
  window.addEventListener("keydown", onWindowKeyDown, true);
}

function removeGlobalModalityListeners() {
  if (typeof window === "undefined") return;
  listenerCount = Math.max(0, listenerCount - 1);
  if (listenerCount > 0) return;
  window.removeEventListener("pointerdown", onWindowPointerDown, true);
  window.removeEventListener("keydown", onWindowKeyDown, true);
}

export function useFocusVisible(options: UseFocusVisibleOptions = {}): {
  isFocused: Ref<boolean>;
  isFocusVisible: Ref<boolean>;
  focusProps: {
    onFocus: (event: FocusEvent) => void;
    onBlur: (event: FocusEvent) => void;
  };
} {
  const isFocused = ref(false);
  const isFocusVisible = ref(false);

  onMounted(() => {
    addGlobalModalityListeners();
  });

  onBeforeUnmount(() => {
    removeGlobalModalityListeners();
  });

  function onFocus() {
    if (toValue(options.isDisabled)) return;
    isFocused.value = true;
    isFocusVisible.value = modality !== "pointer";
  }

  function onBlur() {
    isFocused.value = false;
    isFocusVisible.value = false;
  }

  return {
    isFocused,
    isFocusVisible,
    focusProps: {
      onFocus,
      onBlur,
    },
  };
}
