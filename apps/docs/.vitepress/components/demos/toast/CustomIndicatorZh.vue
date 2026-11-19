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
      @press="toast('自定义图标指示器', { indicator: h(Heart) })"
    >
      自定义指示器
    </Button>
  </div>
</template>
