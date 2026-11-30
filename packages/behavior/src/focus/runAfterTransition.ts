/**
 * Delays a callback until CSS transitions that are already running have
 * finished. Waits one frame first so a transition that starts on mount is
 * visible before the callback is scheduled.
 *
 * Chrome can emit both `transitionend` and `transitioncancel` for one
 * property, so the running set is tracked per element and property.
 */

type TransitionCallback = (isTransition: boolean) => void;

const transitionsByElement = new Map<EventTarget, Set<string>>();
const transitionCallbacks = new Set<TransitionCallback>();

function isTransitionEvent(event: Event): event is TransitionEvent {
  return "propertyName" in event;
}

function onTransitionStart(event: Event) {
  const eventTarget = event.target;
  if (!isTransitionEvent(event) || !eventTarget) return;

  let transitions = transitionsByElement.get(eventTarget);
  if (!transitions) {
    transitions = new Set();
    transitionsByElement.set(eventTarget, transitions);
    // `transitioncancel` does not bubble when the node is removed mid-transition.
    eventTarget.addEventListener("transitioncancel", onTransitionEnd, { once: true });
  }
  transitions.add(event.propertyName);
}

function onTransitionEnd(event: Event) {
  const eventTarget = event.target;
  if (!isTransitionEvent(event) || !eventTarget) return;

  const properties = transitionsByElement.get(eventTarget);
  if (!properties) return;

  properties.delete(event.propertyName);
  if (properties.size === 0) {
    eventTarget.removeEventListener("transitioncancel", onTransitionEnd);
    transitionsByElement.delete(eventTarget);
  }

  if (transitionsByElement.size === 0) {
    for (const callback of transitionCallbacks) {
      callback(true);
      transitionCallbacks.delete(callback);
    }
  }
}

function setupTransitionEvents() {
  document.addEventListener("transitionrun", onTransitionStart);
  document.addEventListener("transitionend", onTransitionEnd);
}

function cleanupDetachedElements() {
  for (const [eventTarget] of transitionsByElement) {
    if ("isConnected" in eventTarget && !eventTarget.isConnected) {
      transitionsByElement.delete(eventTarget);
    }
  }
}

if (typeof document !== "undefined") {
  if (document.readyState !== "loading") {
    setupTransitionEvents();
  } else {
    document.addEventListener("DOMContentLoaded", setupTransitionEvents);
  }
}

export function runAfterTransition(fn: TransitionCallback): () => void {
  const frame = window.requestAnimationFrame(() => {
    cleanupDetachedElements();
    if (transitionsByElement.size === 0) {
      fn(false);
      return;
    }
    transitionCallbacks.add(fn);
  });

  return () => {
    window.cancelAnimationFrame(frame);
    transitionCallbacks.delete(fn);
  };
}
