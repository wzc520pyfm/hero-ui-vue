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
          搜索产品
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-full" placeholder="搜索产品…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <FieldError v-if="isInvalid">
          搜索内容至少需要 
          {{ MIN_LENGTH }}
           characters
        </FieldError>
        <Description v-else>
          请输入至少 
          {{ MIN_LENGTH }}
           characters to search
        </Description>
      </SearchField>
      <Button class="w-full" :is-disabled="value.length < MIN_LENGTH" :is-pending="isSubmitting" type="submit" variant="primary">
        <template v-if="isSubmitting">
          <Spinner color="current" size="sm" />
          搜索中…
        </template>
        <template v-else>搜索</template>
      </Button>
    </Form>
</template>
