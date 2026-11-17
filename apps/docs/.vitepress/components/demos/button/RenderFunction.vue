<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official React `render` maps to the Vue `as` prop: the custom host keeps
       Button styles and state. Scoped slot state can be composed in content. -->
  <Button as="a" href="https://heroui.com" target="_blank" rel="noreferrer">
    Press me
  </Button>
</template>
