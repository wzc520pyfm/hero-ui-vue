<script setup lang="ts">
import { ref } from "vue";
import { Description, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
import type { Selection } from "@hero-ui-vue/vue";

const singleSelected = ref<Selection>(new Set(["news"]));
const multipleSelected = ref<Selection>(new Set(["news", "travel"]));

function setSingle(keys: Selection) {
  singleSelected.value = keys;
}

function setMultiple(keys: Selection) {
  multipleSelected.value = keys;
}
</script>
<template>
  <div class="flex flex-col gap-8">
    <TagGroup :selected-keys="singleSelected" selection-mode="single" @selection-change="setSingle">
      <Label>Single Selection</Label>
      <TagGroup.List>
        <Tag>News</Tag>
        <Tag>Travel</Tag>
        <Tag>Gaming</Tag>
        <Tag>Shopping</Tag>
      </TagGroup.List>
      <Description>Choose one category</Description>
    </TagGroup>
    <TagGroup :selected-keys="multipleSelected" selection-mode="multiple" @selection-change="setMultiple">
      <Label>Multiple Selection</Label>
      <TagGroup.List>
        <Tag>News</Tag>
        <Tag>Travel</Tag>
        <Tag>Gaming</Tag>
        <Tag>Shopping</Tag>
      </TagGroup.List>
      <Description>Choose multiple categories</Description>
    </TagGroup>
  </div>
</template>
