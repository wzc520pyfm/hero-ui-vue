<script setup lang="ts">
import { ref } from "vue";
import { ColorArea, ColorSwatch, parseColor } from "@hero-ui-vue/vue";

const color = ref(parseColor("#9B80FF"));
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorArea color-space="rgb" v-model="color" x-channel="red" y-channel="green">
      <ColorArea.Thumb />
    </ColorArea>
    <div class="flex w-[300px] items-center gap-3">
      <ColorSwatch :color="color" size="md" />
      <p class="text-sm text-muted">
        Current color: <span class="font-medium">{{ color ? color.toString("hex") : "(empty)" }}</span>
      </p>
    </div>
  </div>
</template>
