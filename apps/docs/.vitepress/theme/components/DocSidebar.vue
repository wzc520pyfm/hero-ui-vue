<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRoute, withBase } from "vitepress";
import HeroLogo from "./HeroLogo.vue";

const props = defineProps<{ items: any[]; open: boolean; homeHref: string }>();
defineEmits<{ close: [] }>();
const route = useRoute();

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
    <a class="doc-sidebar__logo" :href="homeHref" aria-label="HeroUI home">
      <HeroLogo :height="22" />
    </a>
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
              >{{ child.text }}</a>
            </div>
            <a
              v-else
              :href="withBase(item.link)"
              class="sidebar-link"
              :class="{ active: isActive(item.link) }"
              :data-active="isActive(item.link) ? 'true' : undefined"
              @click="$emit('close')"
            >{{ item.text }}</a>
          </template>
        </div>
      </div>
    </div>
  </aside>
</template>
