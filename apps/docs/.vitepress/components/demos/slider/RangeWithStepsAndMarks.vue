<script setup lang="ts">
import { Label, Slider } from "@hero-ui-vue/vue";
</script>
<template>
    <Slider class="w-full max-w-xs" :default-value="[0.2, 0.8]" :max-value="1" :step="0.1">
      <Label>
        Range
      </Label>
      <Slider.Output />
      <Slider.Track #default="{ state }">
        <Slider.Fill />
        <Slider.Steps />
        <Slider.Thumb v-for="(_, index) in state.values" :key="index" :index="index" />
      </Slider.Track>
      <Slider.Marks>
        <Slider.Mark :value="0" />
        <Slider.Mark :value="0.5" />
        <Slider.Mark :value="1" />
      </Slider.Marks>
    </Slider>
</template>
