<script setup lang="ts">
import { Button, toast } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col items-center gap-3">
    <p class="text-sm text-muted">
      Customize toasts with Tailwind on Provider or by rendering a custom Toast in the Provider slot.
      This demo uses the default <code>toast()</code> helper.
    </p>
    <Button size="sm" variant="secondary" @press="toast('Styled with the default region')">
      Show toast
    </Button>
  </div>
</template>
