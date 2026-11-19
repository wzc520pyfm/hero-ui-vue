<script setup lang="ts">
import { Kbd } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="space-y-3">
    <p class="text-sm">
      按 <Kbd><Kbd.Abbr key-value="enter" /></Kbd> 确认，或按
      <Kbd><Kbd.Abbr key-value="escape" /></Kbd> 取消。
    </p>
    <p class="text-sm">
      使用 <Kbd><Kbd.Abbr key-value="tab" /></Kbd> 在表单字段间切换，使用
      <Kbd><Kbd.Abbr key-value="shift" /><Kbd.Abbr key-value="tab" /></Kbd> 返回上一项。
    </p>
    <p class="text-sm">
      按住 <Kbd><Kbd.Abbr key-value="space" /></Kbd> 可临时启用平移模式。
    </p>
  </div>
</template>
