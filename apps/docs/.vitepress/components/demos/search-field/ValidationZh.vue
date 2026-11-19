<script setup lang="ts">
import { FieldError, Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-4">
      <SearchField is-invalid is-required name="search" value="ab">
        <Label>
          搜索
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="搜索…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <FieldError>
          搜索内容至少需要 3 个字符
        </FieldError>
      </SearchField>
      <SearchField is-invalid name="search-invalid">
        <Label>
          搜索
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="搜索…" value="invalid@query" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <FieldError>
          搜索内容包含无效字符
        </FieldError>
      </SearchField>
    </div>
</template>
