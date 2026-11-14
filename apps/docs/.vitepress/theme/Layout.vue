<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { Content, useData, useRoute, useRouter } from "vitepress";
import DocSidebar from "./components/DocSidebar.vue";
import DocHeader from "./components/DocHeader.vue";
import DocToc from "./components/DocToc.vue";
import DocFooter from "./components/DocFooter.vue";
import SearchModal from "./components/SearchModal.vue";

const { page, frontmatter, theme, site, lang } = useData();
const route = useRoute();
const router = useRouter();

const isHome = computed(() => !!frontmatter.value.home || route.path === "/" || route.path.endsWith("/docs/"));
const sidebarOpen = ref(false);
const searchOpen = ref(false);

const sidebar = computed(() => (theme.value.sidebar as any) || []);
const nav = computed(() => (theme.value.nav as any[]) || []);

function closeMobile() { sidebarOpen.value = false; }

watch(() => route.path, closeMobile);

function onKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    searchOpen.value = !searchOpen.value;
  }
  if (e.key === "Escape") searchOpen.value = false;
}

onMounted(() => window.addEventListener("keydown", onKey));
onUnmounted(() => window.removeEventListener("keydown", onKey));
</script>

<template>
  <div class="docs-shell" :class="{ 'is-home': isHome }">
    <DocHeader
      :nav="nav"
      :lang="lang"
      @toggle-sidebar="sidebarOpen = !sidebarOpen"
      @toggle-search="searchOpen = true"
    />
    <div class="docs-body">
      <DocSidebar v-if="!isHome" :items="sidebar" :open="sidebarOpen" @close="sidebarOpen = false" />
      <main class="docs-main">
        <div class="docs-content-wrap" :class="{ 'has-toc': !isHome }">
          <article class="docs-content vp-doc">
            <Content />
          </article>
          <DocToc v-if="!isHome" />
        </div>
        <DocFooter v-if="!isHome" />
      </main>
    </div>
    <slot name="layout-bottom" />
    <div v-if="sidebarOpen" class="docs-overlay" @click="sidebarOpen = false" />
    <SearchModal v-if="searchOpen" @close="searchOpen = false" />
  </div>
</template>
