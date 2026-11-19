<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, ErrorMessage, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
import type { Selection } from "@hero-ui-vue/vue";

const selected = ref<Selection>(new Set());
const selectedList = computed(() => (selected.value === "all" ? [] : Array.from(selected.value)));
const isInvalid = computed(() => selected.value !== "all" && selectedList.value.length === 0);

function onSelectionChange(keys: Selection) {
  selected.value = keys;
}
</script>
<template>
  <TagGroup :selected-keys="selected" selection-mode="multiple" @selection-change="onSelectionChange">
    <Label>设施</Label>
    <TagGroup.List>
      <Tag id="laundry">洗衣</Tag>
      <Tag id="fitness">健身中心</Tag>
      <Tag id="parking">停车</Tag>
      <Tag id="pool">游泳池</Tag>
      <Tag id="breakfast">早餐</Tag>
    </TagGroup.List>
    <Description>
      {{ isInvalid ? "请至少选择一个分类" : "已选：" + selectedList.join(", ") }}
    </Description>
    <ErrorMessage>
      <template v-if="isInvalid">请至少选择一个分类</template>
    </ErrorMessage>
  </TagGroup>
</template>
