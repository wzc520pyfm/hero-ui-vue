<script setup lang="ts">
import { Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
    <SearchField name="search" data-custom="foo">
      <Label>
        Search
      </Label>
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input class="w-[280px]" placeholder="Search..." />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
</template>
