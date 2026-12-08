<script setup lang="ts">
import { ColorSwatch } from "@hero-ui-vue/vue";
defineOptions({ inheritAttrs: false });
</script>
<template>
  <div class="flex items-center gap-3">
    <ColorSwatch v-bind="$attrs" aria-label="蓝色" color="#0485F7" />
    <ColorSwatch v-bind="$attrs" aria-label="红色" color="#EF4444" />
    <ColorSwatch v-bind="$attrs" aria-label="琥珀色" color="#F59E0B" />
    <ColorSwatch v-bind="$attrs" aria-label="绿色" color="#10B981" />
    <ColorSwatch v-bind="$attrs" aria-label="品红" color="#D946EF" />
  </div>
</template>
