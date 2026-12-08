<script setup lang="ts">
import { Kbd } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <span>Copy:</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>C</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Content>C</Kbd.Content></Kbd>
    </div>
    <div class="flex items-center gap-2">
      <span>Paste:</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>V</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Content>V</Kbd.Content></Kbd>
    </div>
    <div class="flex items-center gap-2">
      <span>Cut:</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>X</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Content>X</Kbd.Content></Kbd>
    </div>
    <div class="flex items-center gap-2">
      <span>Undo:</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Content>Z</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Content>Z</Kbd.Content></Kbd>
    </div>
    <div class="flex items-center gap-2">
      <span>Redo:</span>
      <Kbd><Kbd.Abbr key-value="command" /><Kbd.Abbr key-value="shift" /><Kbd.Content>Z</Kbd.Content></Kbd>
      <Kbd variant="light"><Kbd.Abbr key-value="command" /><Kbd.Abbr key-value="shift" /><Kbd.Content>Z</Kbd.Content></Kbd>
    </div>
  </div>
</template>
