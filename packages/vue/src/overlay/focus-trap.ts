import { onBeforeUnmount, watch, type Ref } from "vue";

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
          (items[0] ?? root).focus();
        });
      } else if (!isActive && restore) {
        const target = restore;
        restore = null;
        queueMicrotask(() => target.focus?.());
      }
    },
    { flush: "post" },
  );

  onBeforeUnmount(() => {
    document.removeEventListener("keydown", onKeydown, true);
    stop();
  });
}
