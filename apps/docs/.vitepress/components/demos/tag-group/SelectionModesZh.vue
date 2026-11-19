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
      <Label>单选</Label>
      <TagGroup.List>
        <Tag>资讯</Tag>
        <Tag>旅行</Tag>
        <Tag>游戏</Tag>
        <Tag>购物</Tag>
      </TagGroup.List>
      <Description>选择一个分类</Description>
    </TagGroup>
    <TagGroup :selected-keys="multipleSelected" selection-mode="multiple" @selection-change="setMultiple">
      <Label>多选</Label>
      <TagGroup.List>
        <Tag>资讯</Tag>
        <Tag>旅行</Tag>
        <Tag>游戏</Tag>
        <Tag>购物</Tag>
      </TagGroup.List>
      <Description>选择多个分类</Description>
    </TagGroup>
  </div>
</template>
