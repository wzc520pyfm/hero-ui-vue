import { getInteractionModality } from "../composables/useFocusVisible";
import { focusWithoutScrolling } from "./focusWithoutScrolling";
import { runAfterTransition } from "./runAfterTransition";

/**
 * Focus an element without scrolling it into view.
 *
 * When the interaction modality is `virtual` (screen reader or virtual click),
 * wait until in-flight CSS transitions finish. VoiceOver on iOS scrolls the
 * page if focus moves while the target is transitioning in from off-screen.
 * After that wait, focus only if the element is still connected and focus has
 * not moved on to something else.
 */
export function focusSafely(element: HTMLElement): void {
  if (!element.isConnected) return;

  const ownerDocument = element.ownerDocument;
  if (getInteractionModality() === "virtual") {
    const lastFocusedElement = ownerDocument.activeElement;
    runAfterTransition(() => {
      const activeElement = ownerDocument.activeElement;
      if (
        (activeElement === lastFocusedElement || activeElement === ownerDocument.body) &&
        element.isConnected
      ) {
        focusWithoutScrolling(element);
      }
    });
    return;
  }

  focusWithoutScrolling(element);
}
