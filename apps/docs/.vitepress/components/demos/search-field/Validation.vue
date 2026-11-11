<script setup lang="ts">
import { FieldError, Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-4">
      <SearchField is-invalid is-required name="search" value="ab">
        <Label>
          Search
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="Search..." />
          <SearchField.ClearButton />
        </SearchField.Group>
        <FieldError>
          Search query must be at least 3 characters
        </FieldError>
      </SearchField>
      <SearchField is-invalid name="search-invalid">
        <Label>
          Search
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="Search..." value="invalid@query" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <FieldError>
          Invalid characters in search query
        </FieldError>
      </SearchField>
    </div>
</template>
