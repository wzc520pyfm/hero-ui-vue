import { ref, toValue, type Ref } from "vue";
import type { UseHoverOptions } from "../types";

export function useHover(options: UseHoverOptions = {}): {
  isHovered: Ref<boolean>;
  hoverProps: {
    onPointerenter: (event: PointerEvent) => void;
    onPointerleave: (event: PointerEvent) => void;
  };
} {
  const isHovered = ref(false);

  function onPointerEnter() {
    if (toValue(options.isDisabled)) return;
    isHovered.value = true;
  }

  function onPointerLeave() {
    isHovered.value = false;
  }

  return {
    isHovered,
    hoverProps: {
      onPointerenter: onPointerEnter,
      onPointerleave: onPointerLeave,
    },
  };
}
