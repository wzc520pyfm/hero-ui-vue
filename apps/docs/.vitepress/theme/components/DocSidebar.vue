<script setup lang="ts">
import { computed } from "vue";
import { useRoute, withBase } from "vitepress";

const props = defineProps<{ items: any[]; open: boolean }>();
defineEmits<{ close: [] }>();
const route = useRoute();

function normalize(p: string) { return p.replace(/\.html$/, "").replace(/\/$/, "/"); }
const current = computed(() => normalize(route.path));

function isActive(link?: string) {
  if (!link) return false;
  const l = withBase(link);
  return normalize(l) === current.value || current.value === l.replace(/\/$/, "");
}
</script>

<template>
  <aside class="doc-sidebar" :class="{ open }">
    <div class="doc-sidebar__inner">
      <div v-for="group in items" :key="group.text" class="sidebar-group">
        <div class="sidebar-group__title">{{ group.text }}</div>
        <template v-for="item in (group.items || [])" :key="item.text">
          <div v-if="item.items" class="sidebar-subgroup">
            <div class="sidebar-subgroup__title">{{ item.text }}</div>
            <a v-for="child in item.items" :key="child.link" :href="withBase(child.link)" class="sidebar-link" :class="{ active: isActive(child.link) }" @click="$emit('close')">{{ child.text }}</a>
          </div>
          <a v-else :href="withBase(item.link)" class="sidebar-link" :class="{ active: isActive(item.link) }" @click="$emit('close')">{{ item.text }}</a>
        </template>
      </div>
    </div>
  </aside>
</template>
