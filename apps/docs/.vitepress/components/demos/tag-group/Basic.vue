<script setup lang="ts">
import { Tag, TagGroup } from "@hero-ui-vue/vue";
import { PlanetEarthIcon, RocketIcon, ShoppingBagIcon, SquareArticleIcon } from "../gravity-icons";
</script>
<template>
  <TagGroup aria-label="Tags" selection-mode="single">
    <TagGroup.List>
      <Tag id="default-news"><SquareArticleIcon /> News</Tag>
      <Tag id="default-travel"><PlanetEarthIcon /> Travel</Tag>
      <Tag id="default-gaming"><RocketIcon /> Gaming</Tag>
      <Tag id="default-shopping"><ShoppingBagIcon /> Shopping</Tag>
    </TagGroup.List>
  </TagGroup>
</template>
