<script setup lang="ts">
import { Description, Label, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <ListBox aria-label="Users" class="max-w-xs">
    <ListBox.Item id="bob" text-value="Bob">
      <Label>Bob</Label>
      <Description>bob@example.com</Description>
      <ListBox.ItemIndicator />
    </ListBox.Item>
    <ListBox.Item id="fred" text-value="Fred">
      <Label>Fred</Label>
      <Description>fred@example.com</Description>
      <ListBox.ItemIndicator />
    </ListBox.Item>
    <ListBox.Item id="ana" text-value="Ana">
      <Label>Ana</Label>
      <Description>ana@example.com</Description>
      <ListBox.ItemIndicator />
    </ListBox.Item>
  </ListBox>
</template>
