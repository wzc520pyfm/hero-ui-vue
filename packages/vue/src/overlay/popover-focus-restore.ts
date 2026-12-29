import { onBeforeUnmount, toValue, watch, type MaybeRefOrGetter, type Ref } from "vue";
import { restoreFocusToElement } from "./focus-trap";

/**
 * RAC Overlay wraps Select, Dropdown, Autocomplete, and ColorPicker popovers in
 * FocusScope with `restoreFocus`. `useOverlay` Escape only calls `onClose()`.
 * The scope records `nodeToRestore` when it mounts (the element that was
 * focused, which a real press has already moved to the trigger) and restores
 * it from the unmount cleanup: `requestAnimationFrame`, then
 * `restoreFocusToElement` only when `document.activeElement` is still the body.
 * That dispatches cancelable bubbling `react-aria-focus-scope-restore` and
 * calls `focusSafely` only if the event is not canceled.
 *
 * Happy-dom does not focus a button on press. When nothing else is focused,
 * the trigger is that same node official recorded. A different focused element
 * wins, which is official `nodeToRestore`, not a hard-coded trigger.
 *
 * This helper is internal. It is not exported from `overlay/index.ts`.
 */
export function usePopoverFocusRestore(
  trigger: MaybeRefOrGetter<HTMLElement | null>,
  present: Ref<boolean>,
): void {
  if (typeof document === "undefined") return;

  let nodeToRestore: HTMLElement | null = null;

  // Sync, before the popover's child mount effects and the open rAF that moves
  // focus into the list or menu. That matches FocusScope's render-time ref.
  // `immediate` covers `defaultOpen`, where `present` is already true.
  watch(
    present,
    (isPresent) => {
      if (!isPresent) return;
      const triggerEl = toValue(trigger);
      const ownerDocument = triggerEl?.ownerDocument ?? document;
      const active = ownerDocument.activeElement;
      nodeToRestore =
        active instanceof HTMLElement && active !== ownerDocument.body ? active : triggerEl;
    },
    { flush: "sync", immediate: true },
  );

  // Post, after the closed popover has left the document and the browser has
  // dropped focus on the body. If setup ran before the trigger ref existed,
  // fall back to it here — cleanup is after mount.
  watch(
    present,
    (isPresent, _previous, onCleanup) => {
      if (!isPresent) return;
      onCleanup(() => {
        const target = nodeToRestore ?? toValue(trigger);
        if (!target?.isConnected) return;
        const ownerDocument = target.ownerDocument;
        const active = ownerDocument.activeElement;
        const focusFellThrough =
          active == null ||
          active === ownerDocument.body ||
          (active instanceof Node && !active.isConnected);
        if (!focusFellThrough) return;
        const view = ownerDocument.defaultView;
        if (!view) return;
        view.requestAnimationFrame(() => {
          if (!target.isConnected) return;
          if (ownerDocument.activeElement !== ownerDocument.body) return;
          restoreFocusToElement(target);
        });
      });
    },
    { flush: "post", immediate: true },
  );
}

/**
 * Mirrors `@react-aria/overlays` `visibleOverlays`: Escape closes only the
 * topmost popover. Nested dropdown submenus stay on their own controller, so
 * a document listener on every popover would otherwise close the root too.
 */
const openPopovers: symbol[] = [];

export function usePopoverEscape(isOpen: Ref<boolean>, close: () => void): void {
  if (typeof document === "undefined") return;
  const token = Symbol();

  function retain(open: boolean) {
    const index = openPopovers.indexOf(token);
    if (open) {
      if (index >= 0) openPopovers.splice(index, 1);
      openPopovers.push(token);
    } else if (index >= 0) {
      openPopovers.splice(index, 1);
    }
  }

  watch(isOpen, (open) => retain(open), { flush: "sync", immediate: true });

  function onKeydown(event: KeyboardEvent) {
    if (event.key !== "Escape" || !isOpen.value) return;
    if (openPopovers[openPopovers.length - 1] !== token) return;
    // Only consume the Escape if no handler has already preventedDefault.
    // If SearchField already consumed it (non-empty Escape), do not close the
    // popover so the Escape does not leak to a parent overlay/dialog.
    // If SearchField did not consume it (empty Escape), let the popover close.
    if (!event.defaultPrevented) {
      event.preventDefault();
      close();
    }
  }

  document.addEventListener("keydown", onKeydown);
  onBeforeUnmount(() => {
    retain(false);
    document.removeEventListener("keydown", onKeydown);
  });
}
