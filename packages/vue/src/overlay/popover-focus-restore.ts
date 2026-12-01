import { watch, type Ref } from "vue";
import { focusSafely } from "@hero-ui-vue/behavior";

/**
 * RAC Overlay wraps Select and Dropdown popovers in FocusScope with
 * `restoreFocus`. The scope's unmount cleanup schedules restore in
 * `requestAnimationFrame` and runs it only when `document.activeElement` is
 * the document body. `focusSafely` follows the interaction modality, so a
 * pointer close focuses the trigger without `data-focus-visible` and a
 * keyboard close sets it.
 *
 * This is the overlay unmount path. It is not the DatePicker hook, which
 * calls raw `trigger.focus()` on close after a keydown.
 */
export function usePopoverFocusRestore(
  trigger: Ref<HTMLElement | null>,
  present: Ref<boolean>,
): void {
  if (typeof document === "undefined") return;

  watch(
    present,
    (isPresent, _previous, onCleanup) => {
      if (!isPresent) return;
      onCleanup(() => {
        const ownerDocument = trigger.value?.ownerDocument ?? document;
        if (ownerDocument.activeElement !== ownerDocument.body) return;
        const view = ownerDocument.defaultView;
        if (!view) return;
        view.requestAnimationFrame(() => {
          if (ownerDocument.activeElement !== ownerDocument.body) return;
          const target = trigger.value;
          if (target) focusSafely(target);
        });
      });
    },
    { flush: "post", immediate: true },
  );
}
