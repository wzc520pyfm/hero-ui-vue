<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { TrashBin } from "../../icons";
</script>
<template>
  <div class="flex gap-3">
    <Button is-icon-only aria-label="More options" variant="tertiary">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <circle cx="3" cy="8" r="1.25" />
        <circle cx="8" cy="8" r="1.25" />
        <circle cx="13" cy="8" r="1.25" />
      </svg>
    </Button>
    <Button is-icon-only aria-label="Settings" variant="secondary">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <circle cx="8" cy="8" r="2.1" />
        <path d="M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.4 3.4l1 1M11.6 11.6l1 1M12.6 3.4l-1 1M4.4 11.6l-1 1" stroke-linecap="round" />
      </svg>
    </Button>
    <Button is-icon-only aria-label="Delete" variant="danger">
      <TrashBin />
    </Button>
  </div>
</template>
