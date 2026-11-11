<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, Description, FieldError, Form, Label, SearchField, Spinner } from "@hero-ui-vue/vue";

const value = ref("");
const isSubmitting = ref(false);
const MIN_LENGTH = 3;
const isInvalid = computed(() => value.value.length > 0 && value.value.length < MIN_LENGTH);
const handleSubmit = (e: Event) => {
  e.preventDefault();
  if (value.value.length < MIN_LENGTH) {
    return;
  }
  isSubmitting.value = true;
  setTimeout(() => {
    console.log("Search submitted:", {
      query: value.value
    });
    value.value = "";
    isSubmitting.value = false;
  }, 1500);
};
</script>
<template>
    <Form class="flex w-[280px] flex-col gap-4" @submit="handleSubmit">
      <SearchField v-model="value" is-required :is-invalid="isInvalid" name="search">
        <Label>
          Search products
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-full" placeholder="Search products..." />
          <SearchField.ClearButton />
        </SearchField.Group>
        <FieldError v-if="isInvalid">
          Search query must be at least 
          {{ MIN_LENGTH }}
           characters
        </FieldError>
        <Description v-else>
          Enter at least 
          {{ MIN_LENGTH }}
           characters to search
        </Description>
      </SearchField>
      <Button class="w-full" :is-disabled="value.length < MIN_LENGTH" :is-pending="isSubmitting" type="submit" variant="primary">
        <template v-if="isSubmitting">
          <Spinner color="current" size="sm" />
          Searching...
        </template>
        <template v-else>Search</template>
      </Button>
    </Form>
</template>
