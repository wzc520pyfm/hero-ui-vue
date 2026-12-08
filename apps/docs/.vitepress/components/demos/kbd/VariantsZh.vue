<script setup lang="ts">
import { Kbd } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <span>复制：</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>C</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Content>C</Kbd.Content></Kbd>
    </div>
    <div class="flex items-center gap-2">
      <span>粘贴：</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>V</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Content>V</Kbd.Content></Kbd>
    </div>
    <div class="flex items-center gap-2">
      <span>剪切：</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>X</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Content>X</Kbd.Content></Kbd>
    </div>
    <div class="flex items-center gap-2">
      <span>撤销：</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>Z</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Content>Z</Kbd.Content></Kbd>
    </div>
    <div class="flex items-center gap-2">
      <span>重做：</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Abbr key-value="shift" /><Kbd.Content>Z</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Abbr key-value="shift" /><Kbd.Content>Z</Kbd.Content></Kbd>
    </div>
  </div>
</template>
