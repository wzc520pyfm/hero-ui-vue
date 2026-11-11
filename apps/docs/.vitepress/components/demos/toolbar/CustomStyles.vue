<script setup lang="ts">
import { Button, Toolbar } from "@hero-ui-vue/vue";
</script>

<template>
  <Toolbar aria-label="Custom toolbar" class="gap-3 rounded-lg p-2">
    <Button variant="secondary">Undo</Button>
    <Button variant="secondary">Redo</Button>
  </Toolbar>
</template>
