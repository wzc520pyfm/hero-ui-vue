<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vitepress";
import { chromeCopy } from "../chrome/chrome-copy";
import { componentResources } from "../chrome/component-resources";

const props = defineProps<{ isZh: boolean; variant: "chips" | "list" }>();
const route = useRoute();
const copy = computed(() => chromeCopy(props.isZh));

const slug = computed(() => {
  const bare = route.path.replace(/^\/docs(?=\/)/, "").replace(/^\/zh(?=\/)/, "").replace(/\/$/, "");
  const parts = bare.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "";
});

const links = computed(() => componentResources[slug.value]);

const items = computed(() => {
  const value = links.value;
  if (!value) return [];
  return [
    value.figma ? { href: value.figma, label: "Figma", title: "Figma" } : null,
    value.storybook
      ? { href: value.storybook, label: "Storybook", title: copy.value.storybookTitle }
      : null,
    value.reactAria ? { href: value.reactAria, label: "React Aria", title: "React Aria" } : null,
    value.source ? { href: value.source, label: copy.value.source, title: copy.value.source } : null,
    value.styles ? { href: value.styles, label: copy.value.stylesSource, title: copy.value.stylesSource } : null,
  ].filter((item): item is { href: string; label: string; title: string } => !!item);
});
</script>

<template>
  <div v-if="items.length && variant === 'chips'" class="doc-resource-chips">
    <a
      v-for="item in items"
      :key="item.href"
      class="docs-pill docs-pill--label doc-resource-chip"
      :href="item.href"
      :title="item.title"
      target="_blank"
      rel="noreferrer"
    >{{ item.label }}</a>
  </div>
  <div v-else-if="items.length" class="doc-resource-list" data-toc-resources="">
    <p class="doc-toc__title">{{ copy.resources }}</p>
    <a
      v-for="item in items"
      :key="item.href"
      class="doc-toc__link"
      :href="item.href"
      :title="item.title"
      target="_blank"
      rel="noreferrer"
    >{{ item.label }}</a>
  </div>
</template>
