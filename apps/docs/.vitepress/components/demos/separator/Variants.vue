<script setup lang="ts">
import { Separator } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex w-full max-w-md flex-col gap-6">
    <div>
      <p class="mb-2 text-sm">Primary</p>
      <Separator variant="primary" />
    </div>
    <div>
      <p class="mb-2 text-sm">Secondary</p>
      <Separator variant="secondary" />
    </div>
    <div>
      <p class="mb-2 text-sm">Tertiary</p>
      <Separator variant="tertiary" />
    </div>
  </div>
</template>
