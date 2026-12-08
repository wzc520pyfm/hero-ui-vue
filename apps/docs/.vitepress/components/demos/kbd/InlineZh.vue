<script setup lang="ts">
import { Kbd } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="space-y-4">
    <p class="text-sm">
      按 <Kbd><Kbd.Content>Esc</Kbd.Content></Kbd> 关闭对话框。
    </p>
    <p class="text-sm">
      使用 <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>K</Kbd.Content></Kbd> 打开命令面板。
    </p>
    <p class="text-sm">
      使用 <Kbd><Kbd.Abbr key-value="up" /></Kbd> 和 <Kbd><Kbd.Abbr key-value="down" /></Kbd> 方向键进行导航。
    </p>
    <p class="text-sm">
      使用 <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>S</Kbd.Content></Kbd> 定期保存你的工作。
    </p>
  </div>
</template>
