<script setup lang="ts">
import { Label, Slider } from "@hero-ui-vue/vue";
</script>
<template>
    <Slider is-disabled class="w-full max-w-xs" :default-value="30">
      <Label>
        音量
      </Label>
      <Slider.Output />
      <Slider.Track>
        <Slider.Fill />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
</template>
