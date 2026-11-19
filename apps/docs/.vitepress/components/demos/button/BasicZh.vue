<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>
<template>
  <Button @press="() => console.log('按钮已按下')">点我</Button>
</template>
