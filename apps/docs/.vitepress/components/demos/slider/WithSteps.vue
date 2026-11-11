<script setup lang="ts">
import { Label, Slider } from "@hero-ui-vue/vue";
</script>
<template>
    <Slider class="w-full max-w-xs" :default-value="40" :step="10">
      <Label>
        Volume
      </Label>
      <Slider.Output />
      <Slider.Track>
        <Slider.Fill />
        <Slider.Steps />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
</template>
