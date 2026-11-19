<script setup lang="ts">
import { Description, Label, SearchField, Surface } from "@hero-ui-vue/vue";
</script>
<template>
    <Surface class="flex w-full max-w-sm flex-col gap-4 rounded-3xl p-6">
      <SearchField name="search" variant="secondary">
        <Label>
          搜索
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-full" placeholder="搜索…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>
          输入关键词进行搜索
        </Description>
      </SearchField>
      <SearchField name="search-2" variant="secondary">
        <Label>
          高级搜索
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-full" placeholder="高级搜索…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>
          使用筛选条件细化搜索
        </Description>
      </SearchField>
    </Surface>
</template>
