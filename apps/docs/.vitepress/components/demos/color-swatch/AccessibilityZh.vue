<script setup lang="ts">
import { ColorSwatch } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-3">
    <ColorSwatch aria-label="主品牌色" color="#0485F7" color-name="海洋蓝" />
    <ColorSwatch aria-label="错误状态色" color="#EF4444" color-name="珊瑚红" />
    <ColorSwatch aria-label="警告色" color="#F59E0B" color-name="落日橙" />
  </div>
</template>
