<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { Plus } from "./icons";
</script>
<template>
  <div class="w-[400px] space-y-3">
    <Button full-width>Primary Button</Button>
    <Button full-width>
      <Plus />
      With Icon
    </Button>
  </div>
</template>
