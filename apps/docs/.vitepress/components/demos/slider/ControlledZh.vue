<script setup lang="ts">
import { ref } from "vue";
import { Label, Slider } from "@hero-ui-vue/vue";

const value = ref(25);
</script>
<template>
    <div class="flex w-full max-w-xs flex-col gap-4">
      <Slider v-model="value">
        <Label>
          音量
        </Label>
        <Slider.Output />
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>
      <p class="text-sm text-muted">
        当前数值： 
        {{ value }}
      </p>
    </div>
</template>
