<script setup lang="ts">
import { Kbd } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="space-y-3">
    <div class="rounded-lg bg-surface p-4">
      <h4 class="mb-2 text-sm font-semibold">快捷操作</h4>
      <ul class="space-y-2 text-sm">
        <li>• 打开搜索： <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>K</Kbd.Content></Kbd></li>
        <li>• 切换侧边栏： <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>B</Kbd.Content></Kbd></li>
        <li>• 新建文件： <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>N</Kbd.Content></Kbd></li>
        <li>• 快速保存： <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>S</Kbd.Content></Kbd></li>
      </ul>
    </div>
  </div>
</template>
