<script setup lang="ts">
import { Tag, TagGroup } from "@hero-ui-vue/vue";
import { PlanetEarthIcon, RocketIcon, ShoppingBagIcon, SquareArticleIcon } from "../gravity-icons";
</script>
<template>
  <!-- Official render maps to `as` plus data-custom. The default element stays a div. -->
  <TagGroup as="div" aria-label="Tags" data-custom="foo" selection-mode="single">
    <TagGroup.List>
      <Tag id="default-news"><SquareArticleIcon /> News</Tag>
      <Tag id="default-travel"><PlanetEarthIcon /> Travel</Tag>
      <Tag id="default-gaming"><RocketIcon /> Gaming</Tag>
      <Tag id="default-shopping"><ShoppingBagIcon /> Shopping</Tag>
    </TagGroup.List>
  </TagGroup>
</template>
