<script setup lang="ts">
import { Description, Input, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex w-64 flex-col gap-1">
    <Label for="workspace-slug">工作区 URL</Label>
    <Input id="workspace-slug" placeholder="acme" type="text" />
    <Description class="leading-relaxed tracking-wide" id="workspace-slug-hint">
      仅支持小写字母和连字符。将用于 app.heroui.com/acme
    </Description>
  </div>
</template>
