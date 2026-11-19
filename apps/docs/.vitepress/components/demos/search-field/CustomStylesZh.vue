<script setup lang="ts">
import { Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
  <SearchField class="w-full max-w-64" name="docs" variant="secondary">
    <Label class="font-medium text-foreground">搜索文档</Label>
    <SearchField.Group class="rounded-xl bg-default">
      <SearchField.SearchIcon class="text-muted" />
      <SearchField.Input class="placeholder:text-muted" placeholder="组件、指南..." />
      <SearchField.ClearButton class="text-muted" />
    </SearchField.Group>
  </SearchField>
</template>
