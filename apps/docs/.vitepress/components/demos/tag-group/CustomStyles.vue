<script setup lang="ts">
import { Tag, TagGroup } from "@hero-ui-vue/vue";
import { PlanetEarth, Rocket, ShoppingBag, SquareArticle } from "../../icons";

const tagClass =
  "group/tag gap-1.5 rounded-full border border-neutral-300/80 bg-white/80 px-2.5 py-1 text-sm font-medium text-neutral-700 shadow-sm ring-1 ring-black/5 backdrop-blur-sm transition-colors data-[selected=true]:border-neutral-500 data-[selected=true]:bg-neutral-900 data-[selected=true]:text-neutral-50 dark:border-neutral-600/80 dark:bg-neutral-900/60 dark:text-neutral-200 dark:ring-white/10 dark:data-[selected=true]:border-neutral-400 dark:data-[selected=true]:bg-neutral-100 dark:data-[selected=true]:text-neutral-900";
const iconClass =
  "size-4 shrink-0 text-neutral-500 group-data-[selected=true]/tag:text-current dark:text-neutral-400";
</script>
<template>
  <TagGroup aria-label="Topics" selection-mode="single">
    <TagGroup.List class="gap-2">
      <Tag :class="tagClass" id="news">
        <SquareArticle :class="iconClass" />
        News
      </Tag>
      <Tag :class="tagClass" id="travel">
        <PlanetEarth :class="iconClass" />
        Travel
      </Tag>
      <Tag :class="tagClass" id="gaming">
        <Rocket :class="iconClass" />
        Gaming
      </Tag>
      <Tag :class="tagClass" id="shopping">
        <ShoppingBag :class="iconClass" />
        Shopping
      </Tag>
    </TagGroup.List>
  </TagGroup>
</template>
