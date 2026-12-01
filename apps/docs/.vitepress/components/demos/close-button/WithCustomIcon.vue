<script setup lang="ts">
import { CloseButton } from "@hero-ui-vue/vue";
import { CircleXmarkIcon, XmarkIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex items-center gap-4">
    <div class="flex flex-col items-center gap-2">
      <CloseButton>
        <CircleXmarkIcon />
      </CloseButton>
      <span class="text-xs text-muted">Custom Icon</span>
    </div>
    <div class="flex flex-col items-center gap-2">
      <CloseButton>
        <XmarkIcon />
      </CloseButton>
      <span class="text-xs text-muted">Alternative Icon</span>
    </div>
  </div>
</template>
