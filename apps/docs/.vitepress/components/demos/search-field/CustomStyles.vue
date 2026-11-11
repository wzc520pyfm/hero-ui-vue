<script setup lang="ts">
import { Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
    <SearchField class="w-full max-w-64" name="docs" variant="secondary">
      <Label class="font-medium text-foreground">
        Search docs
      </Label>
      <SearchField.Group class="rounded-xl bg-default">
        <SearchField.SearchIcon class="text-muted" />
        <SearchField.Input class="placeholder:text-muted" placeholder="Components, guides..." />
        <SearchField.ClearButton class="text-muted" />
      </SearchField.Group>
    </SearchField>
</template>
