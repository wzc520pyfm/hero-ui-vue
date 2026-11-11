<script setup lang="ts">
import { h } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";
import { Heart } from "../../icons";
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <Button
      size="sm"
      variant="secondary"
      @press="toast('Custom icon indicator', { indicator: h(Heart) })"
    >
      Custom indicator
    </Button>
  </div>
</template>
