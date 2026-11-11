import { onBeforeUnmount, ref, watch, type Ref } from "vue";

const EXIT_FALLBACK_MS = 280;

/**
 * Keep the overlay mounted through the official data-entering / data-exiting
 * animation window. Falls back to a timeout when no transition/animation fires
 * (tests / reduced motion).
 */
export function useExitHold(isOpen: Ref<boolean>) {
  const present = ref(isOpen.value);
  const phase = ref<"idle" | "entering" | "exiting">(isOpen.value ? "entering" : "idle");
  let timer: ReturnType<typeof setTimeout> | undefined;
  let element: HTMLElement | null = null;

  function clear() {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
  }

  function finishExit() {
    if (phase.value !== "exiting") return;
    clear();
    present.value = false;
    phase.value = "idle";
  }

  function onEnd(event: Event) {
    if (event.target !== element) return;
    finishExit();
  }

  function bind(el: HTMLElement | null) {
    if (element) {
      element.removeEventListener("transitionend", onEnd);
      element.removeEventListener("animationend", onEnd);
    }
    element = el;
    if (element) {
      element.addEventListener("transitionend", onEnd);
      element.addEventListener("animationend", onEnd);
    }
  }

  watch(
    isOpen,
    (open) => {
      clear();
      if (open) {
        present.value = true;
        phase.value = "entering";
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (isOpen.value) phase.value = "idle";
          });
        });
      } else if (present.value) {
        phase.value = "exiting";
        timer = setTimeout(finishExit, EXIT_FALLBACK_MS);
      }
    },
    { flush: "sync" },
  );

  onBeforeUnmount(() => {
    clear();
    bind(null);
  });

  return { present, phase, bind };
}
