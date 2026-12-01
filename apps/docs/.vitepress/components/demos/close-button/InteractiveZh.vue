<script setup lang="ts">
import { ref } from "vue";
import { CloseButton } from "@hero-ui-vue/vue";

const count = ref(0);
</script>
<template>
  <div class="flex flex-col items-center justify-center gap-4">
    <CloseButton
      :aria-label="`关闭（已点击 ${count} 次）`"
      @press="count += 1"
    />
    <span class="text-sm text-muted">已点击：{{ count }} 次</span>
  </div>
</template>
