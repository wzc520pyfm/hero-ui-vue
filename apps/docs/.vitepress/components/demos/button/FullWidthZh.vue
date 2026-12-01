<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { Plus } from "./icons";
</script>
<template>
  <div class="w-[400px] space-y-3">
    <Button full-width>主要按钮</Button>
    <Button full-width>
      <Plus />
      带图标
    </Button>
  </div>
</template>
