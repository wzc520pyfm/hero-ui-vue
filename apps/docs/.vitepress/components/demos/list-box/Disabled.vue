<script setup lang="ts">
import { ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <ListBox aria-label="Planets" :disabled-keys="['mars']" class="max-w-xs">
    <ListBox.Item id="earth">Earth<ListBox.ItemIndicator /></ListBox.Item>
    <ListBox.Item id="mars">Mars<ListBox.ItemIndicator /></ListBox.Item>
    <ListBox.Item id="venus">Venus<ListBox.ItemIndicator /></ListBox.Item>
  </ListBox>
</template>
