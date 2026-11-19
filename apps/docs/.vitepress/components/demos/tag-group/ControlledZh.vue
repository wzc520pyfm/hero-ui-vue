<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
import type { Selection } from "@hero-ui-vue/vue";

const selected = ref<Selection>(new Set(["news", "travel"]));
const selectedLabel = computed(() =>
  selected.value !== "all" && selected.value.size > 0 ? Array.from(selected.value).join(", ") : "无",
);

function onSelectionChange(keys: Selection) {
  selected.value = keys;
}
</script>
<template>
  <div class="flex flex-col gap-3">
    <TagGroup :selected-keys="selected" selection-mode="multiple" @selection-change="onSelectionChange">
      <Label>分类（受控）</Label>
      <TagGroup.List>
        <Tag id="news">资讯</Tag>
        <Tag id="travel">旅行</Tag>
        <Tag id="gaming">游戏</Tag>
        <Tag id="shopping">购物</Tag>
      </TagGroup.List>
      <Description>已选：{{ selectedLabel }}</Description>
    </TagGroup>
  </div>
</template>
