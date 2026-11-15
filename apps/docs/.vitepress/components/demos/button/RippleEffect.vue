<script setup lang="ts">
import { onUnmounted, ref } from "vue";
import { Button } from "@hero-ui-vue/vue";

/**
 * Official React demo composes `m3-ripple` inside `Button`. That package is
 * React-specific, so this demo implements the same ink ripple in Vue: every
 * press spawns an expanding circle at the press point inside the button.
 */
interface Ripple {
  id: number;
  x: number;
  y: number;
  diameter: number;
}

const host = ref<{ $el?: HTMLElement } | null>(null);
const ripples = ref<Ripple[]>([]);
let nextId = 0;
const rippleTimers = new Set<ReturnType<typeof setTimeout>>();

function spawnRipple(event: {
  x?: number;
  y?: number;
  pointerType?: string;
  currentTarget?: EventTarget | null;
}) {
  const dom = (host.value?.$el ?? event.currentTarget) as HTMLElement | null;
  if (!dom) return;
  const rect = dom.getBoundingClientRect();
  // Keyboard activation reports x/y as 0 (not "missing"), which would place
  // the origin at -rect.left/-rect.top. Only pointer and touch use coordinates.
  const fromPointer = event.pointerType !== "keyboard"
    && Number.isFinite(event.x)
    && Number.isFinite(event.y);
  const x = fromPointer ? (event.x as number) - rect.left : rect.width / 2;
  const y = fromPointer ? (event.y as number) - rect.top : rect.height / 2;
  const diameter = Math.max(rect.width, rect.height) * 2.2;
  const id = nextId++;
  ripples.value = [...ripples.value, { id, x, y, diameter }];
  const timer = window.setTimeout(() => {
    rippleTimers.delete(timer);
    ripples.value = ripples.value.filter((ripple) => ripple.id !== id);
  }, 650);
  rippleTimers.add(timer);
}

onUnmounted(() => {
  for (const timer of rippleTimers) window.clearTimeout(timer);
  rippleTimers.clear();
});
</script>

<template>
  <div class="flex flex-col gap-3 items-center">
    <Button
      ref="host"
      variant="secondary"
      class="hero-ripple-host"
      @press="spawnRipple"
    >
      <span
        v-for="ripple in ripples"
        :key="ripple.id"
        class="hero-ripple"
        :style="{
          left: `${ripple.x - ripple.diameter / 2}px`,
          top: `${ripple.y - ripple.diameter / 2}px`,
          width: `${ripple.diameter}px`,
          height: `${ripple.diameter}px`,
        }"
        aria-hidden="true"
      />
      Click me
    </Button>
    <p class="text-sm opacity-70 max-w-sm text-center">
      Press (or keyboard-activate) the button — the ripple ink expands from the press point, like the
      official <code>m3-ripple</code> demo, but implemented in Vue with no React runtime.
    </p>
  </div>
</template>

<style scoped>
.hero-ripple-host {
  position: relative;
  overflow: hidden;
}
.hero-ripple {
  position: absolute;
  border-radius: 9999px;
  pointer-events: none;
  background: currentColor;
  opacity: 0.18;
  transform: scale(0);
  animation: hero-ripple 0.65s ease-out forwards;
}
@keyframes hero-ripple {
  60% {
    opacity: 0.14;
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
}
</style>
