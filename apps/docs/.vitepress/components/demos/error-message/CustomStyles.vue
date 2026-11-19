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
    <Label>Topics</Label>
    <TagGroup.List>
      <Tag id="api">API</Tag>
      <Tag id="design">Design</Tag>
      <Tag id="docs">Docs</Tag>
    </TagGroup.List>
    <Description>Pick at least one topic</Description>
    <ErrorMessage class="font-medium text-danger">
      <template v-if="isInvalid">Choose at least one topic</template>
    </ErrorMessage>
  </TagGroup>
</template>
