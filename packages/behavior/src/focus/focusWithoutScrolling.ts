/** Move DOM focus without scrolling the target into view. */
export function focusWithoutScrolling(element: HTMLElement): void {
  element.focus({ preventScroll: true });
}
