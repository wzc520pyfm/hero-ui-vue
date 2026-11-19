<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
import type { Selection } from "@hero-ui-vue/vue";

const selected = ref<Selection>(new Set(["news", "travel"]));
const selectedLabel = computed(() =>
  selected.value !== "all" && selected.value.size > 0 ? Array.from(selected.value).join(", ") : "None",
);

function onSelectionChange(keys: Selection) {
  selected.value = keys;
}
</script>
<template>
  <div class="flex flex-col gap-3">
    <TagGroup :selected-keys="selected" selection-mode="multiple" @selection-change="onSelectionChange">
      <Label>Categories (controlled)</Label>
      <TagGroup.List>
        <Tag id="news">News</Tag>
        <Tag id="travel">Travel</Tag>
        <Tag id="gaming">Gaming</Tag>
        <Tag id="shopping">Shopping</Tag>
      </TagGroup.List>
      <Description>Selected: {{ selectedLabel }}</Description>
    </TagGroup>
  </div>
</template>
