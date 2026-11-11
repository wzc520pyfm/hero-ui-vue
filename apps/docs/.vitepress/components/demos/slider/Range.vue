<script setup lang="ts">
import { Label, Slider } from "@hero-ui-vue/vue";
</script>
<template>
    <Slider class="w-full max-w-xs" :default-value="[100, 500]" :format-options="{ currency: 'USD', style: 'currency' }" :max-value="1000" :min-value="0" :step="50">
      <Label>
        Price Range
      </Label>
      <Slider.Output />
      <Slider.Track #default="{ state }">
        <Slider.Fill />
        <Slider.Thumb v-for="(_, i) in state.values" :key="i" :index="i" />
      </Slider.Track>
    </Slider>
</template>
