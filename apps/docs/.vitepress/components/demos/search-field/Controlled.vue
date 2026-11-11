<script setup lang="ts">
import { ref } from "vue";
import { Button, Description, Label, SearchField } from "@hero-ui-vue/vue";

const value = ref("");
</script>
<template>
    <div class="flex flex-col gap-4">
      <SearchField v-model="value" name="search">
        <Label>
          Search
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="Search..." />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>
          Current value: 
          {{ value || "(empty)" }}
        </Description>
      </SearchField>
      <div class="flex gap-2">
        <Button variant="tertiary" @press="() => (value = '')">
          Clear
        </Button>
        <Button variant="tertiary" @press="() => (value = 'example query')">
          Set example
        </Button>
      </div>
    </div>
</template>
