<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

/**
 * Vue stand-in for the React-only `m3-ripple` 1.1.3 package nested by the
 * official Hero UI Button example. Same overlay classes, hover wash, and
 * press animation (Web Animations on `::after`).
 *
 * Constants match that package: initial scale 0.2, padding 12, soft-edge
 * ratio 0.35, soft-edge minimum 75, duration 150ms, minimum press 225ms,
 * touch delay 150ms.
 */

const INACTIVE = 0;
const TOUCH_DELAY = 1;
const HOLDING = 2;
const WAITING_FOR_CLICK = 3;

const host = ref<HTMLElement | null>(null);
const surface = ref<HTMLElement | null>(null);
const hovered = ref(false);
const pressed = ref(false);

let state = INACTIVE;
let activePointerId: number | undefined;
let sawContextMenu = false;
let animation: Animation | undefined;
let touchTimer: ReturnType<typeof setTimeout> | undefined;
let releaseTimer: ReturnType<typeof setTimeout> | undefined;

function isTouch(event: PointerEvent) {
  return event.pointerType === "touch";
}

function accepts(event: PointerEvent) {
  const parent = host.value?.parentElement as HTMLButtonElement | null;
  if (!parent || parent.disabled || !event.isPrimary) return false;
  if (activePointerId !== undefined && activePointerId !== event.pointerId) return false;
  if (event.type === "pointerenter" || event.type === "pointerleave") return !isTouch(event);
  return isTouch(event) || event.buttons === 1;
}

function containsPoint(event: PointerEvent) {
  const node = host.value;
  if (!node) return false;
  const rect = node.getBoundingClientRect();
  return event.clientX >= rect.left && event.clientX <= rect.right
    && event.clientY >= rect.top && event.clientY <= rect.bottom;
}

function measure() {
  const rect = host.value?.getBoundingClientRect();
  const width = rect?.width ?? 0;
  const height = rect?.height ?? 0;
  const maxDim = Math.max(width, height);
  const initialSize = Math.floor(maxDim * 0.2);
  const softEdge = Math.max(0.35 * maxDim, 75);
  const hypotenuse = Math.sqrt(width ** 2 + height ** 2);
  const scale = initialSize === 0 ? 1 : (hypotenuse + 12 + softEdge) / initialSize;
  return { initialSize, scale };
}

function eventPoint(event: { pageX: number; pageY: number }) {
  const rect = host.value?.getBoundingClientRect();
  if (!rect) return { x: 0, y: 0 };
  return {
    x: event.pageX - (window.scrollX + rect.left),
    y: event.pageY - (window.scrollY + rect.top),
  };
}

function centerPoint(initialSize: number) {
  const parent = host.value?.parentElement?.getBoundingClientRect();
  if (!parent) return { x: 0, y: 0 };
  return {
    x: (parent.width - initialSize) / 2,
    y: (parent.height - initialSize) / 2,
  };
}

function startPress(event?: { pageX: number; pageY: number }) {
  const node = surface.value;
  if (!node) return;
  pressed.value = true;
  animation?.cancel();
  const { initialSize, scale } = measure();
  const end = centerPoint(initialSize);
  const start = event ? eventPoint(event) : end;
  const size = `${initialSize}px`;
  animation = node.animate(
    {
      height: [size, size],
      width: [size, size],
      transform: [
        `translate(${start.x}px, ${start.y}px) scale(1)`,
        `translate(${end.x}px, ${end.y}px) scale(${scale})`,
      ],
    },
    {
      pseudoElement: "::after",
      duration: 150,
      fill: "forwards",
    },
  );
}

function endPress() {
  activePointerId = undefined;
  state = INACTIVE;
  const current = animation;
  let elapsed = Number.POSITIVE_INFINITY;
  const time = current?.currentTime;
  if (typeof time === "number") elapsed = time;
  else if (time && typeof time === "object" && "to" in time) {
    elapsed = time.to("ms").value;
  }
  if (elapsed >= 225) {
    pressed.value = false;
    return;
  }
  const wait = 225 - elapsed;
  const timer = window.setTimeout(() => {
    if (animation === current) pressed.value = false;
    if (releaseTimer === timer) releaseTimer = undefined;
  }, wait);
  releaseTimer = timer;
}

function onEnter(event: PointerEvent) {
  if (accepts(event)) hovered.value = true;
}

function onLeave(event: PointerEvent) {
  if (!accepts(event)) return;
  hovered.value = false;
  if (state !== INACTIVE) endPress();
}

function onDown(event: PointerEvent) {
  if (!accepts(event)) return;
  activePointerId = event.pointerId;
  if (!isTouch(event)) {
    state = WAITING_FOR_CLICK;
    startPress(event);
    return;
  }
  if (sawContextMenu && !containsPoint(event)) return;
  sawContextMenu = false;
  state = TOUCH_DELAY;
  const timer = window.setTimeout(() => {
    if (state === TOUCH_DELAY) {
      state = HOLDING;
      startPress(event);
    }
    if (touchTimer === timer) touchTimer = undefined;
  }, 150);
  touchTimer = timer;
}

function onUp(event: PointerEvent) {
  if (!accepts(event)) return;
  if (state === HOLDING) {
    state = WAITING_FOR_CLICK;
    return;
  }
  if (state === TOUCH_DELAY) {
    state = WAITING_FOR_CLICK;
    startPress(event);
  }
}

function onClick(event: MouseEvent) {
  const parent = host.value?.parentElement as HTMLButtonElement | null;
  if (parent?.disabled) return;
  if (state === WAITING_FOR_CLICK) {
    endPress();
    return;
  }
  if (state === INACTIVE) {
    startPress(event);
    endPress();
  }
}

function onCancel(event: PointerEvent) {
  if (accepts(event)) endPress();
}

function onContextMenu() {
  const parent = host.value?.parentElement as HTMLButtonElement | null;
  if (parent?.disabled) return;
  sawContextMenu = true;
  endPress();
}

let detach: (() => void) | undefined;

onMounted(() => {
  const parent = host.value?.parentElement;
  if (!parent) return;
  const listen = (type: string, handler: EventListener) => {
    parent.addEventListener(type, handler, true);
  };
  listen("click", onClick as EventListener);
  listen("contextmenu", onContextMenu);
  listen("pointercancel", onCancel as EventListener);
  listen("pointerdown", onDown as EventListener);
  listen("pointerenter", onEnter as EventListener);
  listen("pointerleave", onLeave as EventListener);
  listen("pointerup", onUp as EventListener);
  detach = () => {
    parent.removeEventListener("click", onClick as EventListener, true);
    parent.removeEventListener("contextmenu", onContextMenu, true);
    parent.removeEventListener("pointercancel", onCancel as EventListener, true);
    parent.removeEventListener("pointerdown", onDown as EventListener, true);
    parent.removeEventListener("pointerenter", onEnter as EventListener, true);
    parent.removeEventListener("pointerleave", onLeave as EventListener, true);
    parent.removeEventListener("pointerup", onUp as EventListener, true);
  };
});

onUnmounted(() => {
  detach?.();
  if (touchTimer !== undefined) window.clearTimeout(touchTimer);
  if (releaseTimer !== undefined) window.clearTimeout(releaseTimer);
  animation?.cancel();
});
</script>

<template>
  <div ref="host" class="salty-ripple" aria-hidden="true">
    <div
      ref="surface"
      class="salty-ripple-surface"
      :class="{ '--hover': hovered, '--press': pressed }"
    />
  </div>
</template>

<style>
/* Copied from m3-ripple@1.1.3/ripple.css (MIT). */
.salty-ripple {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  margin: auto;
  pointer-events: none;
  overflow: hidden;
  border-radius: inherit;
}

.salty-ripple[aria-disabled="true"] {
  display: none;
}

@media (forced-colors: active) {
  .salty-ripple {
    display: none;
  }
}

.salty-ripple .salty-ripple-surface {
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
}

.salty-ripple .salty-ripple-surface::before,
.salty-ripple .salty-ripple-surface::after {
  content: "";
  opacity: 0;
  position: absolute;
}

.salty-ripple .salty-ripple-surface::before {
  width: 100%;
  height: 100%;
  background-color: var(--ripple-color, currentColor);
  inset: 0;
  transition:
    opacity var(--ripple-duration, 150ms),
    background-color var(--ripple-duration, 150ms);
}

.salty-ripple .salty-ripple-surface::after {
  inset: 0;
  background: radial-gradient(
    closest-side,
    var(--ripple-color, currentColor) max(100% - 70px, 65%),
    transparent 100%
  );
  transform-origin: center center;
  transition: opacity 375ms;
}

.salty-ripple .salty-ripple-surface.--hover::before {
  background-color: var(--ripple-color, currentColor);
  opacity: var(--ripple-hover-opacity, 0.08);
}

.salty-ripple .salty-ripple-surface.--press::after {
  opacity: var(--ripple-pressed-opacity, 0.12);
  transition-duration: 75ms;
}
</style>
