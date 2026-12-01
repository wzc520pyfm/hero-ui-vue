<script setup lang="ts">
import { ref } from "vue";
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Strikethrough, Underline } from "./icons";

const selectedKeys = ref(new Set<string>(["bold"]));
</script>
<template>
  <div class="flex flex-col gap-4">
    <ToggleButtonGroup v-model:selected-keys="selectedKeys" selection-mode="multiple">
      <ToggleButton is-icon-only aria-label="Bold" id="bold">
        <Bold />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="Italic" id="italic">
        <ToggleButtonGroup.Separator />
        <Italic />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="Underline" id="underline">
        <ToggleButtonGroup.Separator />
        <Underline />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="Strikethrough" id="strikethrough">
        <ToggleButtonGroup.Separator />
        <Strikethrough />
      </ToggleButton>
    </ToggleButtonGroup>
    <p class="text-sm text-muted">
      Selected: <span class="font-medium">{{ selectedKeys.size > 0 ? [...selectedKeys].join(", ") : "None" }}</span>
    </p>
  </div>
</template>
