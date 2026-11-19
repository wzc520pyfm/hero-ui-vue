<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, ErrorMessage, Label, Tag, TagGroup, type Key } from "@hero-ui-vue/vue";

const selected = ref(new Set<Key>());
const isInvalid = computed(() => selected.value.size === 0);
</script>
<template>
  <TagGroup
    v-model:selected-keys="selected"
    class="w-full max-w-xs gap-1.5"
    selection-mode="multiple"
  >
    <Label>主题</Label>
    <TagGroup.List>
      <Tag id="api">API</Tag>
      <Tag id="design">设计</Tag>
      <Tag id="docs">文档</Tag>
    </TagGroup.List>
    <Description>请至少选择一个主题</Description>
    <ErrorMessage class="font-medium text-danger">
      <template v-if="isInvalid">请至少选择一个主题</template>
    </ErrorMessage>
  </TagGroup>
</template>
