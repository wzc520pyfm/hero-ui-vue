<script setup lang="ts">
import { ref } from "vue";
import { Button, Description, Label, SearchField } from "@hero-ui-vue/vue";

const value = ref("");
</script>
<template>
    <div class="flex flex-col gap-4">
      <SearchField v-model="value" name="search">
        <Label>
          搜索
        </Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input class="w-[280px]" placeholder="搜索…" />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>
          当前值： 
          {{ value || "（空）" }}
        </Description>
      </SearchField>
      <div class="flex gap-2">
        <Button variant="tertiary" @press="() => (value = '')">
          Clear
        </Button>
        <Button variant="tertiary" @press="() => (value = '示例查询')">
          设置示例
        </Button>
      </div>
    </div>
</template>
