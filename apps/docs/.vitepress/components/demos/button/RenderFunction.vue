<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official `render` maps to `as` for the host element.
       State-based host attributes can be composed in the default scoped slot. -->
  <Button as="button">
    <template #default="{ isPressed }">
      Press me ({{ isPressed ? "pressed" : "idle" }})
    </template>
  </Button>
</template>
