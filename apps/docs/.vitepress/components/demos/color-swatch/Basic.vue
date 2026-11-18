<script setup lang="ts">
import { ColorSwatch } from "@hero-ui-vue/vue";
defineOptions({ inheritAttrs: false });
</script>
<template>
  <div class="flex items-center gap-3">
    <ColorSwatch v-bind="$attrs" color-name="Blue" color="#0485F7" />
    <ColorSwatch v-bind="$attrs" color-name="Red" color="#EF4444" />
    <ColorSwatch v-bind="$attrs" color-name="Amber" color="#F59E0B" />
    <ColorSwatch v-bind="$attrs" color-name="Green" color="#10B981" />
    <ColorSwatch v-bind="$attrs" color-name="Fuchsia" color="#D946EF" />
  </div>
</template>
