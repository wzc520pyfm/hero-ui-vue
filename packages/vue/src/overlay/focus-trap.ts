import { onBeforeUnmount, watch, type Ref } from "vue";
import { focusSafely } from "@hero-ui-vue/behavior";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function focusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true",
  );
}

export function useFocusTrap(container: Ref<HTMLElement | null>, active: Ref<boolean>) {
  let restore: HTMLElement | null = null;

  function onKeydown(event: KeyboardEvent) {
    if (!active.value || event.key !== "Tab") return;
    const root = container.value;
    if (!root) return;
    const items = focusable(root);
    if (items.length === 0) {
      event.preventDefault();
      // Tab containment stays a raw focus. Official containment uses
      // focusElement(next, true), which scrolls; focusSafely does not.
      root.focus();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const current = document.activeElement as HTMLElement | null;
    if (event.shiftKey) {
      if (!current || current === first || !root.contains(current)) {
        event.preventDefault();
        last.focus();
      }
    } else if (!current || current === last || !root.contains(current)) {
      event.preventDefault();
      first.focus();
    }
  }

  const stop = watch(
    () => [active.value, container.value] as const,
    ([isActive, root]) => {
      document.removeEventListener("keydown", onKeydown, true);
      if (isActive && root) {
        restore = (document.activeElement as HTMLElement | null) ?? null;
        document.addEventListener("keydown", onKeydown, true);
        const items = focusable(root);
        queueMicrotask(() => {
          // Official auto-focus is focusFirstInScope → focusElement() → focusSafely.
          focusSafely(items[0] ?? root);
        });
      } else if (!isActive && restore) {
        const target = restore;
        restore = null;
        queueMicrotask(() => {
          // Official restore is restoreFocusToElement → focusElement() → focusSafely.
          focusSafely(target);
        });
      }
    },
    { flush: "post" },
  );

  onBeforeUnmount(() => {
    document.removeEventListener("keydown", onKeydown, true);
    stop();
  });
}
