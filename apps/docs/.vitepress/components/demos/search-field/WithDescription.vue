<script setup lang="ts">
import { Description, Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-4">
      <SearchField name="search">
        <Label>
          Search products
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="Search products..." />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>
          Enter keywords to search for products
        </Description>
      </SearchField>
      <SearchField name="search-users">
        <Label>
          Search users
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="Search users..." />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>
          Search by name, email, or username
        </Description>
      </SearchField>
    </div>
</template>
