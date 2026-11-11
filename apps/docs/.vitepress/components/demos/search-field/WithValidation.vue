<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, FieldError, Label, SearchField } from "@hero-ui-vue/vue";

const value = ref("");
const isInvalid = computed(() => value.value.length > 0 && value.value.length < 3);
</script>
<template>
    <div class="flex flex-col gap-4">
      <SearchField v-model="value" is-required :is-invalid="isInvalid" name="search">
        <Label>
          Search
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="Search..." />
          <SearchField.ClearButton />
        </SearchField.Group>
        <FieldError v-if="isInvalid">
          Search query must be at least 3 characters
        </FieldError>
        <Description v-else>
          Enter at least 3 characters to search
        </Description>
      </SearchField>
    </div>
</template>
