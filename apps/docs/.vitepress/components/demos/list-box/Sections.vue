<script setup lang="ts">
import { Header, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <ListBox aria-label="Fruits" class="max-w-xs">
    <ListBox.Section>
      <Header>Citrus</Header>
      <ListBox.Item id="orange">Orange<ListBox.ItemIndicator /></ListBox.Item>
      <ListBox.Item id="lemon">Lemon<ListBox.ItemIndicator /></ListBox.Item>
    </ListBox.Section>
    <ListBox.Section>
      <Header>Berries</Header>
      <ListBox.Item id="strawberry">Strawberry<ListBox.ItemIndicator /></ListBox.Item>
      <ListBox.Item id="blueberry">Blueberry<ListBox.ItemIndicator /></ListBox.Item>
    </ListBox.Section>
  </ListBox>
</template>
