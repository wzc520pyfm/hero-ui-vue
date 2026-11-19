<script setup lang="ts">
import { professionsZh } from "./professions";
import ProfessionsPickerView from "./ProfessionsPickerView.vue";
</script>
<template>
  <ProfessionsPickerView
    :professions="professionsZh"
    trigger="选择职业"
    dialog-label="选择职业"
    search-label="搜索职业"
    search-placeholder="搜索"
    empty="未找到职业。"
    list-label="职业"
    selected-label="已选择："
  />
</template>
