import { onBeforeUnmount, watch, type Ref } from "vue";
import { focusSafely } from "@hero-ui-vue/behavior";

/**
 * Official FocusScope `restoreFocusToElement` event (react-aria 3.53.1).
 * React stops it on ancestor scope nodes. Vue has no FocusScope tree, so an
 * ancestor listener can cancel a restore that those nodes would have stopped.
 */
const RESTORE_FOCUS_EVENT = "react-aria-focus-scope-restore";

/**
 * Dispatch `react-aria-focus-scope-restore` and focus only if it is not canceled.
 * `focusElement` without `scroll` is `focusSafely`. A disconnected node is not
 * restored: official would walk ancestor scopes for another target, and Vue has
 * no scope tree to walk.
 */
export function restoreFocusToElement(node: HTMLElement): void {
  if (!node.isConnected) return;
  if (
    !node.dispatchEvent(new CustomEvent(RESTORE_FOCUS_EVENT, { bubbles: true, cancelable: true }))
  ) {
    return;
  }
  try {
    focusSafely(node);
  } catch {
    // Official focusElement ignores exceptions thrown by focus.
  }
}

/**
 * Unmount restore from `useRestoreFocus`: schedule a frame when focus is still
 * inside the scope or has already fallen through, then restore only if it is
 * on the body. A connected element outside the scope keeps focus.
 */
function scheduleScopeRestore(target: HTMLElement, scope: HTMLElement | null) {
  const ownerDocument = target.ownerDocument;
  const view = ownerDocument.defaultView;
  if (!view) return;
  const activeElement = ownerDocument.activeElement;
  const focusStillInScope =
    scope != null && activeElement instanceof Node && scope.contains(activeElement);
  const focusFellThrough =
    activeElement == null ||
    activeElement === ownerDocument.body ||
    (activeElement instanceof Node && !activeElement.isConnected);
  if (!focusStillInScope && !focusFellThrough) return;
  view.requestAnimationFrame(() => {
    if (ownerDocument.activeElement !== ownerDocument.body) return;
    restoreFocusToElement(target);
  });
}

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
        scheduleScopeRestore(target, root);
      }
    },
    { flush: "post" },
  );

  onBeforeUnmount(() => {
    document.removeEventListener("keydown", onKeydown, true);
    stop();
  });
}
