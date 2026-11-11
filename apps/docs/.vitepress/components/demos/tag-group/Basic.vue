<script setup lang="ts">
import { Label, Tag, TagGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <TagGroup>
    <Label>Categories</Label>
    <TagGroup.List>
      <Tag id="news">News</Tag>
      <Tag id="travel">Travel</Tag>
      <Tag id="food">Food</Tag>
    </TagGroup.List>
  </TagGroup>
</template>
