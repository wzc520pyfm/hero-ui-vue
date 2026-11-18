<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { Content, useData, useRoute } from "vitepress";
import DocSidebar from "./components/DocSidebar.vue";
import DocHeader from "./components/DocHeader.vue";
import DocToc from "./components/DocToc.vue";
import DocFooter from "./components/DocFooter.vue";
import DocPageNav from "./components/DocPageNav.vue";
import SearchModal from "./components/SearchModal.vue";
import PageActions from "./components/PageActions.vue";
import ResourceLinks from "./components/ResourceLinks.vue";
import { withBase } from "vitepress";

const { page, frontmatter, theme, lang } = useData();
const route = useRoute();

const isHome = computed(
  () => !!frontmatter.value.home || route.path === "/" || route.path === "/docs" || route.path.endsWith("/docs/"),
);
const showPageHead = computed(() => !isHome.value && Boolean(frontmatter.value.description));
const sidebarOpen = ref(false);
const searchOpen = ref(false);

const sidebar = computed(() => (theme.value.sidebar as any) || []);
const isZh = computed(() => route.path.includes("/zh/") || lang.value.startsWith("zh"));
const homeHref = computed(() => withBase(isZh.value ? "/zh/vue/" : "/vue/"));

function closeMobile() {
  sidebarOpen.value = false;
}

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
    <DocHeader variant="mobile" :lang="lang" @toggle-sidebar="sidebarOpen = !sidebarOpen" @toggle-search="searchOpen = true" />
    <div class="docs-body">
      <DocSidebar
        v-if="!isHome"
        :items="sidebar"
        :open="sidebarOpen"
        :home-href="homeHref"
        @close="sidebarOpen = false"
      />
      <main class="docs-main">
        <DocHeader
          v-if="!isHome"
          variant="actions"
          :lang="lang"
          @toggle-search="searchOpen = true"
        />
        <div class="docs-content-wrap" :class="{ 'has-toc': !isHome }">
          <article class="docs-content vp-doc">
            <header v-if="showPageHead" class="doc-page-head">
              <div class="doc-page-head__text">
                <h1>{{ page.title }}</h1>
                <p class="doc-page-desc">{{ frontmatter.description }}</p>
                <ResourceLinks variant="chips" :is-zh="isZh" />
              </div>
              <div class="doc-page-tools">
                <PageActions />
                <DocPageNav />
              </div>
            </header>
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
