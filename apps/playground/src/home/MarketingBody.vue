<script setup lang="ts">
import { siteRoutes } from "../site-routes";
import AiDiagram from "./AiDiagram.vue";
import CtaLink from "./CtaLink.vue";
import OpenSourceSection from "./OpenSourceSection.vue";
import ProductsSection from "./ProductsSection.vue";
</script>

<template>
  <ProductsSection />
  <OpenSourceSection />

  <section id="ai" class="m-wrap m-section" aria-labelledby="ai-heading">
    <div class="m-ai-head">
      <p class="m-kicker">AI tooling</p>
      <h2 class="m-statement" id="ai-heading"><span>Supercharge your</span> <span>AI workflow.</span></h2>
      <p class="m-section-copy">Build faster with Skills and MCPs for this Vue port. Give your agents the components and official styles.</p>
    </div>
    <AiDiagram />
    <div class="m-hero-actions m-ai-actions">
      <CtaLink :href="siteRoutes.vueMcp">Connect MCP</CtaLink>
      <CtaLink :href="siteRoutes.vueSkills" variant="tertiary">Install skills</CtaLink>
    </div>
  </section>

  <section class="m-wrap m-section" aria-labelledby="close-heading">
    <div class="m-close">
      <h2 class="m-statement" id="close-heading">Ready for you <span>and your agents.</span></h2>
      <div class="m-close-actions">
        <CtaLink :href="siteRoutes.components">Browse components</CtaLink>
        <CtaLink :href="siteRoutes.playground" variant="secondary">Open playground</CtaLink>
      </div>
    </div>
  </section>
</template>
