<script setup lang="ts">
import { ref } from "vue";
import { Label, Tag, TagGroup } from "@hero-ui-vue/vue";

const tags = ref(["News", "Travel", "Food", "Music"]);

function onRemove(keys: Set<string>) {
  tags.value = tags.value.filter((tag) => !keys.has(tag));
}
</script>
<template>
  <TagGroup @remove="onRemove">
    <Label>Categories</Label>
    <TagGroup.List>
      <Tag v-for="tag in tags" :key="tag" :id="tag">{{ tag }}</Tag>
    </TagGroup.List>
  </TagGroup>
</template>
