<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { Ellipsis, Gear, TrashBin } from "./icons";
</script>
<template>
  <div class="flex gap-3">
    <Button is-icon-only aria-label="More options" variant="tertiary">
      <Ellipsis />
    </Button>
    <Button is-icon-only aria-label="Settings" variant="secondary">
      <Gear />
    </Button>
    <Button is-icon-only aria-label="Delete" variant="danger">
      <TrashBin />
    </Button>
  </div>
</template>
