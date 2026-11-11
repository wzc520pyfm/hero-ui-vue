<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ButtonGroup v-for="size in ['sm', 'md', 'lg'] as const" :key="size" :size="size">
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  </div>
</template>
