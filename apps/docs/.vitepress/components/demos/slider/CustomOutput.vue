<script setup lang="ts">
import { Label, Slider } from "@hero-ui-vue/vue";
</script>
<template>
    <Slider class="w-full max-w-xs" :default-value="[25, 75]">
      <Label>
        Range
      </Label>
      <Slider.Output #default="{ state }">
        {{ state.values.map((_, i) => state.getThumbValueLabel(i)).join(" – ") }}
      </Slider.Output>
      <Slider.Track #default="{ state }">
        <Slider.Fill />
        <Slider.Thumb v-for="(_, i) in state.values" :key="i" :index="i" />
      </Slider.Track>
    </Slider>
</template>
