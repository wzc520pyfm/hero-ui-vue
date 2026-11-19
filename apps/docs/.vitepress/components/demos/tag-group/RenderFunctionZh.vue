<script setup lang="ts">
import { Tag, TagGroup } from "@hero-ui-vue/vue";
import { PlanetEarthIcon, RocketIcon, ShoppingBagIcon, SquareArticleIcon } from "../gravity-icons";
</script>
<template>
  <!-- 官方 render 对应 `as` 加上 data-custom。默认元素仍是 div。 -->
  <TagGroup as="div" aria-label="标签" data-custom="foo" selection-mode="single">
    <TagGroup.List>
      <Tag id="default-news"><SquareArticleIcon /> 资讯</Tag>
      <Tag id="default-travel"><PlanetEarthIcon /> 旅行</Tag>
      <Tag id="default-gaming"><RocketIcon /> 游戏</Tag>
      <Tag id="default-shopping"><ShoppingBagIcon /> 购物</Tag>
    </TagGroup.List>
  </TagGroup>
</template>
