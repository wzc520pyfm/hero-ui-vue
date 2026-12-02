<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import HeroGlyph from "./HeroGlyph.vue";

const props = withDefaults(
  defineProps<{
    before: string;
    after: string;
    tiles: { name: string; fill: string }[];
    delay?: number;
    offset?: number;
    interval?: number;
    rotation?: number;
  }>(),
  { delay: 900, offset: 0, interval: 3200, rotation: -8 },
);

const index = ref(0);
let wait = 0;
let timer = 0;

function next() {
  index.value += 1;
}

onMounted(() => {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  if (reduce) return;
  wait = window.setTimeout(() => {
    timer = window.setInterval(next, props.interval);
  }, props.delay + props.offset);
});

onUnmounted(() => {
  window.clearTimeout(wait);
  window.clearInterval(timer);
});
</script>

<template>
  <span class="hero-slot-line" aria-hidden="true" :style="{ '--glyph-rotation': `${rotation}deg`, '--slot-delay': `${delay}ms` }">
    <span class="hero-slot__before">{{ before }}</span>
    <span class="hero-slot">
      {{ " " }}
      <button class="hero-slot__tile" type="button" tabindex="-1" @click="next">
        <span
          v-for="(tile, tileIndex) in tiles"
          :key="tile.name"
          class="hero-slot__layer"
          :data-active="tileIndex === index % tiles.length"
        >
          <HeroGlyph :name="tile.name" :fill="tile.fill" />
        </span>
      </button>
    </span>
    <span class="hero-slot__after">{{ after }}</span>
  </span>
</template>
