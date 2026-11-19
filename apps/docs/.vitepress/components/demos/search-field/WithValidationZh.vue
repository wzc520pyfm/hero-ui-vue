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
          搜索
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="搜索…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <FieldError v-if="isInvalid">
          搜索内容至少需要 3 个字符
        </FieldError>
        <Description v-else>
          请输入至少 3 个字符后再搜索
        </Description>
      </SearchField>
    </div>
</template>
