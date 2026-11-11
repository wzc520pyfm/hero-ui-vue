<script setup lang="ts">
import { Label, Slider } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex h-64 items-center justify-center">
      <Slider class="h-full" :default-value="0.4" :max-value="1" orientation="vertical" :step="0.1">
        <Label>
          Volume
        </Label>
        <Slider.Output />
        <Slider.Track>
          <Slider.Fill />
          <Slider.Steps />
          <Slider.Thumb />
        </Slider.Track>
        <Slider.Marks>
          <Slider.Mark :value="0" />
          <Slider.Mark :value="0.5" />
          <Slider.Mark :value="1" />
        </Slider.Marks>
      </Slider>
    </div>
</template>
