<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { relatedTiles, type RelatedStatus } from "../related-components";

const props = defineProps<{ component: string }>();

const { lang } = useData();

const locale = computed(() => (lang.value.startsWith("zh") ? "zh" : "en") as "en" | "zh");

const items = computed(() => relatedTiles(props.component, locale.value));

const statusLabel: Record<"en" | "zh", Record<RelatedStatus, string>> = {
  en: { new: "New", preview: "Preview", updated: "Updated" },
  zh: { new: "新", preview: "预览", updated: "更新" },
};

function hrefFor(href: string, external: boolean) {
  return external ? href : withBase(href);
}
</script>

<template>
  <div v-if="items.length" class="related-components not-prose">
    <a
      v-for="item in items"
      :key="item.key"
      class="related-tile"
      :href="hrefFor(item.href, item.external)"
      :rel="item.external ? 'noopener noreferrer' : undefined"
      :target="item.external ? '_blank' : undefined"
    >
      <span class="related-tile__title">
        <span class="related-tile__name">{{ item.title }}</span>
        <span v-if="item.pro" class="related-pro">PRO</span>
        <span v-if="item.status" class="related-status" :data-status="item.status">
          {{ statusLabel[locale][item.status] }}
        </span>
      </span>
      <span class="related-tile__frame">
        <span class="related-tile__stage">
          <img
            alt=""
            class="related-tile__img related-tile__img--light"
            height="594"
            :src="item.light"
            width="874"
          />
          <img
            alt=""
            class="related-tile__img related-tile__img--dark"
            height="594"
            :src="item.dark"
            width="874"
          />
        </span>
      </span>
    </a>
  </div>
</template>

<style scoped>
.related-components {
  display: grid;
  grid-template-columns: 1fr;
  column-gap: 16px;
  row-gap: 32px;
  margin: 0;
}

@media (min-width: 640px) {
  .related-components {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1024px) {
  .related-components {
    grid-template-columns: 1fr 1fr 1fr;
  }
}

.related-tile {
  display: flex;
  flex-direction: column;
  gap: 9px;
  border-radius: 18px;
  color: inherit;
  text-decoration: none;
}

.related-tile__title {
  order: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 20px;
  min-width: 0;
  width: fit-content;
  max-width: 100%;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--docs-fg);
}

.related-tile__frame {
  order: 2;
  border-radius: 18px;
  padding: 4px;
  background: var(--docs-demo);
  transition: opacity 150ms;
}

.related-tile:hover .related-tile__frame {
  opacity: 0.85;
}

@media (min-width: 640px) {
  .related-tile__title {
    order: 2;
  }

  .related-tile__frame {
    order: 1;
  }
}

.related-tile__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.related-tile__stage {
  position: relative;
  display: block;
  height: 198px;
  overflow: hidden;
  border-radius: 14px;
  background: var(--background, #fff);
}

.related-tile__img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.related-tile__img--dark {
  display: none;
}

.dark .related-tile__img--light {
  display: none;
}

.dark .related-tile__img--dark {
  display: block;
}

.related-pro {
  display: inline-flex;
  height: 18px;
  flex-shrink: 0;
  align-items: center;
  border-radius: 999px;
  background: var(--accent);
  padding: 0 6px;
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.07em;
  color: var(--accent-foreground);
}

.related-status {
  display: inline-flex;
  height: 20px;
  width: fit-content;
  flex-shrink: 0;
  align-items: center;
  border-radius: 999px;
  padding: 0 6px;
  font-size: 10px;
  line-height: 1;
}

.related-status[data-status="new"] {
  background: rgb(244 114 182 / 8%);
  font-weight: 600;
  color: rgb(244 114 182 / 90%);
}

.related-status[data-status="preview"] {
  border: 1px solid color-mix(in oklab, var(--foreground, #111) 10%, transparent);
  color: color-mix(in oklab, var(--foreground, #111) 60%, transparent);
}

.related-status[data-status="updated"] {
  background: rgb(0 0 0 / 3%);
  color: color-mix(in oklab, var(--muted, #71717a) 90%, transparent);
}

.dark .related-status[data-status="updated"] {
  background: rgb(255 255 255 / 8%);
}
</style>
