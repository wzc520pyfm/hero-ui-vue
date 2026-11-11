<script setup lang="ts">
import { Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="w-[400px] space-y-4">
      <SearchField full-width name="search">
        <Label>
          Search
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search..." />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
    </div>
</template>
