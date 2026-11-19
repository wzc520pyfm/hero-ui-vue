<script setup lang="ts">
import { Description, Label, SearchField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-4">
      <SearchField is-disabled name="search" value="已禁用的搜索">
        <Label>
          搜索
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="搜索…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>
          此搜索框已禁用
        </Description>
      </SearchField>
      <SearchField is-disabled name="search-empty">
        <Label>
          搜索
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="搜索…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>
          此搜索框已禁用
        </Description>
      </SearchField>
    </div>
</template>
