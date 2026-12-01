<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, ErrorMessage, Label, Tag, TagGroup, type Key } from "@hero-ui-vue/vue";

const selected = ref(new Set<Key>());
const isInvalid = computed(() => selected.value.size === 0);
</script>
<template>
  <TagGroup v-model:selected-keys="selected" selection-mode="multiple">
    <Label>必选分类</Label>
    <TagGroup.List>
      <Tag id="news">新闻</Tag>
      <Tag id="travel">旅游</Tag>
      <Tag id="gaming">游戏</Tag>
      <Tag id="shopping">购物</Tag>
    </TagGroup.List>
    <Description>请至少选择一个分类</Description>
    <ErrorMessage>
      <template v-if="isInvalid">请至少选择一个分类</template>
    </ErrorMessage>
  </TagGroup>
</template>
