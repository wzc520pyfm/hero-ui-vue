<script setup lang="ts">
import HeroSection from "./HeroSection.vue";
import MarketingBody from "./MarketingBody.vue";
import SiteFooter from "./SiteFooter.vue";
import SiteHeader from "./SiteHeader.vue";
</script>

<template>
  <div class="m-root">
    <a class="m-skip" href="#main-content">Skip to content</a>
    <SiteHeader />
    <main id="main-content" tabindex="-1">
      <HeroSection />
      <MarketingBody />
    </main>
    <SiteFooter />
  </div>
</template>
