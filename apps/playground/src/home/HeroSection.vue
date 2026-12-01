<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { officialLinks, siteRoutes } from "../site-routes";
import CtaLink from "./CtaLink.vue";
import HeroGlyph from "./HeroGlyph.vue";

const glyphs = [
  { name: "atom", fill: "#0485f7" },
  { name: "bot", fill: "#0485f7" },
  { name: "palette", fill: "var(--warning, #f5a524)" },
  { name: "grid", fill: "#0485f7" },
  { name: "spark", fill: "var(--warning, #f5a524)" },
  { name: "mark", fill: "#18181b" },
];

const index = ref(0);
let timer = 0;

const glyph = computed(() => glyphs[index.value] ?? glyphs[0]);

function next() {
  index.value = (index.value + 1) % glyphs.length;
}

onMounted(() => {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  if (reduce) return;
  timer = window.setInterval(next, 2200);
});

onUnmounted(() => window.clearInterval(timer));
</script>

<template>
  <section class="m-wrap m-hero" aria-labelledby="hero-heading">
    <h1 class="m-display m-enter" id="hero-heading" style="--enter-delay: 80ms">
      <span class="sr-only">Never start from scratch again.</span>
      <span class="m-display-line" aria-hidden="true">
        <span class="m-slot">
          Never start
          <button class="m-slot-tile" type="button" :aria-label="'Cycle hero icon, showing ' + glyph.name" :style="{ '--glyph': glyph.fill, '--glyph-rotation': '-8deg' }" @click="next">
            <HeroGlyph :name="glyph.name" />
          </button>
          from
        </span>
      </span>
      <span class="m-display-line" aria-hidden="true">
        <span class="m-slot">
          scratch
          <button class="m-slot-tile" type="button" tabindex="-1" aria-hidden="true" :style="{ '--glyph': glyph.fill, '--glyph-rotation': '8deg' }" @click="next">
            <HeroGlyph :name="glyph.name" />
          </button>
          again.
        </span>
      </span>
    </h1>
    <p class="m-lede m-enter" style="--enter-delay: 180ms">
      Free Vue components, premium templates, and AI agents that work inside your product.
    </p>
    <div class="m-hero-actions m-enter" style="--enter-delay: 260ms">
      <CtaLink :href="siteRoutes.components">Browse components</CtaLink>
      <CtaLink :href="officialLinks.pro" variant="secondary" external>Explore HeroUI Pro</CtaLink>
    </div>
    <a class="m-quiet-link" :href="siteRoutes.playground">Open the Vue playground</a>
  </section>
</template>
