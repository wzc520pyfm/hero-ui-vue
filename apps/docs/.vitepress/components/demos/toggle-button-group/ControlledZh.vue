<script setup lang="ts">
import { ref } from "vue";
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Strikethrough, Underline } from "./icons";

const selectedKeys = ref(new Set<string>(["bold"]));
</script>
<template>
  <div class="flex flex-col gap-4">
    <ToggleButtonGroup v-model:selected-keys="selectedKeys" selection-mode="multiple">
      <ToggleButton is-icon-only aria-label="粗体" id="bold">
        <Bold />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="斜体" id="italic">
        <ToggleButtonGroup.Separator />
        <Italic />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="下划线" id="underline">
        <ToggleButtonGroup.Separator />
        <Underline />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="删除线" id="strikethrough">
        <ToggleButtonGroup.Separator />
        <Strikethrough />
      </ToggleButton>
    </ToggleButtonGroup>
    <p class="text-sm text-muted">
      已选：<span class="font-medium">{{ selectedKeys.size > 0 ? [...selectedKeys].join(", ") : "无" }}</span>
    </p>
  </div>
</template>
