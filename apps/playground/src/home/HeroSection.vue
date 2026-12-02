<script setup lang="ts">
import { siteRoutes } from "../site-routes";
import CtaLink from "./CtaLink.vue";
import HeroSlot from "./HeroSlot.vue";

const lineOne = [
  { name: "vue", fill: "#42b883" },
  { name: "atom", fill: "#0485f7" },
  { name: "bot", fill: "#0485f7" },
  { name: "palette", fill: "var(--warning)" },
  { name: "grid", fill: "#0485f7" },
  { name: "rocket", fill: "var(--warning)" },
  { name: "mark", fill: "#18181b" },
  { name: "pen", fill: "var(--warning)" },
];

const lineTwo = [
  { name: "phone", fill: "#7828c8" },
  { name: "sparkles", fill: "#7828c8" },
  { name: "brush", fill: "var(--success)" },
  { name: "calendar", fill: "var(--success)" },
  { name: "chat", fill: "#7828c8" },
  { name: "toggle", fill: "var(--success)" },
  { name: "chatSpark", fill: "#7828c8" },
  { name: "sliders", fill: "var(--success)" },
];
</script>

<template>
  <section class="m-wrap m-hero" aria-labelledby="hero-heading">
    <h1 class="m-display" id="hero-heading">
      <span class="sr-only">Never start from scratch again.</span>
      <span class="m-display-line m-enter" aria-hidden="true" style="--enter-delay: 100ms">
        <HeroSlot before="Never start" after="from" :delay="1200" :rotation="-8" :tiles="lineOne" />
      </span>
      <span class="m-display-line m-enter" aria-hidden="true" style="--enter-delay: 200ms">
        <HeroSlot before="scratch" after="again." :delay="1250" :offset="1600" :rotation="8" :tiles="lineTwo" />
      </span>
    </h1>
    <p class="m-lede m-enter" style="--enter-delay: 400ms">
      Free Vue components on official Hero UI styles. One look for the web, with a playground for the whole library.
    </p>
    <div class="m-hero-actions m-enter" style="--enter-delay: 500ms">
      <CtaLink :href="siteRoutes.components">Browse components</CtaLink>
      <CtaLink :href="siteRoutes.playground" variant="secondary">Open playground</CtaLink>
    </div>
  </section>
</template>
