<script setup lang="ts">
import { Label, Tag, TagGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <TagGroup>
    <Label>Categories</Label>
    <TagGroup.List>
      <Tag id="news">资讯</Tag>
      <Tag id="travel">旅行</Tag>
      <Tag id="food">Food</Tag>
    </TagGroup.List>
  </TagGroup>
</template>
