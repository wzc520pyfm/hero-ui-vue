<script setup lang="ts">
import { h } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";
import { StarIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <Button size="sm" variant="secondary" @press="toast('Custom icon indicator', { indicator: h(StarIcon) })">Custom indicator</Button>
  </div>
</template>
