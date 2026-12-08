<script setup lang="ts">
import { Kbd } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <span class="text-sm text-muted">方向键：</span>
      <div class="flex items-center gap-2">
        <Kbd><Kbd.Abbr key-value="up" /></Kbd>
        <Kbd><Kbd.Abbr key-value="down" /></Kbd>
        <Kbd><Kbd.Abbr key-value="left" /></Kbd>
        <Kbd><Kbd.Abbr key-value="right" /></Kbd>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <span class="text-sm text-muted">页面导航：</span>
      <div class="flex items-center gap-2">
        <Kbd><Kbd.Abbr key-value="pageup" /></Kbd>
        <Kbd><Kbd.Abbr key-value="pagedown" /></Kbd>
        <Kbd><Kbd.Abbr key-value="home" /></Kbd>
        <Kbd><Kbd.Abbr key-value="end" /></Kbd>
      </div>
    </div>
  </div>
</template>
