<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useData, useRoute, withBase } from "vitepress";
import HeroLogo from "./HeroLogo.vue";
import VersionMenu from "./VersionMenu.vue";
import FrameworkNote from "./FrameworkNote.vue";
import AppearancePill from "./AppearancePill.vue";
import GitHubLink from "./GitHubLink.vue";
import { sidebarIcon, sidebarStatus } from "../chrome/sidebar-meta";
import { chromeCopy } from "../chrome/chrome-copy";

const props = defineProps<{ items: any[]; open: boolean; homeHref: string }>();
defineEmits<{ close: [] }>();
const route = useRoute();
const { lang } = useData();
const isZh = computed(() => route.path.includes("/zh/") || lang.value.startsWith("zh"));
const copy = computed(() => chromeCopy(isZh.value));
const altLocale = computed(() => {
  const bare = route.path.replace(/^\/docs(?=\/)/, "") || "/";
  if (bare.startsWith("/zh/")) return { label: "EN", href: withBase(bare.replace(/^\/zh\//, "/")) };
  return { label: "中文", href: withBase(`/zh${bare}`) };
});
const localeLabel = computed(() => (isZh.value ? "ZH" : "EN"));

function normalize(p: string) {
  return p.replace(/\.html$/, "").replace(/\/$/, "/");
}
const current = computed(() => normalize(route.path));

function isActive(link?: string) {
  if (!link) return false;
  const l = withBase(link);
  return normalize(l) === current.value || current.value === l.replace(/\/$/, "");
}

onMounted(() => {
  const viewport = document.querySelector("[data-docs-sidebar-viewport]");
  const link = viewport?.querySelector("a.sidebar-link.active");
  if (!viewport || !(link instanceof HTMLElement)) return;
  const box = viewport.getBoundingClientRect();
  const rect = link.getBoundingClientRect();
  if (rect.top >= box.top && rect.bottom <= box.bottom) return;
  viewport.scrollTop += rect.top - box.top - (box.height - rect.height) / 2;
});
</script>

<template>
  <aside class="doc-sidebar" :class="{ open }">
    <button class="docs-pill doc-sidebar__close" type="button" :aria-label="copy.closeMenu" @click="$emit('close')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="doc-sidebar__brand">
      <a class="doc-sidebar__logo" :href="homeHref" target="_self" aria-label="HeroUI home">
        <HeroLogo :height="22" />
      </a>
      <VersionMenu :is-zh="isZh" />
    </div>
    <FrameworkNote :is-zh="isZh" />
    <div class="doc-sidebar__viewport" data-docs-sidebar-viewport="">
      <div class="doc-sidebar__inner">
        <div v-for="group in items" :key="group.text" class="sidebar-group">
          <div class="sidebar-group__title">{{ group.text }}</div>
          <template v-for="item in group.items || []" :key="item.text">
            <div v-if="item.items" class="sidebar-subgroup">
              <div class="sidebar-subgroup__title">{{ item.text }}</div>
              <a
                v-for="child in item.items"
                :key="child.link"
                :href="withBase(child.link)"
                class="sidebar-link"
                :class="{ active: isActive(child.link) }"
                :data-active="isActive(child.link) ? 'true' : undefined"
                @click="$emit('close')"
              >
                <svg v-if="sidebarIcon(child.link)" class="sidebar-icon" viewBox="0 0 16 16" aria-hidden="true">
                  <path v-for="(d, index) in sidebarIcon(child.link)" :key="index" :d="d" fill="currentColor" />
                </svg>
                <span>{{ child.text }}</span>
                <span v-if="sidebarStatus(child.link)" class="sidebar-status">{{ copy.status[sidebarStatus(child.link)!] }}</span>
              </a>
            </div>
            <a
              v-else
              :href="withBase(item.link)"
              class="sidebar-link"
              :class="{ active: isActive(item.link) }"
              :data-active="isActive(item.link) ? 'true' : undefined"
              @click="$emit('close')"
            >
              <svg v-if="sidebarIcon(item.link)" class="sidebar-icon" viewBox="0 0 16 16" aria-hidden="true">
                <path v-for="(d, index) in sidebarIcon(item.link)" :key="index" :d="d" fill="currentColor" />
              </svg>
              <span>{{ item.text }}</span>
              <span v-if="sidebarStatus(item.link)" class="sidebar-status">{{ copy.status[sidebarStatus(item.link)!] }}</span>
            </a>
          </template>
        </div>
      </div>
    </div>
    <div class="doc-sidebar__footer">
      <GitHubLink />
      <a class="docs-pill docs-pill--label" :href="altLocale.href" :aria-label="altLocale.label">{{ localeLabel }}</a>
      <AppearancePill :is-zh="isZh" />
    </div>
  </aside>
</template>
