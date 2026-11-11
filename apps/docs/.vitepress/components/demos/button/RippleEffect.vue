<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-2">
    <Button variant="secondary">Click me</Button>
    <p class="text-sm opacity-70">
      The official React demo nests <code>m3-ripple</code> as a child. That package is React-specific;
      the same composition works in Vue if you nest a Vue ripple component inside <code>Button</code>.
    </p>
  </div>
</template>
