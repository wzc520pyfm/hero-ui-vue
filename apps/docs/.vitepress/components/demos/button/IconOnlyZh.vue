<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { Ellipsis, Gear, TrashBin } from "./icons";
</script>
<template>
  <div class="flex gap-3">
    <Button is-icon-only aria-label="更多选项" variant="tertiary">
      <Ellipsis />
    </Button>
    <Button is-icon-only aria-label="设置" variant="secondary">
      <Gear />
    </Button>
    <Button is-icon-only aria-label="删除" variant="danger">
      <TrashBin />
    </Button>
  </div>
</template>
