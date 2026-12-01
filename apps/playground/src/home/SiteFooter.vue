<script setup lang="ts">
import { footerColumns, officialLinks, siteRoutes } from "../site-routes";
import Wordmark from "./Wordmark.vue";
</script>

<template>
  <footer class="m-footer">
    <div class="m-wrap">
      <a class="m-brand" :href="siteRoutes.home" aria-label="Hero UI Vue home">
        <Wordmark :height="24" />
        <span class="m-brand-vue">Vue</span>
      </a>
      <div class="m-footer-grid" style="margin-top: 1.75rem">
        <section v-for="column in footerColumns" :key="column.title">
          <h2>{{ column.title }}</h2>
          <ul>
            <li v-for="link in column.links" :key="column.title + link.label">
              <a
                :href="link.href"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noreferrer noopener' : undefined"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </section>
      </div>
      <div class="m-footer-end">
        <p>
          © {{ new Date().getFullYear() }} NextUI Inc. HeroUI, Pro, Agents, and HeroSpace are official products.
          This site is the Vue port, using official @heroui/styles and no React runtime.
        </p>
        <div class="m-badges">
          <a :href="officialLinks.trust" target="_blank" rel="noreferrer noopener">GDPR: in progress</a>
          <a :href="officialLinks.trust" target="_blank" rel="noreferrer noopener">SOC 2 Type II: in progress</a>
          <a :href="officialLinks.x" target="_blank" rel="noreferrer noopener">@hero_ui</a>
        </div>
      </div>
    </div>
  </footer>
</template>
