<script setup lang="ts">
import { computed } from "vue";
import { useData, useRoute, withBase } from "vitepress";

interface SidebarLeaf { text: string; link: string }

const { theme, lang } = useData();
const route = useRoute();

function normalize(path: string): string {
  const cleaned = path
    .replace(/\/index\.html$/, "/")
    .replace(/\.html$/, "")
    .replace(/\/+$/, "");
  return cleaned || "/";
}

function flatten(items: any[]): SidebarLeaf[] {
  const out: SidebarLeaf[] = [];
  for (const item of items ?? []) {
    if (Array.isArray(item.items) && item.items.length) out.push(...flatten(item.items));
    else if (item.link) out.push({ text: item.text, link: item.link });
  }
  return out;
}

const leaves = computed<SidebarLeaf[]>(() => {
  const sidebar = (theme.value.sidebar as any[]) || [];
  // Sidebar entries are groups (`{ text, items }`), including nested subgroups.
  // `flatten` already walks `item.items`, so pass the groups themselves.
  return flatten(sidebar);
});

const index = computed(() => {
  const current = normalize(route.path);
  // With `base: "/docs/"`, route.path carries the site base while sidebar
  // links do not — strip it for comparison.
  return leaves.value.findIndex((leaf) => current === normalize(withBase(leaf.link)));
});

const prev = computed(() => (index.value > 0 ? leaves.value[index.value - 1] : null));
const next = computed(() =>
  index.value >= 0 && index.value < leaves.value.length - 1 ? leaves.value[index.value + 1] : null,
);

const isZh = computed(() => lang.value.startsWith("zh"));
const labels = computed(() => {
  const docFooter = (theme.value as any).docFooter as
    | { prev?: string; next?: string }
    | undefined;
  return { prev: docFooter?.prev ?? "Previous", next: docFooter?.next ?? "Next" };
});
</script>

<template>
  <nav v-if="prev || next" class="doc-footer" :aria-label="isZh ? '页面导航' : 'Page navigation'">
    <a
      v-if="prev"
      class="doc-footer__link"
      :href="withBase(prev.link)"
      rel="prev"
    >
      <span class="doc-footer__label">← {{ labels.prev }}</span>
      <span class="doc-footer__title">{{ prev.text }}</span>
    </a>
    <span v-else class="doc-footer__spacer" />
    <a
      v-if="next"
      class="doc-footer__link is-next"
      :href="withBase(next.link)"
      rel="next"
    >
      <span class="doc-footer__label">{{ labels.next }} →</span>
      <span class="doc-footer__title">{{ next.text }}</span>
    </a>
    <span v-else class="doc-footer__spacer" />
  </nav>
</template>
