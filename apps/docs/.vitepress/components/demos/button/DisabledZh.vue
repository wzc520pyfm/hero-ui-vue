<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap gap-3">
    <Button is-disabled>主要</Button>
    <Button is-disabled variant="secondary">次要</Button>
    <Button is-disabled variant="outline">线框</Button>
  </div>
</template>
