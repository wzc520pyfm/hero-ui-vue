<script setup lang="ts">
import { Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
    <SearchField name="search" data-custom="foo">
      <Label>
        搜索
      </Label>
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input class="w-[280px]" placeholder="搜索…" />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
</template>
