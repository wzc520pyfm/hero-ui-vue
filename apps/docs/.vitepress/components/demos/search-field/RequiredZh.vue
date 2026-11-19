<script setup lang="ts">
import { Description, Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-4">
      <SearchField is-required name="search">
        <Label>
          搜索
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="搜索…" />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
      <SearchField is-required name="search-query">
        <Label>
          搜索内容
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="输入搜索内容…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>
          至少需要 3 个字符
        </Description>
      </SearchField>
    </div>
</template>
