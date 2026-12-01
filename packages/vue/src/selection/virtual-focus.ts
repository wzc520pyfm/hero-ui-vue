/**
 * RAC `moveVirtualFocus` (`react-aria` 3.53.1). Synthetic focus and blur keep
 * `document.activeElement` where it is. `useFocusVisible` and `useFocusWithin`
 * still see the events, so the active option shows the keyboard ring and the
 * input does not keep a second one.
 */
export function moveAriaVirtualFocus(to: Element | null): void {
  const from = ariaVirtuallyFocusedElement();
  if (from === to) return;
  if (from) dispatchAriaVirtualBlur(from, to);
  if (to) dispatchAriaVirtualFocus(to, from);
}

function ariaVirtuallyFocusedElement(): Element | null {
  const active = document.activeElement;
  if (!active) return null;
  const id = active.getAttribute("aria-activedescendant");
  if (!id) return active;
  return document.getElementById(id) ?? active;
}

function dispatchAriaVirtualBlur(from: Element, to: Element | null): void {
  from.dispatchEvent(new FocusEvent("blur", { relatedTarget: to }));
  from.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: to }));
}

function dispatchAriaVirtualFocus(to: Element, from: Element | null): void {
  to.dispatchEvent(new FocusEvent("focus", { relatedTarget: from }));
  to.dispatchEvent(new FocusEvent("focusin", { bubbles: true, relatedTarget: from }));
}

/**
 * `useSelectableCollection` scrolls the focused option into view when the
 * focused key changes, including under `shouldUseVirtualFocus`. DOM focus
 * stays put. `block: "nearest"` matches React Aria `scrollIntoView`.
 *
 * happy-dom's `Element.scrollIntoView` is a no-op and layout metrics stay 0.
 * When offset and client metrics are real (a browser, or a test that installs
 * them), this sets `scrollTop` directly. Otherwise the native call covers a
 * browser that lays the list out after paint.
 */
export function scrollOptionIntoView(container: HTMLElement, element: HTMLElement): void {
  const top = offsetTopWithin(container, element);
  const height = element.offsetHeight;
  const view = container.clientHeight;
  if (height <= 0 || view <= 0) {
    element.scrollIntoView({ block: "nearest" });
    return;
  }
  const end = top + height;
  const visibleStart = container.scrollTop;
  const visibleEnd = visibleStart + view;
  if (top >= visibleStart && end <= visibleEnd) return;
  container.scrollTop = top < visibleStart ? top : end - view;
}

function offsetTopWithin(container: HTMLElement, element: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = element;
  const seen = new Set<HTMLElement>();
  while (node && node !== container && !seen.has(node)) {
    seen.add(node);
    top += node.offsetTop;
    const parent = node.offsetParent;
    if (!(parent instanceof HTMLElement) || parent === node) break;
    node = parent;
  }
  return top;
}
