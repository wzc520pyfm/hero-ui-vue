<script setup lang="ts">
import { Spinner } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap items-center gap-4">
    <Spinner class="[animation-duration:2s]" />
    <Spinner />
    <Spinner class="[animation-duration:0.5s]" />
  </div>
</template>
