<script setup lang="ts">
import { ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <ListBox aria-label="Frameworks" selection-mode="multiple" class="max-w-xs">
    <ListBox.Item id="vue">Vue<ListBox.ItemIndicator /></ListBox.Item>
    <ListBox.Item id="react">React<ListBox.ItemIndicator /></ListBox.Item>
    <ListBox.Item id="svelte">Svelte<ListBox.ItemIndicator /></ListBox.Item>
  </ListBox>
</template>
