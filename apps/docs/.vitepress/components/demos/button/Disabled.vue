<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap gap-3">
    <Button is-disabled>Primary</Button>
    <Button is-disabled variant="secondary">Secondary</Button>
    <Button is-disabled variant="tertiary">Tertiary</Button>
    <Button is-disabled variant="outline">Outline</Button>
    <Button is-disabled variant="ghost">Ghost</Button>
    <Button is-disabled variant="danger">Danger</Button>
  </div>
</template>
