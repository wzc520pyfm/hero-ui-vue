<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, ErrorMessage, Label, Tag, TagGroup, type Key } from "@hero-ui-vue/vue";

const selected = ref(new Set<Key>());
const isInvalid = computed(() => selected.value.size === 0);
</script>
<template>
  <TagGroup v-model:selected-keys="selected" selection-mode="multiple">
    <Label>Required Categories</Label>
    <TagGroup.List>
      <Tag id="news">News</Tag>
      <Tag id="travel">Travel</Tag>
      <Tag id="gaming">Gaming</Tag>
      <Tag id="shopping">Shopping</Tag>
    </TagGroup.List>
    <Description>Select at least one category</Description>
    <ErrorMessage>
      <template v-if="isInvalid">Please select at least one category</template>
    </ErrorMessage>
  </TagGroup>
</template>
