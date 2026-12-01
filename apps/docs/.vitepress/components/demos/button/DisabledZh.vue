<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap gap-3">
    <Button is-disabled>主要</Button>
    <Button is-disabled variant="secondary">次要</Button>
    <Button is-disabled variant="tertiary">第三</Button>
    <Button is-disabled variant="outline">线框</Button>
    <Button is-disabled variant="ghost">幽灵</Button>
    <Button is-disabled variant="danger">危险</Button>
  </div>
</template>
