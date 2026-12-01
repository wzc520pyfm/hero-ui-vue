import { watch, type Ref } from "vue";

/**
 * Official Hero UI 3.2.8 DatePicker and DateRangePicker roots.
 * While the popover is open, a capturing window keydown with no meta, ctrl, or
 * alt arms trigger restore. Closing then calls raw `trigger.focus()` on the
 * next animation frame and clears the flag. Shift does not block the flag.
 */
export function bindCalendarTriggerFocusRestore(options: {
  isOpen: () => boolean;
  triggerEl: Ref<HTMLElement | null>;
  onOpenChange: (isOpen: boolean) => void;
}): (isOpen: boolean) => void {
  let shouldRestoreFocusToTrigger = false;

  if (typeof window !== "undefined") {
    watch(
      options.isOpen,
      (isOpen, _previous, onCleanup) => {
        if (!isOpen) return;
        const handleGlobalKeyDown = (event: KeyboardEvent) => {
          if (!event.metaKey && !event.ctrlKey && !event.altKey) {
            shouldRestoreFocusToTrigger = true;
          }
        };
        window.addEventListener("keydown", handleGlobalKeyDown, true);
        onCleanup(() => {
          window.removeEventListener("keydown", handleGlobalKeyDown, true);
        });
      },
      { immediate: true },
    );
  }

  return (nextIsOpen: boolean) => {
    if (!nextIsOpen && shouldRestoreFocusToTrigger && typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        options.triggerEl.value?.focus();
      });
    }
    shouldRestoreFocusToTrigger = false;
    options.onOpenChange(nextIsOpen);
  };
}
