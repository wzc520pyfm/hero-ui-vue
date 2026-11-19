<script setup lang="ts">
import { Tag, TagGroup } from "@hero-ui-vue/vue";
import { PlanetEarthIcon, RocketIcon, ShoppingBagIcon, SquareArticleIcon } from "../gravity-icons";
</script>
<template>
  <!-- 官方 render 保持默认 div，并加上 data-custom。TagGroup 没有 `as`。 -->
  <TagGroup aria-label="标签" data-custom="foo" selection-mode="single">
    <TagGroup.List>
      <Tag id="default-news"><SquareArticleIcon /> News</Tag>
      <Tag id="default-travel"><PlanetEarthIcon /> Travel</Tag>
      <Tag id="default-gaming"><RocketIcon /> Gaming</Tag>
      <Tag id="default-shopping"><ShoppingBagIcon /> Shopping</Tag>
    </TagGroup.List>
  </TagGroup>
</template>
